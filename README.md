# AppSpecificHotkeys

A [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2) Spoon for hotkeys that work only while a given
app is in front. The Hammerspoon 1 version is
[AppSpecificHotkeys.spoon](https://github.com/hugoh/AppSpecificHotkeys.spoon).

## Install

Add this to your Hammerspoon 2 config:

```js
hs.spoons.use("AppSpecificHotkeys", {
  source:
    "https://github.com/hugoh/AppSpecificHotkeys.spoon2/releases/latest/download/AppSpecificHotkeys.spoon2.zip",
  start: true,
});
```

The first time it runs, it downloads and installs the Spoon in the background, with a notification when it is ready.
After that it loads the installed copy.

- **Update**: run `hs.spoons.update("AppSpecificHotkeys")` in the console, then reload your config.
- **Pin a version**: use a [release](https://github.com/hugoh/AppSpecificHotkeys.spoon2/releases)'s own zip URL as `source`, and
  its SHA-256, shown on the release page, as `sha256`.
- **Install by hand**: download `AppSpecificHotkeys.spoon2.zip` from the
  [latest release](https://github.com/hugoh/AppSpecificHotkeys.spoon2/releases/latest), unzip it, and double-click
  `AppSpecificHotkeys.spoon2`. `source` is then not needed, but `hs.spoons.update()` can't update it.

Use the release zip, not `source: "hugoh/AppSpecificHotkeys.spoon2"`: the repository is not a ready-to-run Spoon.

## Configure

The examples below leave out `source`: add their options to the `hs.spoons.use()` call above rather than calling it twice.

```js
hs.spoons.use("AppSpecificHotkeys", {
  fn: (hotkeys) =>
    hotkeys.register("com.apple.mail", [
      { mods: ["ctrl", "shift"], key: "space", func: () => console.log("Mail") },
    ]),
  start: true,
});
```

## Develop

`mise run test` type-checks and tests against [hs2-mock](https://github.com/hugoh/hs2-mock). To run the
working copy: `hs.spoons.load("AppSpecificHotkeys", { path: "~/Code/hugoh/AppSpecificHotkeys.spoon2" })`.
