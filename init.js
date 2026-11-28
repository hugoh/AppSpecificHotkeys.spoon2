// @ts-check
const { name } = require("./spoon.json");

/**
 * @callback Action
 * @returns {void}
 */

/**
 * @typedef {object} Mapping
 * @property {string[]} mods modifiers, such as `["ctrl", "shift"]`
 * @property {string} key the key
 * @property {Action} func called when the hotkey is pressed
 */

/** @type {Map<string, HSHotkey[]>} each app's hotkeys, by bundle ID */
const hotkeys = new Map();
/** @type {HSHotkey[]} the hotkeys of the app in front */
let active = [];
let running = false;

/** @param {HSApplication | null} app */
function onActivate(app) {
  const next = (app?.bundleID && hotkeys.get(app.bundleID)) || [];
  if (next !== active) for (const hotkey of active) hotkey.disable();
  active = next;
  for (const hotkey of active) hotkey.enable();
}

/**
 * Hotkeys that work only while a given app is in front.
 * @namespace AppSpecificHotkeys
 */
const AppSpecificHotkeys = {
  /**
   * Adds hotkeys that are enabled only while an app is in front.
   * @param {string} bundleID the app's bundle identifier, such as `com.apple.mail`
   * @param {Mapping[]} mappings
   */
  register(bundleID, mappings) {
    const registered = hotkeys.get(bundleID) ?? [];
    for (const { mods, key, func } of mappings) {
      const hotkey = hs.hotkey.create(mods, key, func, null, null);
      if (!hotkey) {
        throw new Error(`${name}: cannot create ${mods.join("+")} ${key}`);
      }
      registered.push(hotkey);
    }
    hotkeys.set(bundleID, registered);
    if (running) onActivate(hs.application.frontmost());
    return AppSpecificHotkeys;
  },

  /** Whether apps are being watched. */
  isRunning: () => running,

  /** Starts enabling hotkeys for the app in front. */
  start() {
    if (running) return AppSpecificHotkeys;
    running = true;
    hs.application.on("didActivate", onActivate);
    onActivate(hs.application.frontmost());
    return AppSpecificHotkeys;
  },

  /** Disables the hotkeys and stops watching apps. */
  stop() {
    if (running) hs.application.off("didActivate", onActivate);
    running = false;
    onActivate(null);
    return AppSpecificHotkeys;
  },
};

module.exports = AppSpecificHotkeys;
