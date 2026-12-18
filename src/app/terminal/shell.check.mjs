// Run with: node src/app/terminal/shell.check.mjs
import assert from "node:assert";
import { run } from "./shell.js";

const fs = { "a.txt": "hi", d: { "b.txt": "yo" } };
const out = (line, cwd = []) => run(fs, cwd, line)?.out;

assert.equal(out("ls -la"), "a.txt  d/");
assert.equal(out("cat d/b.txt"), "yo");
assert.equal(out("cat ../a.txt", ["d"]), "hi");
assert.equal(out("cat d"), "cat: d: is a directory");
assert.equal(out("cat constructor"), "cat: constructor: no such file");
assert.deepEqual(run(fs, [], "cd d").cwd, ["d"]);
assert.deepEqual(run(fs, ["d"], "cd").cwd, []);
assert.equal(out("pwd", ["d"]), "~/d");
assert.equal(run(fs, [], "whoami"), null);
console.log("shell ok");
