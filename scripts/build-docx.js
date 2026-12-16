const fs = require("fs");
const path = require("path");
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  ImageRun,
  Header,
  Footer,
  PageNumber,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  VerticalAlign,
  LevelFormat,
  PageBreak,
} = require("docx");

const ROOT = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));

const LAB_DIRS = [
  "lab-01-osint",
  "lab-02-network-scanning",
  "lab-03-enumeration",
];

const FONT_BODY = "Calibri";
const FONT_MONO = "Consolas";
const COLOR_DARK = "111827";
const COLOR_TEXT = "1F2937";
const COLOR_MUTED = "4B5563";
const COLOR_BORDER = "D1D5DB";
const COLOR_CODE_BG = "F4F5F7";
const COLOR_TH_BG = "F3F4F6";
const CONTENT_WIDTH_DXA = 9500; // A4 width (11906) - 2 * 1203 margin

const NONE_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = {
  top: NONE_BORDER,
  bottom: NONE_BORDER,
  left: NONE_BORDER,
  right: NONE_BORDER,
};

function readPngSize(filePath) {
  const buf = fs.readFileSync(filePath);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    data: buf,
  };
}

function fitDimensions(origW, origH, maxW, maxH) {
  const scale = Math.min(maxW / origW, maxH / origH, 1);
  return {
    width: Math.round(origW * scale),
    height: Math.round(origH * scale),
  };
}

function makeCodeBox(codeText) {
  const lines = String(codeText).split("\n");
  const paragraphs = lines.map(
    (line, idx) =>
      new Paragraph({
        spacing: {
          before: idx === 0 ? 40 : 10,
          after: idx === lines.length - 1 ? 40 : 10,
          line: 260,
        },
        children: [
          new TextRun({
            text: line,
            font: FONT_MONO,
            size: 19, // 9.5pt
            color: COLOR_DARK,
          }),
        ],
      })
  );

  return new Table({
    width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH_DXA],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: COLOR_CODE_BG },
            margins: { top: 80, bottom: 80, left: 160, right: 140 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: "D8DDE4" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "D8DDE4" },
              right: { style: BorderStyle.SINGLE, size: 4, color: "D8DDE4" },
              left: { style: BorderStyle.SINGLE, size: 20, color: COLOR_DARK },
            },
            children: paragraphs,
          }),
        ],
      }),
    ],
  });
}

