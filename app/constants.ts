import type { Condition, InspectionKind, RoomTemplate } from './types.js'

const DATABASE_NAME = 'quickcasa-rental-inspection'
const DATABASE_VERSION = 1

/**
 * Photos are scaled down to fit this many pixels on their longest side:
 * enough to show a scratch or a stain in the PDF, small enough that a
 * hundred photos fit in the browser's storage.
 */
const PHOTO_MAX_SIZE = 1600
const PHOTO_QUALITY = 0.8

/**
 * Backup files carry this name and version, so the app can tell its own
 * files apart and read older ones after the format changes.
 */
const BACKUP_FORMAT = 'quickcasa-rental-inspection'
const BACKUP_VERSION = 1

const SITE_ADDRESS = 'quickcasa.github.io/rental-inspection'

const KINDS: readonly InspectionKind[] = ['move-in', 'move-out', 'routine']

const KIND_LABELS: Readonly<Record<InspectionKind, string>> = {
  'move-in': 'Entrada',
  'move-out': 'Salida',
  routine: 'Rutina',
}

/**
 * How the report refers to the inspection a move-out is compared with, as in
 * "Changes since move-in".
 */
const BASELINE_PHRASES: Readonly<Record<InspectionKind, string>> = {
  'move-in': 'la entrada',
  'move-out': 'la salida',
  routine: 'la última inspección',
}

/**
 * The ratings someone can choose, in the order they're shown.
 */
const CONDITIONS: readonly Exclude<Condition, ''>[] = [
  'good',
  'fair',
  'poor',
  'not-applicable',
]

const CONDITION_LABELS: Readonly<Record<Condition, string>> = {
  '': 'Sin calificar',
  good: 'Bueno',
  fair: 'Regular',
  poor: 'Malo',
  'not-applicable': 'No aplica',
}

/**
 * How bad each rating is, to tell whether an item got worse since move-in.
 * Items that aren't rated, or don't apply, can't get worse.
 */
const CONDITION_RANKS: Readonly<Partial<Record<Condition, number>>> = {
  good: 1,
  fair: 2,
  poor: 3,
}

const WALLS_CEILING_FLOOR = ['Paredes', 'Techo', 'Piso'] as const

const ROOM_TEMPLATES: readonly RoomTemplate[] = [
  {
    name: 'Entrada y pasillos',
    items: [
      'Puerta principal y cerradura',
      ...WALLS_CEILING_FLOOR,
      'Clóset',
      'Luces y apagadores',
    ],
  },
  {
    name: 'Sala',
    items: [
      ...WALLS_CEILING_FLOOR,
      'Ventanas y mosquiteros',
      'Cortinas y persianas',
      'Luces y apagadores',
      'Contactos',
    ],
  },
  {
    name: 'Comedor',
    items: [
      ...WALLS_CEILING_FLOOR,
      'Ventanas y mosquiteros',
      'Cortinas y persianas',
      'Luces y apagadores',
      'Contactos',
    ],
  },
  {
    name: 'Cocina',
    items: [
      ...WALLS_CEILING_FLOOR,
      'Gabinetes y cajones',
      'Cubiertas',
      'Lavabo o tarja y llaves',
      'Refrigerador',
      'Estufa y horno',
      'Campana',
      'Lavavajillas',
      'Ventanas y mosquiteros',
      'Luces y apagadores',
      'Contactos',
    ],
  },
  {
    name: 'Recámara',
    items: [
      'Puerta',
      ...WALLS_CEILING_FLOOR,
      'Clóset',
      'Ventanas y mosquiteros',
      'Cortinas y persianas',
      'Luces y apagadores',
      'Contactos',
    ],
  },
  {
    name: 'Baño',
    items: [
      'Puerta',
      ...WALLS_CEILING_FLOOR,
      'Excusado',
      'Lavabo o tarja y llaves',
      'Tina o regadera',
      'Azulejos y sellador',
      'Espejo y botiquín',
      'Extractor',
      'Luces y apagadores',
    ],
  },
  {
    name: 'Lavandería',
    items: ['Lavadora', 'Secadora', 'Llaves y drenaje', 'Paredes', 'Piso'],
  },
  {
    name: 'Sótano',
    items: [
      'Escaleras y barandales',
      ...WALLS_CEILING_FLOOR,
      'Luces y apagadores',
      'Humedad o fugas',
    ],
  },
  {
    name: 'Balcón o patio',
    items: ['Puerta', 'Piso o terraza', 'Barandales', 'Luces'],
  },
  {
    name: 'Cochera o estacionamiento',
    items: ['Portón y control', 'Paredes', 'Piso', 'Luces'],
  },
  {
    name: 'Exterior y jardín',
    items: [
      'Pasto y jardín',
      'Bardas y rejas',
      'Entrada de autos y andadores',
      'Fachada y acabados',
      'Canaletas',
    ],
  },
  {
    name: 'Calefacción y aire acondicionado',
    items: [
      'Termostato',
      'Caldera o calefactores',
      'Aire acondicionado',
      'Rejillas y filtros',
    ],
  },
  {
    name: 'Seguridad',
    items: [
      'Detectores de humo',
      'Detectores de monóxido de carbono',
      'Extintor',
    ],
  },
  {
    name: 'Otro cuarto',
    items: [...WALLS_CEILING_FLOOR, 'Luces y apagadores'],
  },
]

/**
 * The rooms a new inspection starts with. More can be added, and any can be
 * removed.
 */
const DEFAULT_ROOMS: readonly string[] = [
  'Entrada y pasillos',
  'Sala',
  'Cocina',
  'Recámara',
  'Baño',
  'Seguridad',
]

export {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  BASELINE_PHRASES,
  CONDITION_LABELS,
  CONDITION_RANKS,
  CONDITIONS,
  DATABASE_NAME,
  DATABASE_VERSION,
  DEFAULT_ROOMS,
  KIND_LABELS,
  KINDS,
  PHOTO_MAX_SIZE,
  PHOTO_QUALITY,
  ROOM_TEMPLATES,
  SITE_ADDRESS,
}
