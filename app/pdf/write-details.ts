import {
  BASELINE_PHRASES,
  CONDITION_LABELS,
  KIND_LABELS,
} from '../constants.js'
import { findFlaggedItems } from '../find-flagged-items.js'
import { formatDate } from '../format-date.js'
import { formatTimestamp } from '../format-timestamp.js'
import { getInspectionTitle } from '../inspection-names.js'
import { splitLines } from '../split-lines.js'
import type { Inspection } from '../types.js'
import type { PdfWriter } from './pdf-writer.js'

/**
 * Writes the report's title and the facts about the inspection: where, when,
 * who, keys, meters and when the report was made. Blank facts are left out.
 *
 * @param {PdfWriter} writer The writer.
 * @param {Inspection} inspection The inspection.
 * @param {Date} now When the report is being made.
 */
function writeDetails(
  writer: PdfWriter,
  inspection: Inspection,
  now: Date,
): void {
  const { baseline } = inspection
  const tenants = splitLines(inspection.tenants)
  const items = inspection.rooms.flatMap(room => room.items)
  const rated = items.filter(item => item.condition !== '').length
  const phrase = baseline ? BASELINE_PHRASES[baseline.kind] : ''
  const facts: [string, string][] = [
    ['Dirección', inspection.address.trim()],
    ['Fecha de inspección', formatDate(inspection.date.trim())],
    ['Propietario o empresa', inspection.landlord.trim()],
    [tenants.length > 1 ? 'Inquilinos' : 'Inquilino', tenants.join(', ')],
    [
      'Comparado con',
      baseline
        ? `La inspección de ${KIND_LABELS[baseline.kind].toLowerCase()} del ${formatDate(baseline.date)}`
        : '',
    ],
    [`Llaves en ${phrase}`, baseline?.keys.trim() ?? ''],
    [baseline ? 'Llaves ahora' : 'Llaves', inspection.keys.trim()],
    ['Lecturas de medidores', inspection.meters.trim()],
    ['Elementos calificados', `${String(rated)} de ${String(items.length)}`],
    [
      'Reporte generado',
      formatTimestamp(now.toISOString(), inspection.timeZone),
    ],
  ]

  writer.text(`Reporte de ${getInspectionTitle(inspection).toLowerCase()}`, {
    size: 22,
    bold: true,
  })
  writer.space(10)

  for (const [label, value] of facts) {
    if (value !== '') {
      writer.fact(label, value)
    }
  }
}

/**
 * Lists the items that need a look before anything else: for a move-out,
 * everything rated worse than at move-in, and otherwise everything rated
 * poor.
 *
 * @param {PdfWriter} writer The writer.
 * @param {Inspection} inspection The inspection.
 */
function writeFlaggedItems(writer: PdfWriter, inspection: Inspection): void {
  const { baseline } = inspection
  const flagged = findFlaggedItems(inspection)
  const phrase = baseline ? BASELINE_PHRASES[baseline.kind] : ''

  if (baseline) {
    writer.heading(`Cambios desde ${phrase}`)

    if (flagged.length === 0) {
      writer.text(`Ningún elemento está peor que en ${phrase}.`)
    }
  } else if (flagged.length > 0) {
    writer.heading('Elementos en mal estado')
  }

  for (const entry of flagged) {
    const change = baseline
      ? `${CONDITION_LABELS[entry.before]} en ${phrase}, ${CONDITION_LABELS[entry.after].toLowerCase()} ahora.`
      : ''

    writer.text(
      `${entry.room || 'Cuarto sin nombre'}: ${entry.item || 'Elemento sin nombre'}`,
      { bold: true },
    )

    const detail = [change, entry.notes].filter(part => part !== '').join(' ')

    if (detail !== '') {
      writer.text(detail)
    }

    writer.space(4)
  }
}

export { writeDetails, writeFlaggedItems }
