---
comments: false
---
<div class="pill-container top">
    <a class="pill-item" href="/Projects/1nteresting-name/index">Back</a>
</div>

Sitev3 is the successor to [Sitev2](/Projects/1nteresting-name/History-of-Sitev1-and-Sitev2), and uses [Quartz](https://quartz.jzhao.xyz) 5 instead of Quartz 4.

Below is the version history ("changelog") for Sitev3.

# v3.1.0 (Latest)
*Released on 2026-12-20*
This release is a follow-up to v3.0.0, bringing comments back after they were disabled.
## General
- Comments have been enabled.
  - Comments are powered by [giscus](https://giscus.app) and require a GitHub account.
  - Comments from Sitev2 have been migrated to Sitev3.

## Visual Changes
- The appearance of Comments has been adjusted.
  - Comments now respect Sitev3 styling of neumorphic elements.
    - Aside from this, comments are unchanged from Sitev2.

## Page Adjustments
- Some adjustments have been made to various [Projects](/Projects/index).
  - [1nteresting.name](/Projects/1nteresting-name/index):
    - Comments are now enabled in the root of the Project.
      - Comments are disabled on sub-pages.

## Bug Fixes
- Sitev3 now correctly emits a comment theme.

# v3.0.0
*Released on 2026-12-20*
This release has a corresponding [Blog Post](/Blog/Sitev3-is-here).
## General
- Upgraded from Quartz 4.5.2 -> Quartz 5.5.0
- Introduced a versioning system similar to [Semantic Versioning](https://semver.org).
  - Releases are denoted with `MAJOR.MINOR.PATCH`, where `MAJOR` updates are for upgrading to a newer version of Quartz, `MINOR` updates are whenever new content or features are added, and `PATCH` releases are for bugfixes.
  - Content additions (new [Blog Posts](/Blog/index) and [Scribbles](/Scribbles/index)) do not increment the version number.
- Dates are now formatted in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) in all instances.
- Scribbles now display their primary image when they are being previewed in an external service, such as Discord.
- The AI-generated Content Disclosure Component has been removed.

## Visual Changes
- The visual theme has been rebuilt from the ground up.
  - All neumorphic components have been updated.
    - All neumorphic components now have a decreased pop distance and a decreased blur effect. (the blur is now `pop distance * 1.5`)
    - All neumorphic components that pop-in are no longer `inset`, but instead now use a reversed version of the pop-out effect.
    - All neumorphic components use slightly altered colours to improve contrast.
    - All neumorphic components now follow standardised `border-radius` values.
  - The following components are now neumorphic:
    - Search Menu
    - Page Preview
    - Page Header
    - [Explorer](/Explorer) elements
    - Footnotes
  - The following components have been adjusted:
    - The entire site title (the 'Name' text on the top left of the screen) can now be clicked, instead of just the text.
    - The [Links](/Links) button in the sidebar is now small.
    - The header for the Graph View is now centered.
    - The header for the Table of Contents is now centered.
    - The header for Footnotes is now centered.
- Improved support for mobile devices.
  - The left sidebar is now collapsed into a top bar.
    - The top bar consists of a hamburger button, the Search button and the Light/Dark Mode button.
    - The top bar can be expanded by tapping the hamburger button.
    - After expanding the top bar, the links to various pages on the site are shown, alongside the other top bar buttons.
    - The site title (the 'Name' text on the top left of the screen on desktop) is no longer present on mobile.
  - The links to various pages on the site are no longer shown at the bottom of a page, before the footer.
  - The Graph View is now shown at the bottom of a page, before the footer.

## Page Adjustments
- Adjusted the Home page.
  - Additional information has been added.
  - Adjusted information to correct issues.
- Some adjustments have been made to various [Projects](/Projects/index).
  - [1nteresting.name](/Projects/1nteresting-name/index):
    - This Project now uses multiple pages.
    - Credits have been moved to its own page, [Credits and License Information](/Projects/1nteresting-name/Credits-and-License-Information) and combined with License Information.
    - Information on Contributing has been added on its own page, [Contributing](/Projects/1nteresting-name/Contributing).
    - Documentation on how to run the site locally for development purposes has been added on its own page, [Running Locally](/Projects/1nteresting-name/Running-Locally).
    - History has been rewritten and moved to [History of Sitev1 and Sitev2](/Projects/1nteresting-name/History-of-Sitev1-and-Sitev2).
    - Changelogs have been added in [History of Sitev3](/Projects/1nteresting-name/History-of-Sitev3).
  - Various Projects have been adjusted to fix formatting errors and display dates in ISO8601.
  
## Bug Fixes
- Various bugs have been fixed.

## Known Issues
- Comments are currently disabled.
  - They will be re-enabled in a future update.
- When switching between Mobile and Desktop view, (which can be done by resizing the window on Desktop) certain components of the left sidebar/top bar do not behave as expected.
  - This issue can be mitigated by refreshing the page.
