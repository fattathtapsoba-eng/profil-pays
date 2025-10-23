import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RTooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend,
  BarChart, Bar, AreaChart, Area, ReferenceLine,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  RadialBarChart, RadialBar,
} from "recharts";
import {
  Globe2, BookText, Layers, BarChart3, Info, MapPinned, TrendingUp,
  Factory, Leaf, Users, Database, Download, MessageSquareText, Languages,
} from "lucide-react";


/** Palette FARM */
const FARM_PALETTE = {
  primary: "#0B7A75",
  secondary: "#136F63",
  accent: "#F4A261",
  danger: "#E76F51",
  sky: "#2A9D8F",
  slate: "#334155",
  bg: "#F7FAFC",
  accents: ["#0B7A75", "#2A9D8F", "#F4A261", "#E76F51", "#3B82F6", "#8B5CF6", "#14B8A6"],
};
const COLORS = FARM_PALETTE.accents;

/** i18n */
const I18N: Record<string, Record<string, string>> = {
  fr: {
    obsTitle: "Observatoire mondial des soutiens publics à l’agriculture",
    subtitle: "Fondation FARM • Maquette « Fiche pays »",
    changeCountry: "Changer de pays",
    countries: "Selectionner un pays",
    population: "Pop totale estimée",
    ruralShare: "Part pop rurale",
    agriGDP: "Part du PIB agricole",
    agriEmp: "Part Emploi agricole",
    sau: "SAU",
    debtpubpibshare: "Dette pub %PIB",
    keyProducts: "Produits phares",
    supportTitle: "Soutien total à l’agriculture et à l'alimentation (STAA)",
    supportSub: "Niveau global et composition (moyenne des 3 dernières années disponibles)",
    globalLevel: "Soutien total moyen",
    period: "Période",
    staa: "STAA",
    staaPIB: "STAA / VPA",
    evolution: "Évolution du soutien en % de la valeur de la production agricole (VPA) ",
    dpaTitle: "Composition des DPAA",
    dpaSub: "Producteurs / Consommateurs / Services collectifs",
    compareTitle: "Comparaison régionale / mondiale",
    compareSub: "STAA / PIB agricole (barres)",
    foodTradeTitle: "Sécurité alimentaire & commerce agroalimentaire sur la période 2020-2022",
    foodSecurity: "Sécurité alimentaire",
    undernourishment: "Sous-alimentation",
    foodImportDependency: "Dépendance aux importations alimentaires",
    cerealSelfSuff: "Autosuffisance céréalière",
    overnourishment: "Prévalence de l’obésité",
    dietaryAdequacy: "Adéquation énergétique alimentaire",
    topImports: "Top 5 des importations \n agroalimentaires",
    topExports: "Top 5 des exportations agroalimentaires",
    stapleDependency: "Dépendance sur les cultures de base",
    importsLabel: "Importations",
    domesticLabel: "Production domestique",
    contextTitle: "Contexte politique & institutionnel",
    strategies: "Stratégies",
    institutions: "Institutions",
    objectives: "Objectifs",
    dynamics: "Dynamiques récentes",
    impacts: "Enjeux & impacts",
    sources: "Sources & méthodologie",
    notes:
      "Notes: moyennes triennales; STAA = Soutien total ajusté; DPAA = Dépenses publiques agricoles; SPM = Soutiens issus des interventions sur les prix. Méthodes d’harmonisation détaillées dans la documentation de l’Observatoire.",
    export: "Exporter",
    exportPNG: "PNG",
    exportPDF: "PDF",
    focusTitle: "Focus politique",
    lang: "FR",
    toggleLang: "Passer en EN",
    agriProdTitle: "Accroissement de la PTF agricole (Productivité total des facteurs)",
    agriProdSub: "Indice base (2015 = 100) ",
    ptfIndexTitle: "Indice d’accroissement de la PTF (2015 = 100)",
    ptfAg: "PTF agricole",
    ptfInputs: "Intrants (total)",
    ptfOutputs: "Production (total)",
    outputIdxTitle: "Indice d’accroissement de la Production (2015 = 100)",
    outputTot: "Production totale",
    outputCrop: "Production végétale",
    outputAnimal: "Production animale",
    outputAqua: "Production aquaculture",
    inputIdxTitle: "Indice d’accroissement des Intrants (2015 = 100)",
    inputLand: "Terres",
    inputLabor: "Travail",
    inputCapital: "Capital",
    inputMaterial: "Matériels (Engrais & Aliments)",
    resourcesTitle: "Ressources & surfaces (niveaux, milliers ha)",
    resourcesCropland: "Terres cultivées",
    resourcesIrrigation: "Irrigation équipée",
    resourcesPasture: "Pâturages",
    inputsQualTitle: "Intrants – fertilisants & aliments (indices, 2015 = 100)",
    inputsFertilisers: "Engrais (N, P2O5, K2O, N organique)",
    areaEvoTitle: "Évolution des superficies (milliers d’hectares)",
    hdiRank: "Rang IDH (PNUD)",
    inputsFeeds: "Aliments du bétail (énergie métabolisable)"
  },
  en: {
    obsTitle: "Global Observatory of Public Support to Agriculture",
    subtitle: "FARM Foundation • Country Profile Mockup",
    changeCountry: "Change country",
    countries: "Some countries",
    population: "Population",
    ruralShare: "Rural share",
    agriGDP: "Agr. GDP share",
    agriEmp: "Agr. employment",
    sau: "UAA",
    debtpubpibshare: "Public debt / GDP",
    keyProducts: "Key products",
    supportTitle: "Public support to agriculture",
    supportSub: "Overall level & composition (3-year average)",
    globalLevel: "Overall level",
    period: "Period",
    staa: "TSA",
    staaPIB: "TSA / Agr. GDP",
    evolution: "Support trends (TSA, BAS, MPS)",
    dpaTitle: "BAS composition",
    dpaSub: "Producers / Consumers / Collective services",
    compareTitle: "Regional / global comparison",
    compareSub: "TSA / Agr. GDP (bars)",
    foodTradeTitle: "Food security & agri-trade",
    foodSecurity: "Food security",
    undernourishment: "Undernourishment",
    foodImportDependency: "Food import dependency",
    cerealSelfSuff: "Cereal self-sufficiency",
    overnourishment: "Prevalence of obesity",
    dietaryAdequacy: "Dietary energy adequacy",
    topImports: "Top imported crops",
    topExports: "Top exported crops",
    stapleDependency: "Dependency on staple crops",
    importsLabel: "Imports",
    domesticLabel: "Domestic production",
    contextTitle: "Policy & institutional context",
    strategies: "Strategies",
    institutions: "Institutions",
    objectives: "Objectives",
    dynamics: "Recent dynamics",
    impacts: "Issues & impacts",
    sources: "Sources & methodology",
    notes:
      "Notes: 3-year averages; TSA = Total Support Adjusted; BAS = Budgetary Agricultural Spending; MPS = Market Price Support. Harmonization methods described in the Observatory docs.",
    export: "Export",
    exportPNG: "PNG",
    exportPDF: "PDF",
    focusTitle: "Policy focus",
    lang: "EN",
    toggleLang: "Switch to FR",
    agriProdTitle: "Agricultural productivity",
    agriProdSub: "Indices 2015 = 100 and levels",
    ptfIndexTitle: "TFP growth index (2015 = 100)",
    ptfAg: "Agr. TFP",
    ptfInputs: "Inputs (total)",
    ptfOutputs: "Output (total)",
    outputIdxTitle: "Output growth index (2015 = 100)",
    outputTot: "Total output",
    outputCrop: "Crop output",
    outputAnimal: "Animal output",
    outputAqua: "Aquaculture output",
    inputIdxTitle: "Input growth index (2015 = 100)",
    inputLand: "Land",
    inputLabor: "Labor",
    inputCapital: "Capital",
    inputMaterial: "Materials (Fertilisers & Feed)",
    resourcesTitle: "Resources & land (levels, thousand ha)",
    resourcesCropland: "Cropland",
    resourcesIrrigation: "Irrigation equipped",
    resourcesPasture: "Pasture",
    inputsQualTitle: "Inputs – fertilisers & feeds (indices, 2015 = 100)",
    inputsFertilisers: "Fertilisers (N, P2O5, K2O, organic N)",
    areaEvoTitle: "Area evolution (thousand ha)",
    hdiRank: "HDI rank (UNDP)",
    inputsFeeds: "Feeds (metab. energy)"
  },
};

