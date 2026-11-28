// Run in the Hammerspoon 2 console:
//   require("~/Code/hugoh/AppSpecificHotkeys.spoon2/smoke.js")
// Then ctrl+alt+cmd+shift+k should alert only while Finder is in front.
const spoon = hs.spoons.load("AppSpecificHotkeys", { path: __dirname });
spoon
  .register("com.apple.finder", [
    {
      mods: ["ctrl", "alt", "cmd", "shift"],
      key: "k",
      func: () => console.log("AppSpecificHotkeys: pressed in Finder"),
    },
  ])
  .start();
console.log("AppSpecificHotkeys started; hs.reload() removes the test hotkey");
