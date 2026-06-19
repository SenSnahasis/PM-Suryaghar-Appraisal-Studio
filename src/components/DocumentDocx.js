import {
  Document, Packer, Paragraph, Table, TableRow, TableCell,
  TextRun, WidthType, BorderStyle, AlignmentType, VerticalAlign, PageBreak,
} from 'docx'
import { buildRows } from '../config/documentRows'

const FONT      = 'Arial'
const SIZE      = 22   // 11pt (docx uses half-points)
const SIZE_HEAD = 26   // 13pt

const BORDER = { style: BorderStyle.SINGLE, size: 1, color: '000000' }
const ALL_BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER }

// Vertical padding kept tight so content fits 3 pages; horizontal gives readability
const CELL_MARGINS = { top: 60, bottom: 60, left: 110, right: 110 }

const NO_SPACE  = { before: 0, after: 0,  line: 252 }
const GAP_SPACE = { before: 0, after: 90, line: 252 }

function run(text, bold = false) {
  return new TextRun({
    text: String(text),
    bold,
    font: FONT,
    size: SIZE,
    color: '000000',
  })
}

function justPara(paraRuns, isLast) {
  return new Paragraph({
    children: paraRuns.map(r => run(r.text, r.bold)),
    alignment: AlignmentType.BOTH,
    spacing: isLast ? NO_SPACE : GAP_SPACE,
  })
}

function justParas(paragraphs) {
  return paragraphs.map((para, i) => justPara(para, i === paragraphs.length - 1))
}

function simplePara(text, bold = false, alignment = AlignmentType.BOTH) {
  return new Paragraph({
    children: [run(text, bold)],
    alignment,
    spacing: NO_SPACE,
  })
}

function plain(str) { return str.replace(/\n/g, ' ') }

function makeCell(widthPct, children, extra = {}) {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    borders: ALL_BORDERS,
    verticalAlign: VerticalAlign.TOP,
    margins: CELL_MARGINS,
    children,
    ...extra,
  })
}

function buildTableRow(row) {
  if (row.type === 'header') {
    return new TableRow({
      children: [
        makeCell(7,  [simplePara('SR. No.',       true, AlignmentType.LEFT)]),
        makeCell(26, [simplePara('Comments',       true, AlignmentType.LEFT)]),
        makeCell(67, [simplePara('Justifications', true, AlignmentType.LEFT)]),
      ],
    })
  }

  if (row.type === 'wideRow') {
    return new TableRow({
      children: [
        makeCell(33, [simplePara(plain(row.label), true)], { columnSpan: 2 }),
        makeCell(67, justParas(row.paragraphs)),
      ],
    })
  }

  return new TableRow({
    children: [
      makeCell(7,  [simplePara(row.sr,                true, AlignmentType.LEFT)]),
      makeCell(26, [simplePara(plain(row.comment),    true, AlignmentType.BOTH)]),
      makeCell(67, justParas(row.paragraphs)),
    ],
  })
}

function makeTable(rows) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map(buildTableRow),
  })
}

function pageBreakPara() {
  return new Paragraph({
    children: [new PageBreak()],
    spacing: NO_SPACE,
  })
}

export async function generateDocx(v) {
  const allRows = buildRows(v)

  const page1 = allRows.filter(r => r.type === 'header' || r.page === 1)
  const page2 = allRows.filter(r => r.page === 2)
  const page3 = allRows.filter(r => r.page === 3)

  const doc = new Document({
    styles: {
      default: {
        document: {
          run:       { font: FONT, size: SIZE, color: '000000' },
          paragraph: { spacing: NO_SPACE },
        },
      },
    },
    sections: [{
      properties: {
        page: {
          margin: { top: 600, bottom: 600, left: 750, right: 750 },
        },
      },
      children: [
        // ── Recommender heading ──
        new Paragraph({
          children: [new TextRun({ text: v.recommenderName, bold: true, font: FONT, size: SIZE_HEAD, color: '000000' })],
          spacing: { before: 0, after: 160 },
        }),

        // ── Page 1 table ──
        makeTable(page1),

        // ── Page break → Page 2 ──
        pageBreakPara(),
        makeTable(page2),

        // ── Page break → Page 3 ──
        pageBreakPara(),
        makeTable(page3),
      ],
    }],
  })

  return Packer.toBlob(doc)
}
