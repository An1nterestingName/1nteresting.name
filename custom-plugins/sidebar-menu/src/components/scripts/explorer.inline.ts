// @ts-nocheck - Required for inline scripts that run in browser context
import { resolveBasePath } from "@quartz-community/utils/path";
import { revealMobileExplorer, setToggleExpanded } from "./mobile";

const defaultFilterFn = (node) => node.slugSegment !== "tags";

// Build trie from content index data
async function buildFileTrie(dataFns, rootFolder) {
  try {
    const data = await fetchData;

    if (!data) {
      console.error("[Explorer] No data received");
      return null;
    }

    // Handle both formats: { "slug": {...} } or { "content": { "slug": {...} } }
    const contentData = data.content || data;
    const entries = Object.entries(contentData);

    if (entries.length === 0) {
      console.warn("[Explorer] No content entries found");
      return null;
    }

    // `rootFolder`: show only that folder's contents
    const trie = findRootFolder(FileTrieNode.fromEntries(entries), rootFolder);
    if (!trie) {
      console.warn(`[Explorer] rootFolder "${rootFolder}": no such folder`);
      return null;
    }

    // Parse data functions from string if provided
    let sortFn = compileSort(undefined);
    let filterFn = defaultFilterFn;
    let mapFn = null;
    let order;

    if (dataFns) {
      try {
        const parsed = JSON.parse(dataFns);
        order = parsed.order;
        // a sortFn (TypeScript) replaces the `sort` rules
        sortFn = compileSort(parsed.sort);
        if (parsed.sortFn) {
          sortFn = new Function("a", "b", "return (" + parsed.sortFn + ")(a, b)");
        }
        if (parsed.filterFn) {
          filterFn = new Function("node", "return (" + parsed.filterFn + ")(node)");
        }
        if (parsed.mapFn) {
          mapFn = new Function("node", "(" + parsed.mapFn + ")(node)");
        }
      } catch (e) {
        console.error("Error parsing data functions:", e);
      }
    }

    return {
      trie: processTrie(trie, { sortFn, filterFn, mapFn }, order),
    };
  } catch (e) {
    console.error("Error building file trie:", e);
    return null;
  }
}

/** Whether a theme hid or covered the collapse icon (as themes with folder icons may). */
function indicatorHidden(folderContainer) {
  const icon = folderContainer.querySelector(".folder-icon");
  if (!icon || icon.getClientRects().length === 0) return true;
  const svg = icon.querySelector("svg");
  const style = getComputedStyle(icon);
  if (style.visibility === "hidden") return true;
  // A theme may hide the chevron and draw its own (`::before`) in the indicator.
  const svgShown =
    svg && svg.getClientRects().length > 0 && getComputedStyle(svg).visibility !== "hidden";
  const before = getComputedStyle(icon, "::before");
  const ownIcon =
    before.content !== "none" && before.content !== "normal" && before.content !== '"\u200b"';
  if (!svgShown && !ownIcon) return true;
  // Some themes draw the folder title over it (Blue Topaz's folder icons).
  const r = icon.getBoundingClientRect();
  const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return !!hit && !icon.contains(hit) && folderContainer.contains(hit);
}

// Render generation to prevent race conditions
let currentRenderGeneration = 0;

async function handleNavOrRender(e) {
  const thisGeneration = ++currentRenderGeneration;
  try {
    const allExplorers = document.querySelectorAll("div.sidebar-menu");

    for (const [explorerIndex, explorer] of Array.from(allExplorers).entries()) {
      const explorerUl = explorer.querySelector(".sidebar-ul");
      if (!explorerUl) {
        console.warn("[Explorer] No sidebar-ul found");
        continue;
      }
      const templates = {
        folder: explorer.querySelector("template.template-folder"),
        file: explorer.querySelector("template.template-file"),
      };

      // Always set up event listeners, regardless of render generation
      const cleanupHandlers = [];

      const explorerButtons = explorer.getElementsByClassName("sidebar-toggle");
      for (const button of explorerButtons) {
        const clickHandler = function () {
          const nearestExplorer = this.closest(".sidebar-menu");
          if (!nearestExplorer) return;
          const explorerCollapsed = nearestExplorer.classList.toggle("collapsed");
          setToggleExpanded(nearestExplorer, !explorerCollapsed);

          if (!explorerCollapsed) {
            document.documentElement.classList.add("mobile-no-scroll");
          } else {
            document.documentElement.classList.remove("mobile-no-scroll");
          }
        };
        button.addEventListener("click", clickHandler);
        cleanupHandlers.push(() => button.removeEventListener("click", clickHandler));
      }

      const folderIcons = explorer.getElementsByClassName("folder-icon");
      for (const icon of folderIcons) {
        const iconClickHandler = function (evt) {
          evt.stopPropagation();
          evt.preventDefault();
          toggleFolder(this.closest(".folder-container"));
        };
        icon.addEventListener("click", iconClickHandler);
        cleanupHandlers.push(() => icon.removeEventListener("click", iconClickHandler));
      }

      const folderButtons = explorer.getElementsByClassName("folder-button");
      for (const button of folderButtons) {
        const buttonClickHandler = function (evt) {
          const folderContainer = this.closest(".folder-container");
          if (!folderContainer) return;

          const folderBehavior = explorer.dataset.behavior || "collapse";

          if (folderBehavior === "link") {
            // When folderBehavior is "link", the <button> has been replaced with an <a> tag
            // that has the correct absolute href (e.g. "/features/"). Let the <a> tag's
            // native click propagate to the SPA router — don't navigate imperatively here,
            // as that would use a relative URL and break SPA navigation.
            return;
          } else {
            evt.stopPropagation();
            toggleFolder(folderContainer);
          }
        };
        button.addEventListener("click", buttonClickHandler);
        cleanupHandlers.push(() => button.removeEventListener("click", buttonClickHandler));
      }

      // In Obsidian the whole row toggles a folder. Here the row outside the title does;
      // so does the title when the theme hid the collapse indicator (otherwise a folder
      // with "link" behaviour couldn't be opened at all).
      const folderRows = explorer.getElementsByClassName("folder-container");
      for (const row of folderRows) {
        const rowClickHandler = function (evt) {
          const link = evt.target.closest?.("a.folder-button");
          if (link && !indicatorHidden(this)) return;
          if (evt.ctrlKey || evt.metaKey || evt.shiftKey) return;
          evt.preventDefault();
          evt.stopPropagation();
          toggleFolder(this);
        };
        row.addEventListener("click", rowClickHandler);
        cleanupHandlers.push(() => row.removeEventListener("click", rowClickHandler));
      }

      if (typeof window !== "undefined" && window.addCleanup) {
        window.addCleanup(() => cleanupHandlers.forEach((fn) => fn()));
      }
    }

    for (const explorer of document.getElementsByClassName("sidebar-menu")) {
      revealMobileExplorer(explorer, document.documentElement);
    }
  } catch (err) {
    console.error("[Explorer] Fatal error in nav handler:", err);
  }
}

document.addEventListener("nav", handleNavOrRender);
document.addEventListener("render", handleNavOrRender);

document.addEventListener("prenav", () => {
  const explorers = document.querySelectorAll("div.sidebar-menu");
});