/** Données d’exemple (remplace par tes données réelles) */
const COUNTRY_DATA: any = {
  meta: {
    iso3: "SEN",
    name: "Sénégal",
    region: "Afrique de l’Ouest",
    incomeLevel: "Revenu intermédiaire inférieur (BM)",
    yearSpan: "2020-2022",
  },
  basics: {
    population: 18.2,
    ruralShare: 53,
    agriGDPshare: 16.4,
    agriEmployment: 32,
    debtpubpibshare: 50,
    hdiRank: 169,
  },
  supportTotals: {
    staaUSD: 1450,
    staaPctAgGDP: 6.8,
    split: [
      { name: "DPAA – Producteurs", value: 38 },
      { name: "DPAA – Consommateurs", value: 12 },
      { name: "DPAA – Services collectifs", value: 25 },
      { name: "SPM – Soutien des prix du marché", value: 25 },
    ],
  },
  timeSeries: [
    { year: 2000, STAA: 2.1, DPAA: 1.1, SPM: 1.0 },
    { year: 2005, STAA: 2.6, DPAA: 1.3, SPM: 1.3 },
    { year: 2010, STAA: 3.1, DPAA: 1.6, SPM: 1.5 },
    { year: 2015, STAA: 4.8, DPAA: 2.7, SPM: 2.1 },
    { year: 2020, STAA: 6.2, DPAA: 3.5, SPM: 2.7 },
    { year: 2022, STAA: 6.8, DPAA: 3.9, SPM: 2.9 },
  ],
  dpaBreakdown: [
    { name: "Transferts aux producteurs", value: 48 },
    { name: "Transferts aux consommateurs", value: 15 },
    { name: "Services collectifs", value: 37 },
  ],
  regionalCompare: [{ label: "Pays", pays: 6.8, region: 4.1, monde: 3.2 }],
  foodSecurity: {
    undernourishmentPct: 50.2,
    foodImportDependencyPct: 50,
    cerealSelfSufficiencyPct: 58,
    overnourishmentPct: 60,
  },
  trade: {
    imports: [
      { item: "Riz", share: 35 },
      { item: "Blé", share: 28 },
      { item: "Huiles végétales", share: 14 },
      { item: "Lait en poudre", share: 8 },
    ],
    exports: [
      { item: "Arachide", share: 42 },
      { item: "Produits horticoles", share: 18 },
      { item: "Poissons", share: 12 },
      { item: "Coton", share: 9 },
    ],
  },
  maputoSeries: [
      { year: 2000, total: 5.8, prod: 1.2, cons: 1.1, services: 3.5 },
      { year: 2005, total: 12.8, prod: 5.2, cons: 1.1, services: 6.5 },
      { year: 2010, total: 7.8, prod: 3.2, cons: 1.1, services: 3.5 },
      { year: 2015, total: 8.9, prod: 3.7, cons: 1.2, services: 4.0 },
      { year: 2020, total: 11.3, prod: 4.5, cons: 1.6, services: 5.2 },
      { year: 2022, total: 10.4, prod: 4.0, cons: 1.5, services: 4.9 },
    ],
  agriProd: {
    // 1) PTF & totaux
    tfpSeries: [
      { year: 2010, tfp: 86, inputTot: 95, outputTot: 90 },
      { year: 2015, tfp: 100, inputTot: 100, outputTot: 100 },
      { year: 2020, tfp: 108, inputTot: 105, outputTot: 113 },
      { year: 2022, tfp: 111, inputTot: 107, outputTot: 118 },
    ],
    // 2) Décomposition de la production
    outputSeries: [
      { year: 2010, total: 90, crop: 93, animal: 97, aqua: 92 },
      { year: 2015, total: 100, crop: 100, animal: 100, aqua: 100 },
      { year: 2020, total: 113, crop: 115, animal: 110, aqua: 112 },
      { year: 2022, total: 118, crop: 120, animal: 114, aqua: 119 },
    ],
    // 3) Décomposition des intrants
    inputSeries: [
      { year: 2010, land: 98, labor: 110, capital: 80, material: 85 },
      { year: 2015, land: 100, labor: 100, capital: 100, material: 100 },
      { year: 2020, land: 102, labor: 95,  capital: 120, material: 118 },
      { year: 2022, land: 103, labor: 93,  capital: 130, material: 122 },
    ],
    // 4) Ressources (niveaux, milliers ha)
    resourcesSeries: [
      { year: 2010, cropland: 3800, irrigation: 250, pasture: 8000 },
      { year: 2015, cropland: 3950, irrigation: 300, pasture: 8050 },
      { year: 2020, cropland: 4100, irrigation: 340, pasture: 8100 },
      { year: 2022, cropland: 4150, irrigation: 360, pasture: 8120 },
    ],
    // 5) Qualité/usage des intrants (indices)
    inputQualSeries: [
      { year: 2010, fertilisers: 70, feeds: 85 },
      { year: 2015, fertilisers: 100, feeds: 100 },
      { year: 2020, fertilisers: 130, feeds: 120 },
      { year: 2022, fertilisers: 135, feeds: 125 },
    ],
  },
  staplesDependency: [
    { staple: "Riz", imports: 60, domestic: 40 },
    { staple: "Blé", imports: 90, domestic: 10 },
    { staple: "Maïs", imports: 25, domestic: 75 },
  ],
  policyContext: {
    strategies: ["PNIA II (CAADP)", "Programme d’autosuffisance en riz", "Plan d’accélération de la transformation agricole (PATA)"],
    institutions: ["Ministère de l’Agriculture", "DER/FJ", "CNCAS"],
    objectives: ["Sécurité alimentaire", "Compétitivité", "Durabilité"],
  },
  recentDynamics: [
    { year: "2000–2005", text: "Cadre CAADP/NEPAD adopté; préparation PNIA et loi d’orientation (ex.)." },
    { year: "2008", text: "GOANA – Offensive pour accroître la production vivrière (ex. Sénégal)." },
    { year: "2011–2013", text: "Réforme des subventions intrants (semences/engrais), amélioration du ciblage et de la distribution (ex.)." },
    { year: "2014", text: "Lancement PSE & PRACAS I : autosuffisance en riz, irrigation, aménagements (ex.)." },
    { year: "2016–2018", text: "Mécanisation, stockage et services de conseil renforcés (ex.)." },
    { year: "2019–2022", text: "PRACAS II; programmes de résilience climatique; assurance indicielle pilotes (ex.)." },
    { year: "2020", text: "Réponses COVID-19 : filets sociaux, facilitation des importations de céréales (ex.)." },
    { year: "2022", text: "Choc des prix des engrais : ajustements budgétaires et re-ciblage des subventions (ex.)." },
    { year: "2023", text: "Déploiement e-vouchers / subventions numériques pour intrants (ex.)." },
    { year: "2024–2025", text: "Accent sur l’irrigation efficiente et les biens publics (R&D, données) (ex.)." },
  ],
  impacts: [
    { icon: <Leaf className="w-4 h-4" />, title: "Durabilité", text: "Part croissante des dépenses ‘vertes’ (irrigation efficiente, services de vulgarisation)." },
    { icon: <Users className="w-4 h-4" />, title: "Distribution", text: "Ciblage encore perfectible vers petits producteurs et femmes rurales." },
    { icon: <TrendingUp className="w-4 h-4" />, title: "Performance", text: "Corrélation positive avec la VA agricole, hétérogène selon la composition des dépenses." },
  ],
  focus: [
    { title: "Réforme des subventions d’intrants", desc: "Passage progressif des subventions généralisées à des aides ciblées via e-vouchers; conditionnalités environnementales en pilote." },
    { title: "Investissements en biens publics", desc: "Priorisation des services collectifs: recherche, vulgarisation, irrigation efficiente, données agricoles." },
    { title: "Résilience climatique", desc: "Programmes d’assurance indicielle et gestion des risques; extension en cours." },
  ],
  sources: [
    "Calculs Fondation FARM (STAA et DPAA; harmonisation)",
    "OCDE – Base PSE/ESP/EST (dernière mise à jour)",
    "FAO – MAFAP (composantes budgétaires et SPM)",
    "Banque interaméricaine de développement (BID)",
    "Banque mondiale – Indicateurs de développement",
    "USDA, Economic Research Service (ERS) - Indicateurs de productivité agricole",
    "Base de données FAOSTAT - Indicateurs de sécurité alimentaire",
    "Données CEPII - Commerce des produits agricoles",
  ],
  quote: { text: "Orienter les soutiens vers des biens publics agricoles crée des gains de productivité durables.", author: "Fondation FARM", year: "2025" },
};

/** Utilitaires + Self-tests */
function classNames(...a: Array<string | false | null | undefined>) { return a.filter(Boolean).join(" "); }

