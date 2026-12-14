/**
 * BioNav GPS Marino — Catálogo de Perfiles de Muestreo y Navegación
 * Autor: Aldrin Monroy Rospigliosi, Ilo - Perú
 * Estándar geodésico: WGS84
 */

export const BIONAV_AUTHOR = "Aldrin Monroy Rospigliosi, Ilo - Perú";

export const BIONAV_PROFILES = Object.freeze({
  macha_bn: {
    id: "macha_bn",
    label: "Macha / Banco Natural",
    shortLabel: "Macha (BN)",
    category: "marine_benthic",
    badgeColor: "#d97706",
    defaultDatum: "WGS84",
    description:
      "Evaluación intermareal y de bancos naturales de Mesodesma donacium (sector, estrato, densidad, tallas y salinidad/OD de referencia).",
    fields: [
      { key: "banco_sector", label: "Banco / Sector", type: "text", placeholder: "Ej. BN Islay - S2" },
      { key: "estrato", label: "Estrato / Zona", type: "select", options: ["Intermareal", "Rompiente", "Submareal"] },
      { key: "cuadrante_transecto", label: "Cuadrante / Transecto", type: "text", placeholder: "Ej. T01-C03" },
      { key: "densidad_ind_m2", label: "Densidad (ind/m²)", type: "number", step: "0.1" },
      { key: "salinidad_ups", label: "Salinidad (UPS)", type: "number", step: "0.1" },
      { key: "od_ml_l", label: "OD (mL/L)", type: "number", step: "0.01" },
      { key: "observaciones", label: "Observaciones", type: "text", placeholder: "Sedimento, marejada, descarga..." }
    ]
  },

  oceanografia: {
    id: "oceanografia",
    label: "Oceanografía / Calidad",
    shortLabel: "Oceanografía",
    category: "oceanography",
    badgeColor: "#0284c7",
    defaultDatum: "WGS84",
    description:
      "Estaciones costeras fijas y puntos oceanográficos (TSM, salinidad, densidad potencial, OD y masa de agua).",
    fields: [
      { key: "estacion_id", label: "Estación / Punto", type: "text", placeholder: "Ej. ECF Ilo - 5 mn" },
      { key: "profundidad_m", label: "Profundidad (m)", type: "number", step: "0.1" },
      { key: "tsm_c", label: "TSM (°C)", type: "number", step: "0.01" },
      { key: "salinidad_ups", label: "Salinidad (UPS)", type: "number", step: "0.01" },
      { key: "od_ml_l", label: "OD (mL/L)", type: "number", step: "0.01" },
      { key: "masa_agua", label: "Masa de Agua / Nota", type: "text", placeholder: "Ej. ACF / ASS / Transición" }
    ]
  },

  basura_marina: {
    id: "basura_marina",
    label: "Basura Plástica Marina",
    shortLabel: "Basura Marina",
    category: "coastal_litter",
    badgeColor: "#059669",
    defaultDatum: "WGS84",
    description:
      "Monitoreo de residuos plásticos en playas y línea de costa (transecto, ancho de playa, categoría y conteo).",
    fields: [
      { key: "playa_sitio", label: "Playa / Sector", type: "text", placeholder: "Ej. Pozo de Lisas Norte" },
      { key: "transecto_id", label: "Transecto", type: "text", placeholder: "Ej. TR-01" },
      { key: "fraccion_tamano", label: "Fracción", type: "select", options: ["Macro (>2.5 cm)", "Meso (5 mm–2.5 cm)", "Micro (<5 mm)"] },
      { key: "conteo_items", label: "Conteo / Ítems", type: "number", step: "1" },
      { key: "polimero_regla", label: "Polímero / Tipo", type: "text", placeholder: "Ej. PP, PE, PET, EPS" },
      { key: "observaciones", label: "Observaciones", type: "text", placeholder: "Fuente probable, marea..." }
    ]
  },

  cuenca_fauna: {
    id: "cuenca_fauna",
    label: "Cuenca / Fauna (Ríos y Murciélagos)",
    shortLabel: "Cuenca / Fauna",
    category: "basin_wildlife",
    badgeColor: "#ea580c",
    defaultDatum: "WGS84",
    description:
      "Registro georreferenciado en cuencas hidrográficas, cauces, desembocaduras y zonas continentales (incluye puntos de muestreo de quirópteros/fauna).",
    fields: [
      { key: "cuenca_rio", label: "Cuenca / Río", type: "text", placeholder: "Ej. Cuenca Tambo / Osmore" },
      { key: "tramo_zona", label: "Tramo / Zona", type: "select", options: ["Ribera / Cauce", "Desembocadura", "Continental / Valle", "Bosque ribereño"] },
      { key: "punto_estacion", label: "Punto / Red / Estación", type: "text", placeholder: "Ej. Estación Quirópteros-02" },
      { key: "grupo_taxon", label: "Grupo / Taxón", type: "text", placeholder: "Ej. Murciélagos / Chiroptera" },
      { key: "altitud_msnm", label: "Altitud / Nota", type: "text", placeholder: "Ej. Vegetación, refugio, clima" }
    ]
  },

  navegacion_libre: {
    id: "navegacion_libre",
    label: "Navegación / Waypoint Libre",
    shortLabel: "Waypoint Libre",
    category: "navigation",
    badgeColor: "#0052cc",
    defaultDatum: "WGS84",
    description:
      "Marcado rápido de waypoints, rutas, fondeos o puntos de control en campo sin campos obligatorios rígidos.",
    fields: [
      { key: "nombre_wp", label: "Nombre / Código WP", type: "text", placeholder: "Ej. WP-01" },
      { key: "rumbo_ref", label: "Referencia / Rumbo", type: "text", placeholder: "Ej. Rumbo 245°" },
      { key: "observaciones", label: "Observaciones", type: "text", placeholder: "Notas rápidas de campo" }
    ]
  }
});

export function getProfileById(profileId) {
  return BIONAV_PROFILES[profileId] || BIONAV_PROFILES.navegacion_libre;
}

export function listProfiles() {
  return Object.values(BIONAV_PROFILES);
}

export function buildEmptyProfilePayload(profileId) {
  const profile = getProfileById(profileId);
  const payload = {
    profileId: profile.id,
    profileLabel: profile.label,
    author: BIONAV_AUTHOR,
    values: {}
  };
  for (const field of profile.fields) {
    payload.values[field.key] = field.type === "select" && field.options?.length ? field.options[0] : "";
  }
  return payload;
}
