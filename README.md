# Sitev3
The work-in-progress v3.0.0 for [1nteresting.name](https://1nteresting.name). Based on [Quartz 5](https://quartz.jzhao.xyz).

> [!NOTE]
> Comments will be disabled until this site is deployed to the primary domain. This is to prevent duplicate Discussions that are created due to the path of pages changing in Quartz 5. Comments will be enabled again after Discussions are migrated to this new scheme.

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
