import type {
  QuartzPageTypePlugin,
  QuartzComponentConstructor,
  PageMatcher,
  FullSlug,
  VirtualPage,
  BuildCtx,
  ProcessedContent,
} from "@quartz-community/types";
import FolderContentComponent from "./components/FolderContent";
import { i18n } from "./i18n";
import { joinSegments } from "./util/path";
import { slugifyFilePath } from "@quartz-community/utils/path";
import type { SortFn } from "./components/PageList";
import path from "path";

export interface FolderPageOptions {
  showFolderCount?: boolean;
  showSubfolders?: boolean;
  sort?: SortFn;
  /** Show "Folder: " prefix before folder name in generated titles. Default: false */
  prefixFolders?: boolean;
}

// `tags/` belongs to tag-page: a note at `tags/<tag>/index.md` holds the text of that tag's page,
// so tag-page renders it (with the tag's listing), not this plugin (with a folder listing)
const folderMatcher: PageMatcher = ({ slug }) => {
  return slug.endsWith("/index") && slug !== "tags/index" && !slug.startsWith("tags/");
};

function getFolders(slug: string): string[] {
  let folderName = path.dirname(slug ?? "");
  const parentFolderNames = [folderName];
  while (folderName !== ".") {
    folderName = path.dirname(folderName ?? "");
    parentFolderNames.push(folderName);
  }
  return parentFolderNames;
}

/** `ctx.virtualPages` (Quartz core fills it while page types generate, in priority order). */
function virtualPagesOf(ctx: BuildCtx | undefined): ProcessedContent[] {
  const pages = (ctx as { virtualPages?: unknown } | undefined)?.virtualPages;
  return Array.isArray(pages) ? (pages as ProcessedContent[]) : [];
}

export const FolderPage: QuartzPageTypePlugin<FolderPageOptions> = (opts) => {
  const body: QuartzComponentConstructor = () => FolderContentComponent(opts);

  return {
    name: "FolderPage",
    priority: 10,
    match: folderMatcher,
    generate({ content, cfg, ctx }) {
      // Virtual pages of the page types that ran before this one (higher priority, e.g. a
      // `.base` or `.canvas` file rendered by bases-page / canvas-page). A folder holding only
      // such pages still needs a folder page (jackyzha0/quartz#2576). Tag pages live under
      // `tags/`, which never gets folder pages.
      const virtual = virtualPagesOf(ctx).filter((c) => {
        const slug = (c[1].data as { slug?: string } | undefined)?.slug;
        return !!slug && slug !== "tags" && !slug.startsWith("tags/");
      });
      const files = [...content, ...virtual];
      const allFiles = files
        .map((c) => c[1].data)
        .filter((d) => (d as { unlisted?: unknown } | undefined)?.unlisted !== true);
      const locale = (cfg as { locale?: string } | undefined)?.locale ?? "en-US";

      const folders = new Set<string>();
      const folderDisplayNames = new Map<string, string>();
      for (const file of allFiles) {
        const slug = (file as { slug?: string } | undefined)?.slug;
        if (!slug) continue;
        // folders come from file paths: a note with a permalink still belongs to its folder
        const rel = (file as { relativePath?: string } | undefined)?.relativePath;
        const position = rel ? slugifyFilePath(rel as never) : slug;
        const fileFolders = getFolders(position).filter(
          (f) => f !== "." && f !== "tags" && !f.startsWith("tags/"),
        );
        for (const f of fileFolders) {
          folders.add(f);
        }

        // a folder's name as in the vault, by the folder's slug: from the file's path, not its
        // slug, which a permalink can make another folder's
        if (rel) {
          const slugParts = path
            .dirname(position)
            .split("/")
            .filter((s) => s !== ".");
          const pathParts = path
            .dirname(rel)
            .split("/")
            .filter((s) => s !== ".");
          for (let i = 0; i < slugParts.length && i < pathParts.length; i++) {
            const folder = slugParts.slice(0, i + 1).join("/");
            const pathPart = pathParts[i];
            if (pathPart && !folderDisplayNames.has(folder)) {
              folderDisplayNames.set(folder, pathPart);
            }
          }
        }
      }

      // A folder with its own index note gets no generated page, also when that note is
      // unlisted: the generated page would take the note's slug and replace it.
      const foldersWithIndex = new Set<string>();
      for (const [, file] of files) {
        const data = file.data as { slug?: string } | undefined;
        const slug = data?.slug;
        if (slug && slug.endsWith("/index")) {
          const folder = slug.slice(0, -"/index".length);
          foldersWithIndex.add(folder);
        }
      }

      // For existing index files without a meaningful title, use the folder display name
      for (const [, file] of content) {
        const slug = (file.data as { slug?: string } | undefined)?.slug;
        if (!slug || !slug.endsWith("/index")) continue;

        const frontmatter = (file.data as { frontmatter?: { title?: string } }).frontmatter;
        if (!frontmatter || (frontmatter.title && frontmatter.title !== "index")) continue;

        const folder = slug.slice(0, -"/index".length);
        const slugSegment = folder.split("/").pop() ?? folder;
        const folderName = folderDisplayNames.get(folder) ?? slugSegment;
        frontmatter.title = opts?.prefixFolders
          ? `${i18n(locale).pages.folderContent.folder}: ${folderName}`
          : folderName;
      }

      const virtualPages: VirtualPage[] = [];
      for (const folder of folders) {
        if (foldersWithIndex.has(folder)) continue;

        const slug = joinSegments(folder, "index") as unknown as FullSlug;
        const slugSegment = folder.split("/").pop() ?? folder;
        const folderName = folderDisplayNames.get(folder) ?? slugSegment;
        const title = opts?.prefixFolders
          ? `${i18n(locale).pages.folderContent.folder}: ${folderName}`
          : folderName;

        virtualPages.push({
          slug,
          title,
          data: {},
        });
      }

      return virtualPages;
    },
    layout: "folder",
    body,
  };
};