(function runSelfTests() {
  try {
    const fr = Object.keys(I18N.fr), en = Object.keys(I18N.en);
    const missInEn = fr.filter((k) => !en.includes(k));
    const missInFr = en.filter((k) => !fr.includes(k));
    if (missInEn.length || missInFr.length) console.warn("[i18n] missing", { missInEn, missInFr });
    console.assert(Array.isArray(COUNTRY_DATA.supportTotals.split) && COUNTRY_DATA.supportTotals.split.length === 4, "split len=4");
    console.assert(Array.isArray(COUNTRY_DATA.dpaBreakdown) && COUNTRY_DATA.dpaBreakdown.length === 3, "dpa len=3");
    console.assert(Array.isArray(COUNTRY_DATA.timeSeries) && COUNTRY_DATA.timeSeries.length > 0, "timeseries>0");
    const yrs = COUNTRY_DATA.timeSeries.map((d: any) => d.year);
    const sorted = [...yrs].sort((a, b) => a - b);
    if (JSON.stringify(yrs) !== JSON.stringify(sorted)) console.warn("[test] years not sorted", yrs);
    console.assert(Array.isArray(FARM_PALETTE.accents) && FARM_PALETTE.accents.length >= 3, "COLORS>=3");
  } catch (e) {
    console.warn("[SelfTests]", e);
  }
})();

(function runMoreTests(){
  try {
    const k = COUNTRY_DATA.regionalCompare?.[0] || {};
    ["label","pays","region","monde"].forEach(x=>{ if(!(x in k)) console.warn("[test] regionalCompare missing", x); });
    const q = COUNTRY_DATA.quote || {};
    console.assert(q.text && q.author, "quote present");
  } catch(e) {
    console.warn("[SelfTests2]", e);
  }
})();

// 🧪 Tests PTF (base 2015 = 100)
(function runPTFTests(){
  try {
    const ap = (COUNTRY_DATA as any).agriProd;
    if (!ap) {
      console.warn("[ptf] agriProd missing on COUNTRY_DATA");
      return;
    }

    const yearHas = (arr:any[], k:string, y:number, v:number) =>
      Array.isArray(arr) && arr.some((r:any)=> r?.year===y && Math.abs((r?.[k] ?? NaN) - v) < 1e-6);

    const baseYear = 2015;

    // 1) PTF & totaux
    if (!yearHas(ap.tfpSeries, "tfp", baseYear, 100))      console.warn("[ptf] tfp base not 100 @2015");
    if (!yearHas(ap.tfpSeries, "inputTot", baseYear, 100))  console.warn("[ptf] inputs total base not 100 @2015");
    if (!yearHas(ap.tfpSeries, "outputTot", baseYear, 100)) console.warn("[ptf] output total base not 100 @2015");

    // 2) Output (total/crop/animal/aqua)
    ["total","crop","animal","aqua"].forEach(k=>{
      if (!yearHas(ap.outputSeries, k, baseYear, 100)) console.warn("[ptf] output base not 100 @2015 for", k);
    });

    // 3) Input (land/labor/capital/material)
    ["land","labor","capital","material"].forEach(k=>{
      if (!yearHas(ap.inputSeries, k, baseYear, 100)) console.warn("[ptf] input base not 100 @2015 for", k);
    });

    // 5) Qualité/usage intrants (fertilisers/feeds)
    ["fertilisers","feeds"].forEach(k=>{
      if (!yearHas(ap.inputQualSeries, k, baseYear, 100)) console.warn("[ptf] input quality base not 100 @2015 for", k);
    });

  } catch(e){ console.warn("[PTFTests]", e); }
})();

// 🧪 Tests Maputo (cohérence & bornes)
(function runMaputoTests() {
  try {
    const s = (data as any).maputoSeries as Array<any> | undefined;
    if (!Array.isArray(s) || s.length === 0) {
      console.warn("[maputo] maputoSeries manquant(e) ou vide – le graphe s'affichera sans données.");
      return;
    }
    let anyMismatch = false, anyOutOfRange = false;
    s.forEach((p) => {
      const sum = (p.prod || 0) + (p.cons || 0) + (p.services || 0);
      if (typeof p.total === "number" && Math.abs(sum - p.total) > 0.5) {
        anyMismatch = true;
        console.warn("[maputo] total ≠ prod+cons+services (±0.5) @", p.year, { total: p.total, sum });
      }
      ["total", "prod", "cons", "services"].forEach((k) => {
        const v = p[k];
        if (typeof v === "number" && (v < 0 || v > 100)) anyOutOfRange = true;
      });
    });
    if (anyOutOfRange) console.warn("[maputo] valeurs attendues en % ⇒ intervalle [0,100].");
  } catch (e) {
    console.warn("[maputoTests]", e);
  }
})();


/** Petits composants */
const SectionTitle = ({ icon: Icon, title, subtitle }: { icon: any; title: React.ReactNode; subtitle?: React.ReactNode }) => (
  <div className="mb-4 flex items-center gap-3">
    <div className="p-2 rounded-xl" style={{ background: "#EAF6F3", color: FARM_PALETTE.primary }}><Icon className="w-5 h-5" /></div>
    <div>
      <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
      {subtitle && <p className="text-slate-500 text-sm">{subtitle}</p>}
    </div>
  </div>
);

const StatCard = ({ icon: Icon, label, value, suffix }: any) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
    className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md">
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-xl" style={{ background: "#F1F5F9", color: FARM_PALETTE.slate }}><Icon className="w-5 h-5" /></div>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
    <p className="mt-2 text-2xl font-semibold text-slate-800">{value}<span className="text-slate-400 text-base ml-1">{suffix}</span></p>
  </motion.div>
);

const Pill = ({ children }: any) => (
  <span className="px-3 py-1 rounded-full text-xs border border-slate-200" style={{ background: "#F8FAFC", color: FARM_PALETTE.slate }}>{children}</span>
);

const MiniMap = ({ iso3 }: any) => (
  <div className="w-full h-40 rounded-2xl border border-slate-200 flex items-center justify-center"
       style={{ background: "linear-gradient(135deg, #EAF6F3 0%, #E0F2F1 100%)" }}>
    <div className="flex items-center gap-2" style={{ color: FARM_PALETTE.secondary }}>
      <MapPinned className="w-5 h-5" /> Carte – {iso3}
    </div>
  </div>
);

const ChartTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur px-3 py-2 shadow">
        <p className="text-xs text-slate-500">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-sm text-slate-700">
            <span className="inline-block w-2 h-2 rounded-sm mr-2" style={{ background: p.color }} />
            {p.name}: <span className="font-medium">{typeof p.value === "number" ? p.value.toLocaleString("fr-FR") : p.value}</span>
            {typeof p.value === "number" ? <span className="text-slate-400"> {p.unit || ""}</span> : null}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ChartLegend = ({ items }: any) => (
  <div className="flex flex-wrap gap-2 text-xs">
    {items.map((d: string, i: number) => (
      <span key={i} className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white">
        <span className="w-2 h-2 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
        <span className="text-slate-700">{d}</span>
      </span>
    ))}
  </div>
);

// Décale les graduations radiales (ordonnées) vers l'extérieur
const OuterTick = ({ x, y, cx, cy, payload }: any) => {
  if (x == null || y == null || cx == null || cy == null) return null;
  const d = 14;                     // ↑ augmente si tu veux encore plus d’espace
  const dx = x - cx, dy = y - cy;
  const L = Math.hypot(dx, dy) || 1;
  return (
    <text x={x + (dx / L) * d} y={y + (dy / L) * d} fill="#94a3b8" fontSize={11} textAnchor="middle">
      {payload?.value ?? ""}
    </text>
  );
};

// ⚙️ Mini helpers
function pctChangeFromBase(series: any[], key: string, baseYear = 2015) {
  if (!Array.isArray(series) || !series.length) return null;
  const base = series.find(d => d.year === baseYear)?.[key];
  const last = series[series.length - 1]?.[key];
  if (typeof base !== "number" || typeof last !== "number" || base === 0) return null;
  return ((last / base) - 1) * 100;
}
function uid(s: string) { return s.replace(/\s+/g, "-").toLowerCase(); }

// --- Helpers pour labels multi-lignes sur le radar
function wrapLabel(text: string, maxChars = 16): string[] {
  const words = String(text).split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur ? cur + " " : "") + w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

const MultiLineAngleTick = (props: any) => {
  const { x, y, textAnchor, payload } = props;
  const lines = wrapLabel(payload?.value ?? "", 16); // ← ajuste 16 si besoin
  return (
    <text x={x} y={y} textAnchor={textAnchor} fill="#64748b" fontSize={12}>
      {lines.map((ln: string, i: number) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 12}>{ln}</tspan>
      ))}
    </text>
  );
};

