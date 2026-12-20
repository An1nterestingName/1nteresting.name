---
title: Sitev3 is here!
date: 2026-12-20
comments: true
tags:
  - Website
  - Update
---

This Blog Post has a corresponding [Release](/Projects/1nteresting-name/History-of-Sitev3#v3.3.0).

Back in 2025, I created what is now known as Sitev2, the version of my site that used [Quartz](https://quartz.jzhao.xyz) instead of Sitev1, which used [Jekyll](https://jekyllrb.com). Now, I've just released Sitev3, which is still based on Quartz, but goes from major version 4 to major version 5. Additionally, many components have been remade from the ground up using a refreshed visual style. That and a ton more changes have already landed in this update.

# Refreshed visual style
If you're reading this post, it means you're already looking at Sitev3. Every single custom component has been remade from scratch using a new visual theme. While similar to that of Sitev2, it does have quite a few differences.

## Popping out, clearer than before
Elements that 'pop-out' now do so in a more pronounced manner. Observe the comparison between this element in Sitev2 (left) and in Sitev3 (right).

<div class="horizontal-comparison-container">
    <h2 style="width: 256px; padding-top: 4px; text-align: center; height: 40px; border-radius: 100px; box-shadow: 4px 4px 10px var(--neu-dark), -4px -4px 10px var(--neu-light); font-size: 1.75rem; font-family: var(--titleFont); margin: 0; ">
        <a href="/" style="background-color: var(--neu-base); color: var(--secondary); font-weight: 600; text-decoration: none; fill: var(--darkgray); border: 0px !important;" data-no-popover="true">Name</a>
    </h2>
    <h2 class="page-title" data-quartz-component="PageTitle" style="width: 256px; height: 34px; margin-top: 5px;">
        <a href="/" style="line-height: 34px; background-color: transparent;" data-no-popover="true">Name</a>
    </h2>
</div>

## Neumorphism spreads to more components
Even more components have adopted a neumorphic style, including the header at the top of pages, elements in the 'Explorer' page, and the Footnotes section of pages.

<div class="vertical-comparison-container">
    <div>
        <nav style="flex-flow: row; padding-left: 20px; text-align: center; height: 40px; overflow: hidden; border-radius: 100px; box-shadow: 4px 4px 10px var(--neu-dark), -4px -4px 10px var(--neu-light); gap: .5rem; margin: .75rem 0 0; display: flex;">
            <div class="sitev2-breadcrumb-element">
                <a href="/" class="sitev2-breadcrumb-link" data-no-popover="true">Home</a>
                <p class="sitev2-breadcrumb-separator"> ❯ </p>
            </div>
            <div class="sitev2-breadcrumb-element">
                <a href="/Scribbles/index" class="sitev2-breadcrumb-link" data-no-popover="true">Scribbles</a>
                <p class="sitev2-breadcrumb-separator"> ❯ </p>
            </div>
            <div class="sitev2-breadcrumb-element">
                <a href="/Scribbles/Ice-Caves" class="sitev2-breadcrumb-link" data-no-popover="true">Ice Caves</a>
            </div>
        </nav>
        <h1 style="margin: 2rem 0 0;">Ice Caves</h1>
        <p style="color: var(--darkgray); margin-top: 0;">
            <time datetime="2026-12-11T00:00:00.000Z">Dec 11, 2026,</time>
            <span>1 min read</span>
        </p>
    </div>
    <div class="page-header" style="margin: 0px;">
        <div class="popover-hint">
            <nav class="breadcrumb-container" data-quartz-component="Breadcrumbs">
                <div class="breadcrumb-element">
                    <a href="../" class="sitev3-breadcrumb-link" data-no-popover="true">Home</a>
                    <p> ❯ </p>
                </div>
                <div class="breadcrumb-element">
                    <a href="../scribbles/" class="sitev3-breadcrumb-link" data-no-popover="true">Scribbles</a>
                    <p> ❯ </p>
                </div>
                <div class="breadcrumb-element">
                    <a href="" class="sitev3-breadcrumb-link" data-no-popover="true">Ice Caves</a>
                </div>
            </nav>
            <div class="page-title-container">
                <h1 class="article-title inline-title" data-quartz-component="ArticleTitle">Ice Caves</h1>
                <p class="content-meta" data-quartz-component="ContentMeta">
                    <time datetime="2026-12-11T00:00:00.000Z">2026-12-11,</time>
                    <span>1 min read</span>
                </p>
            </div>
        </div>
    </div>
</div>

## Links, highlighted
Whenever you hover over a link[^1], it is now highlighted in the accent colour of the current theme. While this does come with a slight increase in size, I think this is a beneficial change that improves the appearance of links across the site.

<div class="horizontal-comparison-container">
    <a href="/" style="border: 0px !important; padding: 0 .1rem; height: 22.4px; margin-top: 2px;" data-no-popover="true">Sample Sitev2 Link</a>
    <a href="/" data-no-popover="true">Sample Sitev3 Link</a>
</div>

[^1]: This does not apply to buttons, which have their own animations for hovering and clicking.

## Buttons, more pronounced
Buttons are much clearer, defaulting to their popped-out state, popping-in when clicked.

<div class="horizontal-comparison-container">
    <div style="box-shadow: 4px 4px 10px var(--neu-dark), -4px -4px 10px var(--neu-light); border-radius: 10px;">
        <a href="/" data-no-popover="true" class="sitev2-button">Home</a>
    </div>
    <div class="sidebar-menu" style="width: 256px; height: 76px; margin-top: 5.2px;">
        <a href="/" data-no-popover="true" class="sidebar-button">Home</a>
    </div>
</div>

# Improvements for Mobile users
Some sections of the site now look better and are more useable on mobile, such as the left sidebar being collapsed into a top bar and an expandable menu, rather than being haphazardly relocated across the page. 

# Page Adjustments
The content of many pages has been adjusted. For example, [Home](/index) has been redesigned (again) and the [1nteresting.name](/Projects/1nteresting-name/index) Project page has been redesigned to use multiple pages. This comes alongside changes to a few projects to improve their structure and readability. Let's just hope that new ones actually come out at some point...

# Other changes
Additionally, some other small changes have been made.

## Semantic Versioning
For whatever reason, I never actually used version numbering for this site, but now I'm using something akin to [Semantic Versioning](https://semver.org)[^2]. I'm not adhering to the standard in its entirety, and what I class as a minor update vs a patch will be inconsistent. Also, new Blog Posts or Scribbles will not count as updates and will not increment the version counter for the sake of keeping the new [Changelog](/Projects/1nteresting-name/History-of-Sitev3) more organised.

[^2]: I am not actually using Semantic Versioning, as this site has no API, and as such nothing that could be considered a change that is not backwards-compatible, but the term 'Semantic Versioning' has lost a lot of meaning and is now quite commonly used to refer to any kind of versioning system that uses the `MAJOR.MINOR.PATCH` structure.

## ISO 8601
Despite me being a huge fan of [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html), I actually never got around to implementing it on this site. Until now! All instances of dates displayed in the Page Header or the Folder Index now display dates in `YYYY-MM-DD`.

## Open Graph Images
Open Graph Images, more commonly referred to as OG Images or just Embeds, are the images displayed when you link a site on an external service like Discord. All [Scribbles](/Scribbles/index) now display the main image here, so if you link my art on Discord or other social media, you'll actually see the art instead of a description of the art. There are plans to expand this to other pages that have 'primary' images, but this will be saved for a future update.

# What's not in this release
The initial release of Sitev3 is missing a few features I have planned for the site in the future, such as a High Contrast Mode, additional mobile tweaks, and more. While I would like to release those at some point, this release is not the time for that. More details on when they will be implemented will be shared in the future.

Additionally, the initial release of this update will lack comments. This is due to a breaking change introduced in Quartz 5 that requires manual comment migration. Shortly after the release of v3.0.0, I will release an additional update that re-enables comments. It may also fix a few other bugs if I catch those while testing comments.

> [!info] Comments have been enabled.
> With the minor update v3.1.0, comments are once again enabled!

One component has also been omitted. The AI disclosure component. While this may be a controversial move, I have decided to not implement the component in this release. This is due to the fact that it is a static message, always displaying the same text, which is positioned inconveniently and presents issues on mobile. If I ever use AI on this site, I will find a way to correctly disclose it, but at the moment there are no pages on this site that make use of Generative AI, and I plan on keeping it that way. My [Stance on Generative AI](/Stance-on-Generative-AI) is not going anywhere, and neither are statements about AI on other platforms.

# Future plans
Usually, in these Site Update posts, I like to provide some insight into my future plans, however, in this instance, I will be separating those into a '2027 Roadmap' post that will be released soon. It will detail further plans for this site, videos, and projects I plan to work on. I hope you can understand the wait as I ensure I set reasonable goals for what I could achieve next year.

As always,

*that is all*
