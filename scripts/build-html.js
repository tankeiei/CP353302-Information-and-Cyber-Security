const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));

const LAB_DIRS = [
  "lab-01-osint",
  "lab-02-network-scanning",
  "lab-03-enumeration",
];

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFigure(fig) {
  if (fig.layout === "pair") {
    const cells = fig.images
      .map(
        (img) =>
          `<div class="figure-cell"><img src="${esc(img)}" alt="${esc(fig.caption)}" /></div>`
      )
      .join("\n          ");
    return `
      <figure class="figure-block">
        <div class="figure-pair">
          ${cells}
        </div>
        <figcaption class="figure-caption">${esc(fig.caption)}</figcaption>
      </figure>`;
  }
  const style = fig.maxWidthPct ? ` style="max-width: ${fig.maxWidthPct}%;"` : "";
  return `
      <figure class="figure-block figure-single">
        <img src="${esc(fig.images[0])}" alt="${esc(fig.caption)}"${style} />
        <figcaption class="figure-caption">${esc(fig.caption)}</figcaption>
      </figure>`;
}

function renderBlock(block) {
  switch (block.type) {
    case "target":
      return `<p class="target-line"><strong>${esc(block.label)}</strong> ${esc(block.text)}</p>`;
    case "paragraph":
      return `<p>${esc(block.text)}</p>`;
    case "code": {
      const lbl = block.label ? `<p class="query-label">${esc(block.label)}</p>` : "";
      return `${lbl}<div class="code-box">${esc(block.code)}</div>`;
    }
    case "table": {
      const ths = block.columns
        .map((c) => {
          const cls = [
            c.align === "center" ? "col-center" : "",
            c.nowrap ? "col-nowrap" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const style = c.widthPct ? ` style="width: ${c.widthPct}%;"` : "";
          return `<th${cls ? ` class="${cls}"` : ""}${style}>${esc(c.header)}</th>`;
        })
        .join("");

      const trs = block.rows
        .map((row) => {
          const tds = row
            .map((cell, idx) => {
              const col = block.columns[idx] || {};
              const clsList = [];
              if (col.align === "center") clsList.push("col-center");
              if (col.nowrap) clsList.push("col-nowrap");
              if (col.mono) clsList.push("col-mono");
              if (col.statusCol) {
                clsList.push(cell.includes("200") ? "status-ok" : "status-auth");
              }
              const cls = clsList.length ? ` class="${clsList.join(" ")}"` : "";
              return `<td${cls}>${esc(cell)}</td>`;
            })
            .join("");
          return `<tr>${tds}</tr>`;
        })
        .join("\n          ");

      return `
      <table class="data-table">
        <thead>
          <tr>${ths}</tr>
        </thead>
        <tbody>
          ${trs}
        </tbody>
      </table>`;
    }
    case "figure":
      return renderFigure(block);
    case "bullets": {
      const lis = block.items
        .map((it) => `<li><strong>${esc(it.lead)}</strong> ${esc(it.text)}</li>`)
        .join("\n        ");
      return `<ul class="notes-list">\n        ${lis}\n      </ul>`;
    }
    case "subsection": {
      const parts = [];
      parts.push(`<div class="subsection-block">`);
      parts.push(`  <div class="subsection-intro">`);
      parts.push(`    <h3 class="subsection-heading">${esc(block.heading)}</h3>`);
      if (block.code) {
        parts.push(`    <div class="code-box">${esc(block.code)}</div>`);
      }
      if (block.description) {
        const desc = block.description.replace(
          /^(What it does(?: & Result)?:)/,
          "<strong>$1</strong>"
        );
        const safeDesc = desc.startsWith("<strong>")
          ? desc.replace(/^(<strong>.*?<\/strong>)(.*)$/, (_, a, b) => a + esc(b))
          : esc(block.description);
        parts.push(`    <p>${safeDesc}</p>`);
      }
      parts.push(`  </div>`);
      if (block.warning) {
        parts.push(`  <div class="callout-warning">${esc(block.warning)}</div>`);
      }
      if (block.pending) {
        parts.push(`  <div class="callout-pending">${esc(block.pending)}</div>`);
      }
      if (Array.isArray(block.figures)) {
        for (const fig of block.figures) {
          parts.push(renderFigure(fig));
        }
      }
      parts.push(`</div>`);
      return parts.join("\n");
    }
    default:
      return "";
  }
}

function buildLabHtml(labDir) {
  const labPath = path.join(ROOT, labDir);
  const data = JSON.parse(fs.readFileSync(path.join(labPath, "content.json"), "utf8"));
  const { student, course } = config;

  const runningHeaderText = `${data.runningHeader} | ${course.code} ${course.shortName}`;

  const sectionsHtml = data.sections
    .map((sec) => {
      const cls = sec.pageBreakBefore ? "section-heading page-break" : "section-heading";
      const blocksHtml = sec.blocks.map(renderBlock).join("\n      ");
      return `
    <section>
      <h2 class="${cls}">${esc(sec.heading)}</h2>
      ${blocksHtml}
    </section>`;
    })
    .join("\n");

  const statusHtml = data.statusBadge
    ? `\n      <div class="status-badge">${esc(data.statusBadge)}</div>`
    : "";

  const runningHeaderCss = runningHeaderText.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(data.title)}</title>
  <link rel="stylesheet" href="../templates/report.css" />
  <style>
    @page { @top-right { content: "${runningHeaderCss}"; } }
    @page :first { @top-right { content: none; } }
  </style>
</head>
<body>
  <main class="report">
    <header class="report-header">
      <h1 class="report-title">${esc(data.title)}</h1>
      <p class="report-subtitle">Course: ${esc(course.code)} ${esc(course.name)} (${esc(course.section)})</p>${statusHtml}
    </header>

    <table class="meta-table">
      <tbody>
        <tr>
          <td class="meta-label">Name:</td>
          <td class="meta-value">${esc(student.name)}</td>
          <td class="meta-label">Student ID:</td>
          <td class="meta-value">${esc(student.studentId)}</td>
        </tr>
        <tr>
          <td class="meta-label">Course:</td>
          <td class="meta-value">${esc(course.code)} (${esc(course.section)})</td>
          <td class="meta-label">Instructor:</td>
          <td class="meta-value">${esc(course.instructor)}</td>
        </tr>
        <tr>
          <td class="meta-label">Faculty:</td>
          <td class="meta-value">${esc(student.faculty)}</td>
          <td class="meta-label">Date:</td>
          <td class="meta-value">${esc(data.date)}</td>
        </tr>
      </tbody>
    </table>
    ${sectionsHtml}

    <p class="ethical-note"><strong>Note:</strong> ${esc(data.ethicalNote)}</p>
  </main>
</body>
</html>
`;

  const outPath = path.join(labPath, "report.html");
  fs.writeFileSync(outPath, html, "utf8");
  console.log(`Generated HTML: ${path.relative(ROOT, outPath)}`);
}

for (const dir of LAB_DIRS) {
  buildLabHtml(dir);
}