function makeCalloutBox(text, kind) {
  const isWarning = kind === "warning";
  return new Table({
    width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH_DXA],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
            shading: {
              type: ShadingType.CLEAR,
              fill: isWarning ? "FEF2F2" : "FFFBEB",
            },
            margins: { top: 90, bottom: 90, left: 160, right: 140 },
            borders: {
              top: {
                style: isWarning ? BorderStyle.SINGLE : BorderStyle.DASHED,
                size: 6,
                color: isWarning ? "FECACA" : "D97706",
              },
              bottom: {
                style: isWarning ? BorderStyle.SINGLE : BorderStyle.DASHED,
                size: 6,
                color: isWarning ? "FECACA" : "D97706",
              },
              right: {
                style: isWarning ? BorderStyle.SINGLE : BorderStyle.DASHED,
                size: 6,
                color: isWarning ? "FECACA" : "D97706",
              },
              left: {
                style: isWarning ? BorderStyle.SINGLE : BorderStyle.DASHED,
                size: isWarning ? 20 : 6,
                color: isWarning ? "DC2626" : "D97706",
              },
            },
            children: [
              new Paragraph({
                spacing: { before: 20, after: 20 },
                children: [
                  new TextRun({
                    text,
                    font: FONT_BODY,
                    size: 19,
                    color: isWarning ? "7F1D1D" : "78350F",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function makeDataTable(block) {
  const colWidths = block.columns.map((c) => c.widthDxa);
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: block.columns.map(
      (c) =>
        new TableCell({
          width: { size: c.widthDxa, type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: COLOR_TH_BG },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 80, bottom: 80, left: 100, right: 100 },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 12, color: COLOR_DARK },
            bottom: { style: BorderStyle.SINGLE, size: 8, color: "9CA3AF" },
            left: NONE_BORDER,
            right: NONE_BORDER,
          },
          children: [
            new Paragraph({
              alignment:
                c.align === "center" ? AlignmentType.CENTER : AlignmentType.LEFT,
              spacing: { before: 0, after: 0 },
              children: [
                new TextRun({
                  text: c.header,
                  font: FONT_BODY,
                  size: 19,
                  bold: true,
                  color: COLOR_DARK,
                }),
              ],
            }),
          ],
        })
    ),
  });

  const dataRows = block.rows.map((row, rIdx) => {
    const isLast = rIdx === block.rows.length - 1;
    return new TableRow({
      cantSplit: true,
      children: row.map((val, cIdx) => {
        const col = block.columns[cIdx];
        const isOk = col.statusCol && val.includes("200");
        return new TableCell({
          width: { size: col.widthDxa, type: WidthType.DXA },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 70, bottom: 70, left: 100, right: 100 },
          borders: {
            top: NONE_BORDER,
            bottom: isLast
              ? { style: BorderStyle.SINGLE, size: 12, color: COLOR_DARK }
              : { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
            left: NONE_BORDER,
            right: NONE_BORDER,
          },
          children: [
            new Paragraph({
              alignment:
                col.align === "center" ? AlignmentType.CENTER : AlignmentType.LEFT,
              spacing: { before: 0, after: 0 },
              children: [
                new TextRun({
                  text: val,
                  font: col.mono ? FONT_MONO : FONT_BODY,
                  size: col.mono ? 18 : 19,
                  bold: isOk,
                  color: col.statusCol && !isOk ? COLOR_MUTED : COLOR_TEXT,
                }),
              ],
            }),
          ],
        });
      }),
    });
  });

  return new Table({
    width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows],
  });
}

function makeFigureBlocks(labPath, fig) {
  const out = [];
  if (fig.layout === "pair") {
    const halfDxa = Math.floor(CONTENT_WIDTH_DXA / 2);
    const cells = fig.images.map((relPath) => {
      const fullPath = path.join(labPath, relPath);
      const img = readPngSize(fullPath);
      const dims = fitDimensions(img.width, img.height, 295, 340);
      return new TableCell({
        width: { size: halfDxa, type: WidthType.DXA },
        borders: NO_BORDERS,
        margins: { top: 40, bottom: 40, left: 50, right: 50 },
        verticalAlign: VerticalAlign.TOP,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 0 },
            children: [
              new ImageRun({
                type: "png",
                data: img.data,
                transformation: dims,
              }),
            ],
          }),
        ],
      });
    });

    out.push(
      new Table({
        width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
        columnWidths: [halfDxa, CONTENT_WIDTH_DXA - halfDxa],
        rows: [new TableRow({ cantSplit: true, children: cells })],
      })
    );
  } else {
    const fullPath = path.join(labPath, fig.images[0]);
    const img = readPngSize(fullPath);
    const maxW = Math.round(580 * ((fig.maxWidthPct || 80) / 100));
    const dims = fitDimensions(img.width, img.height, maxW, 430);
    out.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        keepNext: true,
        spacing: { before: 120, after: 60 },
        children: [
          new ImageRun({
            type: "png",
            data: img.data,
            transformation: dims,
          }),
        ],
      })
    );
  }

  out.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 140 },
      children: [
        new TextRun({
          text: fig.caption,
          font: FONT_BODY,
          size: 18,
          italics: true,
          color: COLOR_MUTED,
        }),
      ],
    })
  );
  return out;
}

