# AppSpecificHotkeys

A [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2) Spoon for hotkeys that work only while a given
app is in front. The Hammerspoon 1 version is
[AppSpecificHotkeys.spoon](https://github.com/hugoh/AppSpecificHotkeys.spoon).

## Install

Download `AppSpecificHotkeys.spoon2.zip` from the
[latest release](https://github.com/hugoh/AppSpecificHotkeys.spoon2/releases/latest), unzip it, and
double-click `AppSpecificHotkeys.spoon2`.

## Configure

```js
hs.spoons
  .load("AppSpecificHotkeys")
  .register("com.apple.mail", [
    { mods: ["ctrl", "shift"], key: "space", func: () => console.log("Mail") },
  ])
  .start();
```

## Develop

`mise run test` type-checks and tests against [hs2-mock](https://github.com/hugoh/hs2-mock). To run the
working copy: `hs.spoons.load("AppSpecificHotkeys", { path: "~/Code/hugoh/AppSpecificHotkeys.spoon2" })`.