// ——— Helpers métriques
function getLast<T extends Record<string, any>>(arr: T[]|undefined|null) {
  return Array.isArray(arr) && arr.length ? arr[arr.length - 1] : undefined;
}
function valueAtYear(series:any[], key:string, year:number){
  return series?.find((d:any)=>d.year===year)?.[key];
}
function pctFromBase(series:any[], key:string, baseYear=2015){
  const base = valueAtYear(series, key, baseYear);
  const last = getLast(series)?.[key];
  if(typeof base!=="number"||typeof last!=="number"||!base) return null;
  return (last/base - 1) * 100;
}
function clamp(n:number,min=0,max=100){ return Math.max(min, Math.min(max, n)); }

function mergeInputsForDisplay(inputSeries: any[] = [], inputQualSeries: any[] = []) {
  return inputSeries.map((r: any) => {
    const q = inputQualSeries.find((x: any) => x.year === r.year) || {};
    return {
      year: r.year,
      land: r.land,
      labor: r.labor,
      capital: r.capital,
      fertilisers: q.fertilisers,
      feeds: q.feeds,
    };
  });
}

// ——— Jauge annulaire PTF
function GaugeRing({
  title, series, dataKey="tfp", base=100, color="#0B7A75",
}: { title:string; series:any[]; dataKey?:string; base?:number; color?:string }) {
  const last = getLast(series)?.[dataKey];
  const delta = pctFromBase(series, dataKey, 2015);
  const chartData = [
    { name: "Fond", value: base, fill: "#E2E8F0" },
    { name: "PTF",  value: typeof last==="number" ? last : 0, fill: color },
  ];
  const year = getLast(series)?.year ?? "—";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold text-slate-800">{title}</h3>
        {typeof delta==="number" && (
          <span className={`text-xs px-2 py-0.5 rounded-full ${delta>=0?"bg-emerald-50 text-emerald-700":"bg-rose-50 text-rose-700"}`}>
            {delta>=0?"▲":"▼"} {Math.round(delta)}%
          </span>
        )}
      </div>
      <div className="h-52 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="65%" outerRadius="100%" startAngle={90} endAngle={-270}
            data={chartData}
          >
            <RadialBar dataKey="value" background clockWise cornerRadius={12} />
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
              <tspan className="fill-slate-800" style={{ fontSize: 24, fontWeight: 700 }}>
                {typeof last==="number" ? Math.round(last) : "—"}
              </tspan>
              <tspan dx="4" className="fill-slate-400" style={{ fontSize: 12 }}> (2015=100)</tspan>
            </text>
            <text x="50%" y="66%" textAnchor="middle" className="fill-slate-500" style={{ fontSize: 12 }}>
              {year}
            </text>
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ——— Légende toggle (catégories radar)
function ToggleLegend2({
  items, active, onToggle,
}:{ items:{key:string; label:string; color:string}[]; active:Record<string,boolean>; onToggle:(k:string)=>void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(it=>(
        <button
          key={it.key}
          onClick={()=>onToggle(it.key)}
          className={`px-2.5 py-1 rounded-full border text-xs inline-flex items-center gap-2 ${
            active[it.key] ? "bg-white text-slate-700 border-slate-200" : "bg-slate-50 text-slate-400 border-slate-200 line-through"
          }`}
          title={it.label}
        >
          <span className="w-2 h-2 rounded-sm" style={{ background: it.color }} />
          {it.label}
        </button>
      ))}
    </div>
  );
}

// ——— Radar comparant 2015=100 vs dernière année (filtrable par axe)
function RadarCompare({
  title, categories, latestSource, palette=COLORS, baseline=100,
}:{
  title:string;
  categories:{key:string; label:string}[];
  latestSource:any;
  palette?:string[];
  baseline?:number;
}) {
  const [active, setActive] = React.useState<Record<string,boolean>>(
    Object.fromEntries(categories.map(c=>[c.key,true]))
  );
  const filtered = categories.filter(c=>active[c.key]);
  const dataRadar = filtered.map((c)=>({
    axis: c.label,
    base: baseline,
    latest: Number(latestSource?.[c.key]) || 0,
  }));
  const items = categories.map((c,i)=>({ key:c.key, label:c.label, color: palette[i % palette.length] }));
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">{title}</h3>
        <ToggleLegend2 items={items} active={active} onToggle={(k)=>setActive(s=>({ ...s, [k]: !s[k] }))}/>
      </div>
      <div className="h-64 mt-3">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={dataRadar} outerRadius="80%">
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: "#64748b", fontSize: 11 }} />
            <PolarRadiusAxis tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <Radar name="2015=100" dataKey="base" stroke="#cbd5e1" fill="#cbd5e1" fillOpacity={0.25} />
            <Radar name="Dernier" dataKey="latest" stroke={palette[0]} fill={palette[0]} fillOpacity={0.35} />
            <RTooltip content={<ChartTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ——— Cartes delta intrants (▲▼ + barre)
function DeltaCard({ label, series, keyName, color }:{
  label:string; series:any[]; keyName:string; color:string;
}) {
  const d = pctFromBase(series, keyName, 2015);
  const w = typeof d==="number" ? clamp(Math.abs(d),0,100) : 0;
  const up = (d ?? 0) >= 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-slate-600">{label}</p>
        <span className={`text-xs ${up?"text-emerald-700":"text-rose-700"}`}>{up?"▲":"▼"} {d!==null?Math.round(Math.abs(d)):"—"}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100 mt-2 overflow-hidden">
        <div className="h-full" style={{ width: `${w}%`, background: color }} />
      </div>
    </div>
  );
}

// ——— Utils évolution & marqueurs
function toNumYear(y: any): number | null {
  const m = String(y).match(/\d{4}/);
  return m ? Number(m[0]) : null;
}
function extractPolicyYears(dyn: any[], domain?: [number, number]) {
  const ys = (dyn || [])
    .map((d: any) => toNumYear(d.year))
    .filter((n: number | null): n is number => Number.isFinite(n));
  if (!domain) return Array.from(new Set(ys));
  const [min, max] = domain;
  return Array.from(new Set(ys.filter((y) => y >= min && y <= max)));
}

type SeriesDef = { key: string; label: string; color: string };

// ——— Légende cliquable (toggle) — VERSION UNIQUE
function SeriesToggle({
  items, active, onToggle,
}: { items: SeriesDef[]; active: Record<string, boolean>; onToggle: (k: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onToggle(it.key)}
          className={`px-2.5 py-1 rounded-full border text-xs inline-flex items-center gap-2 ${
            active[it.key] ? "bg-white text-slate-700 border-slate-200" : "bg-slate-50 text-slate-400 border-slate-200 line-through"
          }`}
          title={it.label}
        >
          <span className="w-2 h-2 rounded-sm" style={{ background: it.color }} />
          {it.label}
        </button>
      ))}
    </div>
  );
}