async function buildLabDocx(labDir) {
  const labPath = path.join(ROOT, labDir);
  const data = JSON.parse(fs.readFileSync(path.join(labPath, "content.json"), "utf8"));
  const { student, course } = config;

  const children = [];

  // Title
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 60 },
      children: [
        new TextRun({
          text: data.title,
          font: FONT_BODY,
          size: 36, // 18pt
          bold: true,
          color: COLOR_DARK,
        }),
      ],
    })
  );

  // Subtitle with solid bottom border
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 140 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 14, color: COLOR_DARK, space: 6 },
      },
      children: [
        new TextRun({
          text: `Course: ${course.code} ${course.name} (${course.section})`,
          font: FONT_BODY,
          size: 20,
          color: COLOR_MUTED,
        }),
      ],
    })
  );

  if (data.statusBadge) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 40, after: 100 },
        children: [
          new TextRun({
            text: `[ ${data.statusBadge} ]`,
            font: FONT_BODY,
            size: 18,
            bold: true,
            color: "92400E",
          }),
        ],
      })
    );
  }

  // Metadata Table
  const metaWidths = [1350, 3400, 1350, 3400];
  const metaRowsData = [
    ["Name:", student.name, "Student ID:", student.studentId],
    ["Course:", `${course.code} (${course.section})`, "Instructor:", course.instructor],
    ["Faculty:", student.faculty, "Date:", data.date],
  ];

  children.push(
    new Table({
      width: { size: CONTENT_WIDTH_DXA, type: WidthType.DXA },
      columnWidths: metaWidths,
      rows: metaRowsData.map((r, rIdx) => {
        const isLast = rIdx === metaRowsData.length - 1;
        return new TableRow({
          cantSplit: true,
          children: r.map((cellText, cIdx) => {
            const isLabel = cIdx === 0 || cIdx === 2;
            return new TableCell({
              width: { size: metaWidths[cIdx], type: WidthType.DXA },
              margins: { top: 45, bottom: isLast ? 90 : 45, left: 40, right: 40 },
              borders: {
                top: NONE_BORDER,
                left: NONE_BORDER,
                right: NONE_BORDER,
                bottom: isLast
                  ? { style: BorderStyle.SINGLE, size: 6, color: COLOR_BORDER }
                  : NONE_BORDER,
              },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: cellText,
                      font: FONT_BODY,
                      size: 20,
                      bold: isLabel,
                      color: isLabel ? COLOR_DARK : COLOR_TEXT,
                    }),
                  ],
                }),
              ],
            });
          }),
        });
      }),
    })
  );

  // Sections
  for (const sec of data.sections) {
    if (sec.pageBreakBefore) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
    }

    children.push(
      new Paragraph({
        keepNext: true,
        spacing: { before: 240, after: 120 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 10, color: COLOR_DARK, space: 3 },
        },
        children: [
          new TextRun({
            text: sec.heading,
            font: FONT_BODY,
            size: 26, // 13pt
            bold: true,
            color: COLOR_DARK,
          }),
        ],
      })
    );

    for (const block of sec.blocks) {
      if (block.type === "target") {
        children.push(
          new Paragraph({
            spacing: { before: 40, after: 80 },
            children: [
              new TextRun({ text: `${block.label} `, font: FONT_BODY, size: 20, bold: true, color: COLOR_DARK }),
              new TextRun({ text: block.text, font: FONT_BODY, size: 20, color: COLOR_TEXT }),
            ],
          })
        );
      } else if (block.type === "paragraph") {
        children.push(
          new Paragraph({
            spacing: { before: 40, after: 100 },
            children: [
              new TextRun({ text: block.text, font: FONT_BODY, size: 20, color: COLOR_TEXT }),
            ],
          })
        );
      } else if (block.type === "code") {
        if (block.label) {
          children.push(
            new Paragraph({
              keepNext: true,
              spacing: { before: 40, after: 50 },
              children: [
                new TextRun({ text: block.label, font: FONT_BODY, size: 20, color: COLOR_MUTED }),
              ],
            })
          );
        }
        children.push(makeCodeBox(block.code));
        children.push(new Paragraph({ spacing: { before: 0, after: 80 }, children: [] }));
      } else if (block.type === "table") {
        children.push(makeDataTable(block));
        children.push(new Paragraph({ spacing: { before: 0, after: 100 }, children: [] }));
      } else if (block.type === "figure") {
        children.push(...makeFigureBlocks(labPath, block));
      } else if (block.type === "bullets") {
        for (const it of block.items) {
          children.push(
            new Paragraph({
              numbering: { reference: "report-bullets", level: 0 },
              spacing: { before: 40, after: 60 },
              children: [
                new TextRun({ text: `${it.lead} `, font: FONT_BODY, size: 20, bold: true, color: COLOR_DARK }),
                new TextRun({ text: it.text, font: FONT_BODY, size: 20, color: COLOR_TEXT }),
              ],
            })
          );
        }
      } else if (block.type === "subsection") {
        children.push(
          new Paragraph({
            keepNext: true,
            spacing: { before: 180, after: 70 },
            children: [
              new TextRun({ text: block.heading, font: FONT_BODY, size: 22, bold: true, color: COLOR_DARK }),
            ],
          })
        );

        if (block.code) {
          children.push(makeCodeBox(block.code));
        }

        if (block.description) {
          const match = block.description.match(/^(What it does(?: & Result)?:)\s*(.*)$/);
          children.push(
            new Paragraph({
              spacing: { before: 90, after: 90 },
              children: match
                ? [
                    new TextRun({ text: `${match[1]} `, font: FONT_BODY, size: 20, bold: true, color: COLOR_DARK }),
                    new TextRun({ text: match[2], font: FONT_BODY, size: 20, color: COLOR_TEXT }),
                  ]
                : [
                    new TextRun({ text: block.description, font: FONT_BODY, size: 20, color: COLOR_TEXT }),
                  ],
            })
          );
        }

        if (block.warning) {
          children.push(makeCalloutBox(block.warning, "warning"));
          children.push(new Paragraph({ spacing: { before: 0, after: 60 }, children: [] }));
        }

        if (block.pending) {
          children.push(makeCalloutBox(block.pending, "pending"));
          children.push(new Paragraph({ spacing: { before: 0, after: 60 }, children: [] }));
        }

        if (Array.isArray(block.figures)) {
          for (const fig of block.figures) {
            children.push(...makeFigureBlocks(labPath, fig));
          }
        }
      }
    }
  }

  // Ethical Note
  children.push(
    new Paragraph({
      spacing: { before: 180, after: 0 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 6, color: COLOR_BORDER, space: 6 },
      },
      children: [
        new TextRun({ text: "Note: ", font: FONT_BODY, size: 19, bold: true, italics: true, color: COLOR_TEXT }),
        new TextRun({ text: data.ethicalNote, font: FONT_BODY, size: 19, italics: true, color: COLOR_MUTED }),
      ],
    })
  );

  const runningHeaderText = `${data.runningHeader} | ${course.code} ${course.shortName}`;

  const doc = new Document({
    numbering: {
      config: [
        {
          reference: "report-bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "\u2022",
              alignment: AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: { left: 420, hanging: 220 },
                },
              },
            },
          ],
        },
      ],
    },
    styles: {
      default: {
        document: {
          run: { font: FONT_BODY, size: 20, color: COLOR_TEXT },
          paragraph: { spacing: { line: 276 } },
        },
      },
    },
    sections: [
      {
        properties: {
          titlePage: true,
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1020, bottom: 1020, left: 1203, right: 1203 },
          },
        },
        headers: {
          first: new Header({ children: [] }),
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: runningHeaderText,
                    font: FONT_BODY,
                    size: 17,
                    color: "6B7280",
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          first: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: "Page ", font: FONT_BODY, size: 17, color: "6B7280" }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT_BODY, size: 17, color: "6B7280" }),
                ],
              }),
            ],
          }),
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: "Page ", font: FONT_BODY, size: 17, color: "6B7280" }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT_BODY, size: 17, color: "6B7280" }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(labPath, `${data.outputBasename}.docx`);
  fs.writeFileSync(outPath, buffer);
  const sizeKb = (buffer.length / 1024).toFixed(1);
  console.log(`Generated DOCX: ${path.relative(ROOT, outPath)} (${sizeKb} KB)`);
}

(async () => {
  for (const dir of LAB_DIRS) {
    await buildLabDocx(dir);
  }
})();
