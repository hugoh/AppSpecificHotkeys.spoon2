// Run in the Hammerspoon 2 console:
//   require("~/Code/hugoh/AppSpecificHotkeys.spoon2/smoke.js")
// Then ctrl+alt+cmd+9 should alert only while Finder is in front.
const spoon = hs.spoons.load("AppSpecificHotkeys", { path: __dirname });
spoon
  .register("com.apple.finder", [
    {
      mods: ["ctrl", "alt", "cmd"],
      key: "9",
      func: () => console.log("AppSpecificHotkeys: pressed in Finder"),
    },
  ])
  .start();
console.log("AppSpecificHotkeys started; hs.reload() removes the test hotkey");