// ——— Bloc courbes générique (sans Brush)
function LineBlock({
  title, data, series, unit, baseline = 100, policyYears = [],
}: {
  title: string;
  data: any[];
  series: SeriesDef[];
  unit?: string;
  baseline?: number | null;
  policyYears?: number[];
}) {
  const [active, setActive] = React.useState<Record<string, boolean>>(
    Object.fromEntries(series.map((s) => [s.key, true]))
  );

  const years = (data || []).map((d: any) => d.year);
  const minY = years.length ? Math.min(...years) : undefined;
  const maxY = years.length ? Math.max(...years) : undefined;
  const markers = (minY != null && maxY != null) ? policyYears.filter((y) => y >= minY && y <= maxY) : policyYears;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-slate-800">{title}</h3>
        <SeriesToggle
          items={series}
          active={active}
          onToggle={(k) => setActive((s) => ({ ...s, [k]: !s[k] }))}
        />
      </div>

      <div className="h-72 mt-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 8, right: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} unit={unit} />
            <RTooltip content={<ChartTooltip />} />
            {baseline != null && (
              <ReferenceLine y={baseline} stroke="#CBD5E1" strokeDasharray="4 4" />
            )}
            {markers.map((y) => (
              <ReferenceLine key={y} x={y} stroke="#E2E8F0" strokeDasharray="2 4" />
            ))}
            {series.map((s) =>
              active[s.key] ? (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={2}
                  dot={false}
                />
              ) : null
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}


// 💡 Sparkline + KPI
const SparklineCard = ({
  title, series, dataKey, color = "#0B7A75", baseline = 100, suffix = ""
}: { title: string; series: any[]; dataKey: string; color?: string; baseline?: number; suffix?: string; }) => {
  const change = pctChangeFromBase(series, dataKey, 2015);
  const lastVal = series?.[series.length - 1]?.[dataKey];
  const gid = `grad-${uid(title)}-${dataKey}`;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        {typeof change === "number" && (
          <span className={classNames(
            "text-xs px-2 py-0.5 rounded-full",
            change >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          )}>
            {change >= 0 ? "▲" : "▼"} {Math.round(change)}%
          </span>
        )}
      </div>
      <p className="mt-1 text-2xl font-semibold text-slate-800">
        {typeof lastVal === "number" ? Math.round(lastVal) : "—"}<span className="ml-1 text-slate-400 text-sm">{suffix}</span>
      </p>
      <div className="h-16 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ left: 0, right: 0, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis dataKey="year" hide />
            <YAxis hide />
            <ReferenceLine y={baseline} stroke="#CBD5E1" strokeDasharray="4 4" />
            <Area dataKey={dataKey} type="monotone" fill={`url(#${gid})`} stroke={color} strokeWidth={2} />
            <RTooltip content={<ChartTooltip />} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 🎛️ Légende cliquable (toggle séries)
const ToggleLegend = ({
  items, active, onToggle
}: { items: { key: string; label: string; color: string }[]; active: Record<string, boolean>; onToggle: (k: string) => void; }) => (
  <div className="flex flex-wrap gap-2">
    {items.map(it => (
      <button
        key={it.key}
        onClick={() => onToggle(it.key)}
        className={classNames(
          "px-2.5 py-1 rounded-full border text-xs inline-flex items-center gap-2",
          active[it.key] ? "bg-white border-slate-200 text-slate-700" : "bg-slate-50 border-slate-200 text-slate-400 line-through"
        )}
        title={it.label}
      >
        <span className="w-2 h-2 rounded-sm" style={{ background: it.color }} />
        {it.label}
      </button>
    ))}
  </div>
);


/** Export PNG/PDF */
async function exportPNG(el: HTMLElement | null, filename = "fiche-pays.png") {
  if (!el) return;
  const html2canvas = (await import("html2canvas")).default;
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#ffffff" });
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = filename;
  a.click();
}
async function exportPDF(el: HTMLElement | null, filename = "fiche-pays.pdf") {
  if (!el) return;
  const html2canvas = (await import("html2canvas")).default;
  const { jsPDF } = await import("jspdf");
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#ffffff" });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
  const imgWidth = canvas.width * ratio;
  const imgHeight = canvas.height * ratio;
  pdf.addImage(imgData, "PNG", (pageWidth - imgWidth) / 2, 20, imgWidth, imgHeight);
  pdf.save(filename);
}
function ExportButtons({ rootRef, t }: any) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 bg-white shadow-sm hover:bg-slate-50 inline-flex items-center gap-2"
              onClick={() => setOpen((v) => !v)}>
        <Download className="w-4 h-4" /> {t.export}
      </button>
      {open && (
        <div className="absolute right-0 mt-1 z-20">
          <div className="rounded-xl border border-slate-200 bg-white shadow-md p-1 text-sm">
            <button className="block w-full text-left px-3 py-1.5 rounded-lg hover:bg-slate-50"
                    onClick={() => exportPNG(rootRef.current)}>{t.exportPNG}</button>
            <button className="block w-full text-left px-3 py-1.5 rounded-lg hover:bg-slate-50"
                    onClick={() => exportPDF(rootRef.current)}>{t.exportPDF}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/** App */
export default function App() {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const t = useMemo(() => I18N[lang], [lang]);
  const [countryKey, setCountryKey] = useState<string>("SEN");
  const [dpaYear, setDpaYear] = useState<number | null>(null);
  const COUNTRY_PRESETS: Record<string, any> = {
    SEN: COUNTRY_DATA,
    CIV: makePreset({
      meta: { iso3: "CIV", name: "Côte d’Ivoire", region: "Afrique de l’Ouest", incomeLevel: "Revenu intermédiaire inférieur (BM)" },
      basics: { population: 28.2, agriGDPshare: 19.3, keyProducts: ["Cacao", "Noix de cajou", "Riz", "Hévéa"] },
      trade: { exports: [{ item: "Cacao", share: 55 }, { item: "Cajou", share: 18 }, { item: "Hévéa", share: 9 }, { item: "Bananes", share: 6 }] },
    }),
    MAR: makePreset({
      meta: { iso3: "MAR", name: "Maroc", region: "Afrique du Nord", incomeLevel: "Revenu intermédiaire supérieur (BM)" },
      basics: { population: 37.3, agriGDPshare: 12.5, keyProducts: ["Céréales", "Fruits & légumes", "Olive", "Élevage"] },
      trade: { exports: [{ item: "Fruits & légumes", share: 38 }, { item: "Olive/huile", share: 12 }, { item: "Poissons", share: 10 }, { item: "Agrumes", share: 8 }] },
    }),
    ETH: makePreset({
      meta: { iso3: "ETH", name: "Éthiopie", region: "Afrique de l’Est", incomeLevel: "Faible revenu (BM)" },
      basics: { population: 120, agriGDPshare: 32, keyProducts: ["Café", "Céréales", "Sésame", "Bétail"] },
      trade: { exports: [{ item: "Café", share: 31 }, { item: "Sésame", share: 13 }, { item: "Légumineuses", share: 9 }, { item: "Fleurs", share: 7 }] },
    }),
    NGA: makePreset({
      meta: { iso3: "NGA", name: "Nigéria", region: "Afrique de l’Ouest", incomeLevel: "Revenu intermédiaire inférieur (BM)" },
      basics: { population: 213, agriGDPshare: 24, keyProducts: ["Manioc", "Maïs", "Riz", "Palmier à huile"] },
      trade: { exports: [{ item: "Cajou", share: 16 }, { item: "Cacao", share: 12 }, { item: "Sésame", share: 10 }, { item: "Gingembre", share: 6 }] },
    }),
    KEN: makePreset({
      meta: { iso3: "KEN", name: "Kenya", region: "Afrique de l’Est", incomeLevel: "Revenu intermédiaire inférieur (BM)" },
      basics: { population: 54.7, agriGDPshare: 23.4, keyProducts: ["Thé", "Horticulture", "Maïs", "Lait"] },
      trade: { exports: [{ item: "Thé", share: 26 }, { item: "Fleurs coupées", share: 24 }, { item: "Café", share: 8 }, { item: "Fruits", share: 7 }] },
    }),
  };
  const data = useMemo(() => COUNTRY_PRESETS[countryKey] || COUNTRY_DATA, [countryKey]);
  const captureRef = useRef<HTMLDivElement | null>(null);
  const COUNTRY_LIST = [
    { key: "SEN", label: "Sénégal" }, { key: "CIV", label: "Côte d’Ivoire" }, { key: "MAR", label: "Maroc" },
    { key: "ETH", label: "Éthiopie" }, { key: "NGA", label: "Nigéria" }, { key: "KEN", label: "Kenya" },
  ];

  return (
    <div className="min-h-screen w-full lg:pl-72" style={{ background: FARM_PALETTE.bg }}>
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur border-b border-slate-200" style={{ background: "rgba(255,255,255,0.85)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl text-white shadow-sm" style={{ background: FARM_PALETTE.primary }}><Globe2 className="w-5 h-5" /></div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-slate-800">{t.obsTitle}</h1>
              <p className="text-xs text-slate-500">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 bg-white shadow-sm hover:bg-slate-50 inline-flex items-center gap-2"
                    onClick={() => setLang((prev) => (prev === "fr" ? "en" : "fr"))} title={t.toggleLang}>
              <Languages className="w-4 h-4" /> {t.lang}
            </button>
            <ExportButtons rootRef={captureRef} t={t} />
          </div>
        </div>
      </header>

      {/* Sidebar pays */}
      <aside className="hidden lg:block fixed left-6 top-28 z-20 w-60">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">{t.countries}</p>
          <div className="mt-2 space-y-2">
            {COUNTRY_LIST.map((c) => (
              <button key={c.key} onClick={() => setCountryKey(c.key)}
                className={classNames(
                  "w-full flex items-center justify-between px-3 py-2 rounded-xl border text-sm",
                  countryKey === c.key ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                       : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                )}>
                <span>{c.label}</span><span className="text-xs opacity-70">{c.key}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Contenu capturable */}
      <div ref={captureRef}>
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-800">{data.meta.name}</h2>
                  <p className="text-slate-500 text-sm">{data.meta.region} • {data.meta.incomeLevel} • {t.period} {data.meta.yearSpan}</p>
                </div>
                <Pill>{data.meta.iso3}</Pill>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <StatCard icon={Users} label={t.population} value={data.basics.population} suffix=" M" />
                <StatCard icon={Users} label={t.ruralShare} value={data.basics.ruralShare} suffix=" %" />
                <StatCard icon={Factory} label={t.agriGDP} value={data.basics.agriGDPshare} suffix=" %" />
                <StatCard icon={Users} label={t.agriEmp} value={data.basics.agriEmployment} suffix=" %" />
                <StatCard icon={Layers} label={t.debtpubpibshare} value={data.basics.debtpubpibshare} suffix=" %" />
                <StatCard icon={Info} label={t.hdiRank} value={Number.isFinite(Number(data?.meta?.hdiRank)) ? `#${data.meta.hdiRank}` : "169ᵉ/193"} suffix=""/>
              </div>
            </motion.div>
            <MiniMap iso3={data.meta.iso3} />
          </div>
        </section>

        {/* Soutien public */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          {/* Bandeau discret pour faire ressortir le header */}
          <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50/50 p-4 ring-1 ring-emerald-100 mb-6">
            <SectionTitle
              icon={BarChart3}
              title={t.supportTitle}
              subtitle={t.supportSub}
              id="soutien-public"
              // actions={<Button size="sm">Exporter</Button>} // optionnel
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Carte 1 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">{t.globalLevel}</h3>
                <Pill>{t.period} {data.meta.yearSpan}</Pill>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <StatCard icon={Database} label={t.staa} value={data.supportTotals.staaUSD} suffix=" M USD" />
                <StatCard icon={TrendingUp} label={t.staaPIB} value={data.supportTotals.staaPctAgGDP} suffix=" %" />
              </div>

              <div className="mt-4">
                <ChartLegend items={data.supportTotals.split.map((d: any) => d.name)} />
                <div className="h-56 mt-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.supportTotals.split}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={2}
                      >
                        {data.supportTotals.split.map((_: any, i: number) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <RTooltip content={<ChartTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Note en 2 lignes */}
                <p className="mt-2 text-[11px] text-slate-500 leading-snug">
                  <span className="block">
                    Note : DPAA = Dépenses publiques à l'agriculture et à l'alimentation ; SPM = Soutien des prix du marché.
                  </span>
                  <span className="block">
                    Source : FARM d'après données OCDE, MAFAP et BID.
                  </span>
                </p>
              </div>
            </div>

            {/* Carte 2 (lg: 2 colonnes) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">{t.evolution}</h3>
                <Pill>{data.meta.yearSpan}</Pill>
              </div>

              <div className="h-64 mt-9">
                <ResponsiveContainer width="100%" height="150%">
                  <LineChart data={data.timeSeries} margin={{ left: 8, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                    <YAxis unit=" %" stroke="#64748b" fontSize={12} />
                    <Legend />
                    <RTooltip content={<ChartTooltip />} />
                    <Line type="monotone" dataKey="STAA" stroke={COLORS[0]} strokeWidth={2} dot={false} unit=" %" />
                    <Line type="monotone" dataKey="DPAA" stroke={COLORS[1]} strokeWidth={2} dot={false} unit=" %" />
                    <Line type="monotone" dataKey="SPM" stroke={COLORS[2]} strokeWidth={2} dot={false} unit=" %" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Note en 2 lignes (sans énorme marge) */}
              <p className="mt-44 text-[11px] text-slate-500 leading-snug">
                <span className="block">
                  Note : DPAA = Dépenses publiques à l'agriculture et à l'alimentation ; SPM = Soutien des prix du marché.
                </span>
                <span className="block">
                  Source : FARM d'après données OCDE, MAFAP et BID.
                </span>
              </p>
            </div>
          </div>
        </section>

       {/* DPAA & Cible de Maputo */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* — Carte gauche : composition des DPAA */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionTitle icon={Layers} title={t.dpaTitle} subtitle={t.dpaSub} />

              {(() => {
                // On récupère les années depuis les séries Maputo (si dispo)
                const series = Array.isArray((data as any).agriProd?.maputoSeries)
                  ? (data as any).agriProd.maputoSeries
                  : Array.isArray((data as any).maputoSeries)
                    ? (data as any).maputoSeries
                    : [];

                const years: number[] = Array.from(
                  new Set(series.map((d:any)=>Number(d.year)).filter((n:number)=>Number.isFinite(n)))
                ).sort((a,b)=>a-b);

                const defaultYear = years[years.length - 1]; // dernière année dispo
                const y = (dpaYear ?? defaultYear) ?? null;

                // 1) Si l’appli possède un tableau "dpaBreakdownByYear", on le priorise
                let breakdown: Array<{name:string; value:number}> | undefined;
                const byYear = (data as any).dpaBreakdownByYear;
                if (y != null && byYear && (Array.isArray(byYear[y]) || Array.isArray(byYear[String(y)]))) {
                  breakdown = (byYear[y] || byYear[String(y)]).map((d:any)=>({
                    name: d.name,
                    value: Number(d.value)
                  }));
                }

                // 2) Sinon on calcule depuis maputoSeries ⇒ parts relatives au total DPAA de l’année
                if (!breakdown && y != null) {
                  const rec = series.find((d:any)=>Number(d.year)===y);
                  if (rec && typeof rec.total === "number" && rec.total > 0) {
                    const total = Number(rec.total);
                    const prod = Number(rec.prod || 0);
                    const cons = Number(rec.cons || 0);
                    const services = Number(rec.services || 0);
                    breakdown = [
                      { name: "Transferts aux producteurs",   value: (prod / total) * 100 },
                      { name: "Transferts aux consommateurs", value: (cons / total) * 100 },
                      { name: "Services collectifs",          value: (services / total) * 100 },
                    ];
                  }
                }

                // 3) Fallback si rien: composition statique initiale
                if (!breakdown) {
                  breakdown = (data as any).dpaBreakdown?.map((d:any)=>({
                    name: d.name,
                    value: Number(d.value)
                  })) || [];
                }

                return (
                  <>
                    {/* Filtre année */}
                    {years.length > 0 && (
                      <div className="mb-2 flex items-center justify-end gap-2">
                        <label className="text-xs text-slate-500">Année</label>
                        <select
                          className="text-xs px-2 py-1 border border-slate-200 rounded-lg bg-white"
                          value={y ?? ""}
                          onChange={(e)=> setDpaYear(Number(e.target.value))}
                        >
                          {years.map((yr)=>(
                            <option key={yr} value={yr}>{yr}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Camembert */}
                    <div className="h-60">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={breakdown}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={55}
                            outerRadius={90}
                            paddingAngle={2}
                          >
                            {breakdown.map((_: any, i: number) => (
                              <Cell key={i} fill={COLORS[i % COLORS.length]} />
                            ))}
                          </Pie>
                          <RTooltip content={<ChartTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-3">
                      <ChartLegend items={breakdown.map((d:any)=>d.name)} />
                    </div>

                    {/* Note d’origine des parts quand on dérive depuis Maputo */}
                    {(!byYear && years.length>0) && (
                      <p className="mt-2 text-[11px] text-slate-500">
                        Sources : FARM d'après données OCDE, MAFAP et BID.
                      </p>
                    )}
                  </>
                );
              })()}
            </div>


            {/* — Carte droite : objectif de Maputo (10 %) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionTitle
                icon={TrendingUp}
                title="Cible de Maputo (10 %)"
                subtitle="DPAA en % des dépenses publiques totales — composition & total"
              />

              {(() => {
                // maputoSeries attendu: [{ year, total, prod, cons, services }] — % du budget total
                const maputo = Array.isArray((data as any).agriProd?.maputoSeries)
                  ? (data as any).agriProd.maputoSeries
                  : Array.isArray((data as any).maputoSeries)
                  ? (data as any).maputoSeries
                  : [];

                const hasData = maputo.length > 0;
                const maxY = hasData
                  ? Math.max(10, ...maputo.map((d: any) => Number(d.total) || 0)) + 2
                  : 20;

                return (
                  <>
                    {/* Graphe (même hauteur que la carte gauche) */}
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="110%">
                        <AreaChart data={maputo} margin={{ top: 6, right: 8, bottom: 0, left: 8 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                          <YAxis unit=" %" domain={[0, maxY]} stroke="#64748b" fontSize={12} />
                          {/* Pas de <Legend /> interne : légende en bas */}
                          <RTooltip content={<ChartTooltip />} />

                          {/* Seuil Maputo 10 % */}
                          <ReferenceLine
                            y={10}
                            stroke="#F59E0B"
                            strokeDasharray="6 6"
                            label={{
                              value: "Cible Maputo 10 %",
                              position: "insideTopRight",
                              fill: "#334155",
                              fontSize: 11,
                            }}
                          />

                          {/* Empilement DPAA désagrégé */}
                          <Area
                            type="monotone"
                            dataKey="prod"
                            name="Transferts aux Producteurs"
                            stackId="dpaa"
                            stroke={COLORS[0]}
                            fill={COLORS[0]}
                            fillOpacity={0.5}
                          />
                          <Area
                            type="monotone"
                            dataKey="cons"
                            name="Transferts aux Consommateurs"
                            stackId="dpaa"
                            stroke={COLORS[1]}
                            fill={COLORS[1]}
                            fillOpacity={0.25}
                          />
                          <Area
                            type="monotone"
                            dataKey="services"
                            name="Services collectifs"
                            stackId="dpaa"
                            stroke={COLORS[2]}
                            fill={COLORS[2]}
                            fillOpacity={0.25}
                          />

                          {/* Ligne du total DPAA / budget — rouge */}
                          <Line
                            type="monotone"
                            dataKey="total"
                            name="Total DPAA / budget"
                            stroke="#f03506ff"
                            strokeWidth={2.5}
                            dot={false}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Légende en bas — SANS la pastille “Total” */}
                    <div className="mt-8">
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white">
                          <span className="w-2 h-2 rounded-sm" style={{ background: COLORS[0] }} />
                          <span className="text-slate-700">Transferts aux Producteurs</span>
                        </span>
                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white">
                          <span className="w-2 h-2 rounded-sm" style={{ background: COLORS[1] }} />
                          <span className="text-slate-700">Transferts aux Consommateurs</span>
                        </span>
                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white">
                          <span className="w-2 h-2 rounded-sm" style={{ background: COLORS[2] }} />
                          <span className="text-slate-700">Services collectifs</span>
                        </span>
                      </div>

                      {/* Note compacte sous la légende */}
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        Source : FARM d'après données OCDE, MAFAP et BID.
                      </p>
                    </div>

                    {!hasData && (
                      <p className="mt-2 text-xs text-slate-500">
                        Ajoutez <code>agriProd.maputoSeries</code> ou <code>data.maputoSeries</code> sous la forme{" "}
                        [{'{'} year, total, prod, cons, services {'}'}].
                      </p>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </section>

        {/* 🌾 Section – Productivité agricole — Évolution (MAJ) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <SectionTitle icon={TrendingUp} title={t.agriProdTitle} subtitle={t.agriProdSub} />

          {(() => {
            const tfp = data.agriProd?.tfpSeries ?? [];
            const out = data.agriProd?.outputSeries ?? [];
            const inp = data.agriProd?.inputSeries ?? [];
            const qual = data.agriProd?.inputQualSeries ?? [];
            const res = data.agriProd?.resourcesSeries ?? [];

            const inputMerged = mergeInputsForDisplay(inp, qual);

            const yearsAll = [...tfp, ...out, ...inp].map((d: any) => d.year);
            const domain = yearsAll.length ? [Math.min(...yearsAll), Math.max(...yearsAll)] as [number, number] : undefined;
            const pYears = extractPolicyYears(data.recentDynamics, domain);

            return (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* 1) PTF vs Inputs/Outputs */}
                <LineBlock
                  title={t.ptfIndexTitle}
                  data={tfp}
                  baseline={100}
                  policyYears={pYears}
                  series={[
                    { key: "tfp",      label: t.ptfAg,      color: COLORS[0] },
                    { key: "inputTot", label: t.ptfInputs,  color: COLORS[1] },
                    { key: "outputTot",label: t.ptfOutputs, color: COLORS[2] },
                  ]}
                />

                {/* 2) Output (total, crop, animal, aqua) */}
                <LineBlock
                  title={t.outputIdxTitle}
                  data={out}
                  baseline={100}
                  policyYears={pYears}
                  series={[
                    { key: "total",  label: t.outputTot,   color: COLORS[0] },
                    { key: "crop",   label: t.outputCrop,  color: COLORS[3] },
                    { key: "animal", label: t.outputAnimal,color: COLORS[4] },
                    { key: "aqua",   label: t.outputAqua,  color: COLORS[5] },
                  ]}
                />

                {/* 3) Inputs (land, labor, capital, fertilisers, feeds) */}
                <LineBlock
                  title={t.inputIdxTitle}
                  data={inputMerged}
                  baseline={100}
                  policyYears={pYears}
                  series={[
                    { key: "land",        label: t.inputLand,        color: COLORS[6] },
                    { key: "labor",       label: t.inputLabor,       color: COLORS[2] },
                    { key: "capital",     label: t.inputCapital,     color: COLORS[1] },
                    { key: "fertilisers", label: t.inputsFertilisers, color: COLORS[5] },
                    { key: "feeds",       label: t.inputsFeeds,       color: COLORS[3] },
                  ]}
                />

                {/* 4) Superficies (kha) */}
                <LineBlock
                  title={t.areaEvoTitle}
                  data={res}
                  baseline={null}            // 👈 pas de ligne 2015 ici (niveaux, pas indices)
                  policyYears={pYears}
                  series={[
                    { key: "cropland",  label: t.resourcesCropland,   color: COLORS[0] },
                    { key: "irrigation",label: t.resourcesIrrigation, color: COLORS[3] },
                    { key: "pasture",   label: t.resourcesPasture,    color: COLORS[4] },
                  ]}
                  unit=" "
                />
              </div>
            );
          })()}
        </section>

        {/* Sécurité alimentaire & Commerce — RADAR + 2 cartes empilées */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <SectionTitle icon={BarChart3} title={t.foodTradeTitle} />

          {(() => {
            // === Helpers locaux (uniques) pour bouger les labels du radar ===
            const wrapLabelFS2 = (text: string, maxChars = 16): string[] => {
              const words = String(text).split(/\s+/);
              const lines: string[] = [];
              let cur = "";
              for (const w of words) {
                if ((cur + " " + w).trim().length > maxChars && cur) {
                  lines.push(cur);
                  cur = w;
                } else {
                  cur = (cur ? cur + " " : "") + w;
                }
              }
              if (cur) lines.push(cur);
              return lines;
            };

            // Labels ANGULAIRES (axes autour) : multi-lignes + petit offset vers l’extérieur
            const MultiLineAngleTickFS2 = (props: any) => {
              const { x, y, textAnchor, payload } = props;
              const angleRad = ((payload?.coordinate ?? 0) * Math.PI) / 180;
              const OFFSET = 6; // ↑ augmente si tu veux plus d’espace
              const tx = x + Math.cos(angleRad) * OFFSET;
              const ty = y + Math.sin(angleRad) * OFFSET;

              const lines = wrapLabelFS2(payload?.value ?? "", 18);
              return (
                <text x={tx} y={ty} textAnchor={textAnchor} fill="#64748b" fontSize={12}>
                  {lines.map((ln: string, i: number) => (
                    <tspan key={i} x={tx} dy={i === 0 ? 0 : 12}>{ln}</tspan>
                  ))}
                </text>
              );
            };

            // Labels RADIAUX (graduations) : poussés le long du rayon, en dehors du polygone
            const OuterRadiusTickFS2 = (props: any) => {
              const { x, y, cx, cy, payload } = props || {};
              if ([x,y,cx,cy].some(v => typeof v !== "number" || Number.isNaN(v))) return null;
              const PUSH = 0; // ↑ augmente si tu veux plus d’écart
              const vx = x - cx, vy = y - cy;
              const len = Math.hypot(vx, vy) || 1;
              const nx = vx / len, ny = vy / len;
              const tx = x + nx * PUSH;
              const ty = y + ny * PUSH;

              // ancre dynamique : droite -> start, gauche -> end, sinon middle
              let anchor: "start" | "end" | "middle" = "start";
              if (Math.abs(nx) < 0.25) anchor = "middle";
              else anchor = nx < 0 ? "end" : "start";

              return (
                <text x={tx} y={ty} fill="#94a3b8" fontSize={11} textAnchor={anchor}>
                  {payload?.value}
                </text>
              );
            };

            // Données radar (inchangées)
            const fs: any = data.foodSecurity || {};
            const clamp = (n: number, min = 0, max = 100) => Math.max(min, Math.min(max, n));
            const scorePou = clamp(100 - (Number(fs.undernourishmentPct) || 0));
            const scoreDepImp = clamp(100 - (Number(fs.foodImportDependencyPct) || 0));
            const scoreAdeq = clamp(((Number(fs.overnourishmentPct) || 0) / 120) * 100); // laissé tel quel
            const scoreSelf = clamp(Number(fs.cerealSelfSufficiencyPct) || 0);

            const radarData = [
              { axis: "Sous-alimentation (PoU)", score: scorePou },
              { axis: "Vulnérabilité aux imports. alimentaires", score: scoreDepImp },
              { axis: "Prévalence de l’obésité", score: scoreAdeq },
              { axis: "Autosuffisance céréalière", score: scoreSelf },
            ];

            // --- Helpers locaux UNIQUES (labels radar multi-lignes + décalages)
            const wrapFS3 = (text: string, maxChars = 16): string[] => {
              const words = String(text).split(/\s+/);
              const lines: string[] = [];
              let cur = "";
              for (const w of words) {
                if ((cur + " " + w).trim().length > maxChars && cur) {
                  lines.push(cur);
                  cur = w;
                } else {
                  cur = (cur ? cur + " " : "") + w;
                }
              }
              if (cur) lines.push(cur);
              return lines;
            };

            // 🎯 Tick ANGULAIRE personnalisé (autour du radar)
            const CustomAngleTickFS3 = ({ payload, x, y, textAnchor }: any) => {
              const offsets: Record<string, { dx: number; dy: number }> = {
                "Sous-alimentation (PoU)":         { dx: 0,  dy: -14 },
                "Vulnérabilité aux imports. alimentaires": { dx: 16, dy:  4  },
                "Prévalence de l’obésité":          { dx: -22,dy:  4  },
                "Autosuffisance céréalière":       { dx: 0,  dy:  18 },
                // (si tu passes en EN)
                "Undernourishment (PoU)":          { dx: 0,  dy: -14 },
                "Food import dependency":          { dx: 16, dy:  4  },
                "Dietary energy adequacy":         { dx: -22,dy:  4  },
                "Cereal self-sufficiency":         { dx: 0,  dy:  18 },
              };

              const { dx = 0, dy = 0 } = offsets[payload?.value] || {};
              const lines = wrapFS3(payload?.value ?? "", 18);
              return (
                <text x={x + dx} y={y + dy} textAnchor={textAnchor} fontSize={12} fill="#374151" fontWeight={500}>
                  {lines.map((line, i) => (
                    <tspan key={i} x={x + dx} dy={i === 0 ? 0 : 14}>{line}</tspan>
                  ))}
                </text>
              );
            };


            return (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bloc Sécurité alimentaire */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
                  <h3 className="font-semibold text-slate-800">{t.foodSecurity}</h3>

                  {/* RADAR */}
                  <div className="mt-8 h-[360px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart
                        data={radarData}
                        outerRadius="80%"
                        margin={{ top: 3, right: 2, bottom: 2, left: 3 }}
                      >
                        <defs>
                          <radialGradient id="fs-radar-fill" cx="50%" cy="50%" r="60%">
                            <stop offset="0%" stopColor={COLORS[0]} stopOpacity={0.60} />
                            <stop offset="100%" stopColor={COLORS[0]} stopOpacity={0.12} />
                          </radialGradient>
                        </defs>

                        <PolarGrid stroke="#e2e8f0" gridType="polygon" />
                        <PolarAngleAxis
                          dataKey="axis"
                          tick={<CustomAngleTickFS3  />}
                          tickLine={false}
                        />
                        <PolarRadiusAxis
                          angle={0}
                          domain={[0, 100]}
                          tickCount={5}
                          axisLine={true}
                          tickLine={true}
                          tick={(p: any) => <OuterRadiusTickFS2 {...p} />}
                        />
                        <Radar
                          name="Score"
                          dataKey="score"
                          stroke={COLORS[0]}
                          strokeWidth={2}
                          fill="url(#fs-radar-fill)"
                          fillOpacity={1}
                        />
                        <RTooltip content={<ChartTooltip />} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* 4 petites boîtes d’explication (inchangées) */}
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    <div className="p-3 rounded-xl border border-slate-200 bg-white">
                      <p className="font-medium text-sm text-slate-800">Sous-alimentation (PoU)</p>
                      <ul className="text-xs text-slate-600 list-disc list-inside mt-1">
                        <li>Part de la population sous le minimum calorique. Plus bas = mieux.</li>
                      </ul>
                      <p className="text-xs text-slate-500 mt-1">Score: {Math.round(scorePou)}</p>
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-white">
                      <p className="font-medium text-sm text-slate-800">Vulnérabilité aux importations alimentaires</p>
                      <ul className="text-xs text-slate-600 list-disc list-inside mt-1">
                        <li>Valeur des importations alimentaires (hors poissons) rapportée aux exportations totales de marchandises. Plus bas = mieux.</li>
                      </ul>
                      <p className="text-xs text-slate-500 mt-1">Score: {Math.round(scoreDepImp)}</p>
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-white">
                      <p className="font-medium text-sm text-slate-800">Obésité adulte (18+)</p>
                      <ul className="text-xs text-slate-600 list-disc list-inside mt-1">
                        <li>Part d’adultes (≥18 ans) avec IMC ≥ 30. Plus bas = mieux.</li>
                      </ul>
                      <p className="text-xs text-slate-500 mt-1">Score: {Math.round(scoreAdeq)}</p>
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-white">
                      <p className="font-medium text-sm text-slate-800">Autosuffisance céréalière</p>
                      <ul className="text-xs text-slate-600 list-disc list-inside mt-1">
                        <li>Part des céréales disponibles provenant des importations. Plus haut = mieux (valeur inf à zéro ⇒ exportateur net).</li>
                      </ul>
                      <p className="text-xs text-slate-500 mt-1">Score: {Math.round(scoreSelf)}</p>
                    </div>
                  </div>
                </div>

                {/* Colonne droite : Importations / Exportations (inchangé) */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-800">{t.topImports}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {data.trade.imports.map((x: any, i: number) => (
                        <span key={i} className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white text-sm">
                          <span className="font-medium text-slate-800">{x.item}</span>
                          <span className="text-slate-500">{x.share}%</span>
                        </span>
                      ))}
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500">
                        Note : Valeur du produit importé en % du total des importations agroalimentaires.
                      </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-800">{t.topExports}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {data.trade.exports.map((x: any, i: number) => (
                        <span key={i} className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-white text-sm">
                          <span className="font-medium text-slate-800">{x.item}</span>
                          <span className="text-slate-500">{x.share}%</span>
                        </span>
                      ))}
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500">
                        Note : Valeur du produit exporté en % du total des exportations agroalimentaires.
                      </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm mt-6">
                    <h3 className="font-semibold text-slate-800">{t.stapleDependency}</h3>
                    <div className="h-64 mt-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.staplesDependency} margin={{ left: 8, right: 8 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="staple" stroke="#64748b" fontSize={12} />
                          <YAxis unit=" %" stroke="#64748b" fontSize={12} domain={[0, 100]} />
                          <Legend />
                          <RTooltip content={<ChartTooltip />} />
                          <Bar dataKey="domestic" name={t.domesticLabel} stackId="a" fill={COLORS[1]} />
                          <Bar dataKey="imports"  name={t.importsLabel}  stackId="a" fill={COLORS[3]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>



        {/* Contexte + dynamiques + Impacts + Focus */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
              <SectionTitle icon={Info} title={t.contextTitle} />
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{t.strategies}</p>
                  <ul className="mt-2 list-disc list-inside text-sm text-slate-700 space-y-1">
                    {data.policyContext.strategies.map((s: string, i: number) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{t.institutions}</p>
                  <ul className="mt-2 list-disc list-inside text-sm text-slate-700 space-y-1">
                    {data.policyContext.institutions.map((s: string, i: number) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{t.objectives}</p>
                  <ul className="mt-2 list-disc list-inside text-sm text-slate-700 space-y-1">
                    {data.policyContext.objectives.map((s: string, i: number) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wide text-slate-500">{t.dynamics}</p>
                <ul className="mt-2 text-sm text-slate-700 space-y-2">
                  {data.recentDynamics.map((d: any, i: number) => (
                    <li key={i} className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                      <span className="text-slate-500 mr-2">{d.year} :</span> {d.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <SectionTitle icon={Leaf} title={t.impacts} />
              <div className="space-y-3">
                {data.impacts.map((it: any, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <div style={{ color: FARM_PALETTE.primary }}>{it.icon}</div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{it.title}</p>
                      <p className="text-sm text-slate-600">{it.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Focus politique */}
              <div className="mt-6">
                <SectionTitle icon={MessageSquareText} title={t.focusTitle} />
                <div className="space-y-3">
                  {data.focus.map((f: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-white">
                      <p className="text-sm font-semibold text-slate-800">{f.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Citation */}
              <div className="mt-5 p-4 rounded-2xl border border-slate-200"
                   style={{ background: "linear-gradient(135deg, #EAF6F3 0%, #FFF7ED 100%)" }}>
                <p className="text-slate-700 italic">“{data.quote.text}”</p>
                <p className="text-xs text-slate-500 mt-1">— {data.quote.author}, {data.quote.year}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle icon={BookText} title={t.sources} />
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-slate-700 list-disc list-inside">
              {data.sources.map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{t.notes}</p>
          </div>
        </section>
      </div>

      <footer className="py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Fondation FARM • Maquette visuelle — Fiche pays
      </footer>
    </div>
  );
}

/** Aide pour variantes pays */
function makePreset(patch: any): any {
  const base = JSON.parse(JSON.stringify(COUNTRY_DATA));
  Object.keys(patch || {}).forEach((k) => {
    if (typeof patch[k] === "object" && patch[k] !== null && !Array.isArray(patch[k])) {
      base[k] = { ...base[k], ...patch[k] };
    } else {
      (base as any)[k] = patch[k];
    }
  });
  return base;
}
