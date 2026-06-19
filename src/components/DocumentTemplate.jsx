import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import { buildRows } from '../config/documentRows'

const S = StyleSheet.create({
  page: {
    paddingTop: 28, paddingBottom: 28, paddingLeft: 30, paddingRight: 30,
    fontSize: 9,
    fontFamily: 'Helvetica',
    lineHeight: 1.55,
  },
  heading: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 8,
  },
  table: {
    borderLeftWidth: 1,
    borderTopWidth: 1,
    borderColor: '#000',
    width: '100%',
  },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#000' },
  srCell:      { width: '7%',  borderRightWidth: 1, borderColor: '#000', padding: 5 },
  commentCell: { width: '26%', borderRightWidth: 1, borderColor: '#000', padding: 5, fontFamily: 'Helvetica-Bold' },
  justCell:    { flex: 1,      borderRightWidth: 1, borderColor: '#000', padding: 5 },
  wideLabel:   { width: '33%', borderRightWidth: 1, borderColor: '#000', padding: 5, fontFamily: 'Helvetica-Bold' },
  b: { fontFamily: 'Helvetica-Bold' },
  p: { marginBottom: 5 },
})

// Render an array of { text, bold } runs as inline <Text> spans
function Runs({ runs }) {
  return runs.map((r, i) => (
    <Text key={i} style={r.bold ? S.b : {}}>{r.text}</Text>
  ))
}

// Render an array-of-arrays of runs as stacked paragraphs
function Cell({ paragraphs }) {
  return paragraphs.map((para, i) => (
    <Text key={i} style={i < paragraphs.length - 1 ? S.p : {}}>
      <Runs runs={para} />
    </Text>
  ))
}

function HeaderRow() {
  return (
    <View style={S.row}>
      <View style={[S.srCell, { fontFamily: 'Helvetica-Bold' }]}><Text>SR.{'\n'}No.</Text></View>
      <View style={S.commentCell}><Text>Comments</Text></View>
      <View style={S.justCell}><Text style={S.b}>Justifications</Text></View>
    </View>
  )
}

function TableRow({ row }) {
  return (
    <View style={S.row} wrap={false}>
      <View style={S.srCell}><Text>{row.sr}</Text></View>
      <View style={S.commentCell}><Text>{row.comment}</Text></View>
      <View style={S.justCell}><Cell paragraphs={row.paragraphs} /></View>
    </View>
  )
}

function WideTableRow({ row }) {
  return (
    <View style={S.row} wrap={false}>
      <View style={S.wideLabel}><Text>{row.label}</Text></View>
      <View style={S.justCell}><Cell paragraphs={row.paragraphs} /></View>
    </View>
  )
}

function renderRow(row, i) {
  if (row.type === 'header')  return <HeaderRow key={i} />
  if (row.type === 'wideRow') return <WideTableRow key={i} row={row} />
  return <TableRow key={i} row={row} />
}

export default function DocumentTemplate({ values: v }) {
  const allRows = buildRows(v)
  const pages = [1, 2, 3].map(p =>
    allRows.filter(r => r.type === 'header' ? p === 1 : r.page === p)
  )

  return (
    <Document>
      {pages.map((pageRows, pi) => (
        <Page key={pi} size="A4" style={S.page}>
          {pi === 0 && <Text style={S.heading}>{v.recommenderName}</Text>}
          <View style={S.table}>
            {pageRows.map(renderRow)}
          </View>
        </Page>
      ))}
    </Document>
  )
}
