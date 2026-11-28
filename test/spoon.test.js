const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { createHs, loadSpoon } = require("hs2-mock");

const MAIL = "com.example.mail";
const EDITOR = "com.example.editor";

function setup(t, front = "com.example.other") {
  const { hs, ctl } = createHs();
  ctl.activate(front);
  const spoon = loadSpoon(path.join(__dirname, ".."), hs);
  t.after(() => spoon.stop());
  const pressed = [];
  const mapping = (key) => ({
    mods: ["ctrl"],
    key,
    func: () => pressed.push(key),
  });
  spoon
    .register(MAIL, [mapping("a"), mapping("b")])
    .register(EDITOR, [mapping("c")]);
  const enabled = () =>
    ctl.hotkeys.filter((h) => h.isEnabled()).map((h) => h.key);
  return { hs, ctl, spoon, pressed, mapping, enabled };
}

test("binds nothing before start", (t) => {
  assert.deepEqual(setup(t, MAIL).enabled(), []);
});

test("a hotkey calls its mapping's function", (t) => {
  const { ctl, pressed } = setup(t);
  ctl.hotkeys[0].onPressed();
  assert.deepEqual(pressed, ["a"]);
});

test("enables the keys of the app already in front at start", (t) => {
  const { spoon, enabled } = setup(t, MAIL);
  spoon.start();
  assert.deepEqual(enabled(), ["a", "b"]);
});

test("swaps keys as apps are activated", (t) => {
  const { ctl, spoon, enabled } = setup(t);
  spoon.start();
  for (const [app, keys] of [
    [MAIL, ["a", "b"]],
    [EDITOR, ["c"]],
    ["com.example.other", []],
  ]) {
    ctl.activate(app);
    assert.deepEqual(enabled(), keys, app);
  }
});

test("copes with an app that has no bundle ID", (t) => {
  const { ctl, spoon, enabled } = setup(t);
  spoon.start();
  ctl.activate(MAIL);
  ctl.activate(null);
  assert.deepEqual(enabled(), []);
});

test("adds to an app's earlier mappings", (t) => {
  const { ctl, spoon, mapping, enabled } = setup(t);
  spoon.register(MAIL, [mapping("d")]).start();
  ctl.activate(MAIL);
  assert.deepEqual(enabled(), ["a", "b", "d"]);
});

test("registering for the app in front enables right away", (t) => {
  const { ctl, spoon, mapping, enabled } = setup(t);
  spoon.start();
  ctl.activate("com.example.late");
  spoon.register("com.example.late", [mapping("e")]);
  assert.deepEqual(enabled(), ["e"]);
});

test("register() throws when a key cannot be bound", (t) => {
  const { hs, spoon, mapping } = setup(t);
  hs.hotkey.create = () => null;
  assert.throws(() => spoon.register(MAIL, [mapping("nope")]), /ctrl.*nope/);
});

test("reports whether it is running, and chains", (t) => {
  const { spoon } = setup(t);
  assert.equal(spoon.isRunning(), false);
  assert.equal(spoon.start(), spoon);
  assert.equal(spoon.isRunning(), true);
  assert.equal(spoon.stop(), spoon);
  assert.equal(spoon.isRunning(), false);
});

test("start() twice keeps a single listener", (t) => {
  const { hs, spoon } = setup(t);
  const on = t.mock.method(hs.application, "on");
  spoon.start().start();
  assert.equal(on.mock.callCount(), 1);
});

test("stop() disables the keys and stops watching", (t) => {
  const { ctl, spoon, enabled } = setup(t);
  spoon.start();
  ctl.activate(MAIL);
  spoon.stop();
  assert.deepEqual(enabled(), []);
  ctl.activate(EDITOR);
  assert.deepEqual(enabled(), []);
});

test("stop() is safe when it never started", (t) => {
  assert.doesNotThrow(() => setup(t).spoon.stop().start().stop());
});
