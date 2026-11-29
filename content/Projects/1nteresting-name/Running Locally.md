---
comments: false
date: 2026-11-29
---
<div class="pill-container top">
    <a class="pill-item" href="/Projects/1nteresting-name/index">Back</a>
</div>

This can be ran locally, whether for development purposes or if the website ever shuts down.

# Dependencies
You must have npm and a web browser installed on your system.

# Running
Run the following commands:

```
git clone https://github.com/An1nterestingName/1nteresting.name
npm i
npm run serve
```

Navigate to [localhost:8080](http://localhost:8080) in your browser.

If you do not change any content in the `custom-plugins/` directory, you will only need to run `npx quartz build --serve` instead of `npm run serve` next time you run Quartz. If you do change content in the `custom-plugins/` directory, you will have to stop Quartz and then run `npm run serve` to rebuild.
