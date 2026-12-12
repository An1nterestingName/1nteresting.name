# Sitev3
The work-in-progress v3.0.0 for [1nteresting.name](https://1nteresting.name). Based on [Quartz 5](https://quartz.jzhao.xyz).

## Changes from "Sitev2"
- Upgraded from Quartz 4 -> Quartz 5
- Introduction of [Semantic Versioning](https://semver.org)
- Rebuilt the visual theme from the ground up, it is now organised in a better manner and makes more frequent use of SCSS features. 
- Improved support for mobile devices, including a revamped top bar, which now contains a button to open more sidebar features.
- Dates are now formatted in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) in all instances.
- Adjusted the Home page to include more information, and made the information presented more up-to-date.
- Scribbles now display their primary image when they are being previewed in an external service, such as Discord.
- Adjusted the `1nteresting.name` Project to use multiple pages, for information such as license information, changelogs and more.
- Various other Projects have had some minor adjustments and updates made.

> [!NOTE]
> Comments will be disabled until this site is deployed to the primary domain. This is to prevent duplicate Discussions that are created due to the path of pages changing in Quartz 5. Comments will be enabled again after Discussions are migrated to this new scheme.

> [!WARNING]
> Feature parity has not yet been achieved, that is the goal before this replaces the production site. Expect inconsistent behaviour.

# Running Locally
This can be ran locally, whether for development purposes or if the website ever shuts down.

## Dependencies
You must have npm and a web browser installed on your system.

## Running
Run the following commands:

```
git clone https://github.com/An1nterestingName/1nteresting.name
npm i
npm run serve
```

Navigate to [localhost:8080](http://localhost:8080) in your browser.

If you do not change any content in the `custom-plugins/` directory, you will only need to run `npx quartz build --serve` instead of `npm run serve` next time you run Quartz. If you do change content in the `custom-plugins/` directory, you will have to stop Quartz and then run `npm run serve` to rebuild.

# Contributing

Generally, contributions that add new pages or change functionality are not accepted. However, if you have found an issue with this site, feel free to report it in an Issue or fix it yourself by making a Pull Request to this repository. Note that AI-assisted contributions are not accepted. For more information, see [My Stance on Generative AI](https://to.1nteresting.name/ai).

If you are contributing, please ensure to run the site locally to test it before you submit any changes.
