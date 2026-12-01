// Render cv/cv.html to one-page A4 PDFs (Arabic + English) with headless Chrome.
// Usage: npm run cv:build   (set CHROME_PATH if Chrome isn't in the default location)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../public/cv");
const source = pathToFileURL(join(here, "cv.html")).href;

const outputs = [
  { lang: "ar", file: "Kirolos_Moqbel_CV_AR.pdf" },
  { lang: "en", file: "Kirolos_Moqbel_CV_EN.pdf" },
];

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) {
  console.error("Chrome/Edge not found. Set CHROME_PATH.");
  process.exit(1);
}

const PORT = 9335;
const profile = mkdtempSync(join(tmpdir(), "cv-chrome-"));
const chrome = spawn(
  chromePath,
  ["--headless=new", "--disable-gpu", `--user-data-dir=${profile}`, `--remote-debugging-port=${PORT}`, "--allow-file-access-from-files", "about:blank"],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let targets;
  for (let i = 0; i < 60 && !targets; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    } catch {
      await sleep(250);
    }
  }
  const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));

  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  await send("Page.enable");
  await send("Runtime.enable");
  mkdirSync(outDir, { recursive: true });

  for (const { lang, file } of outputs) {
    await send("Page.navigate", { url: `${source}?lang=${lang}` });
    // Wait for web fonts and the photo before printing.
    await evaluate(`new Promise((resolve) => {
      const done = () => Promise.all([
        document.fonts.ready,
        ...[...document.images].map((img) => img.complete ? 0 : new Promise((r) => { img.onload = img.onerror = r; })),
      ]).then(() => setTimeout(resolve, 300));
      document.readyState === "complete" ? done() : addEventListener("load", done);
    })`);

    const fit = await evaluate(`(() => {
      const page = document.getElementById("page");
      const cols = [...page.querySelectorAll(".main, .side, .header")];
      const pageBottom = page.getBoundingClientRect().bottom;
      const contentBottom = Math.max(...cols.map((c) => {
        const last = c.lastElementChild; return last ? last.getBoundingClientRect().bottom : 0;
      }));
      return { pageBottom, contentBottom };
    })()`);
    if (fit.contentBottom > fit.pageBottom) {
      throw new Error(`${lang}: content overflows the A4 page by ${Math.ceil(fit.contentBottom - fit.pageBottom)}px`);
    }

    const { data } = await send("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
    });
    writeFileSync(join(outDir, file), Buffer.from(data, "base64"));
    console.log(`✓ public/cv/${file}  (${Math.round(fit.pageBottom - fit.contentBottom)}px spare)`);
  }

  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}
