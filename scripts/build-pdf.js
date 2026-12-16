const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

const LAB_DIRS = [
  "lab-01-osint",
  "lab-02-network-scanning",
  "lab-03-enumeration",
];

function findChrome() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("Could not locate Chrome or Edge executable for PDF generation.");
}

const chromePath = findChrome();

for (const dir of LAB_DIRS) {
  const labPath = path.join(ROOT, dir);
  const data = JSON.parse(fs.readFileSync(path.join(labPath, "content.json"), "utf8"));
  const htmlPath = path.join(labPath, "report.html");
  const pdfPath = path.join(labPath, `${data.outputBasename}.pdf`);

  const fileUrl = pathToFileURL(htmlPath).href;

  execFileSync(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfPath}`,
      fileUrl,
    ],
    { stdio: "pipe" }
  );

  const sizeKb = (fs.statSync(pdfPath).size / 1024).toFixed(1);
  console.log(`Generated PDF:  ${path.relative(ROOT, pdfPath)} (${sizeKb} KB)`);
}
