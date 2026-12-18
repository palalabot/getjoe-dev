/** @typedef {{ [name: string]: string | Dir }} Dir  A folder; strings are files. */

/**
 * The node at `path`, seen from `cwd`. "~" and "/" both mean home.
 * @param {Dir} root
 * @param {string[]} cwd
 * @param {string} path
 */
function resolve(root, cwd, path) {
  const parts = /^[~/]/.test(path) ? [] : [...cwd];
  for (const part of path.replace(/^~/, "").split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  /** @type {string | Dir | undefined} */
  let node = root;
  for (const part of parts) {
    node =
      typeof node === "object" && Object.hasOwn(node, part)
        ? node[part]
        : undefined;
  }
  return { node, parts };
}

/**
 * ls, cd, cat and pwd. Returns null for any other command.
 * @param {Dir} root
 * @param {string[]} cwd
 * @param {string} line
 * @returns {{ out: string, cwd: string[] } | null}
 */
export function run(root, cwd, line) {
  const [name, ...args] = line.split(" ");
  const path = args.find((a) => !a.startsWith("-"));
  /** @param {string} out */
  const say = (out) => ({ out, cwd });

  if (name === "pwd") return say(["~", ...cwd].join("/"));
  if (name !== "ls" && name !== "cd" && name !== "cat") return null;
  if (name === "cat" && !path) return say("usage: cat <file>");

  const { node, parts } = resolve(
    root,
    cwd,
    path ?? (name === "cd" ? "~" : "."),
  );
  // cat prints a file, and nothing at all when there is no such file.
  if (name === "cat") return say(typeof node === "string" ? node : "");
  if (node === undefined) return say(`${name}: ${path}: no such directory`);
  if (typeof node === "string")
    return say(name === "ls" ? (path ?? "") : `cd: ${path}: not a directory`);
  const list = Object.entries(node)
    .map(([n, child]) => (typeof child === "string" ? n : `${n}/`))
    .join("  ");
  // cd also shows where you landed and what is in it.
  return name === "ls"
    ? say(list)
    : { out: `${["~", ...parts].join("/")}\n${list}`, cwd: parts };
}
