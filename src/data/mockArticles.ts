import type {
  Article,
  ChannelOption,
  LanguageOption,
  TargetLanguage,
} from '../types/news';

export const CHANNEL_OPTIONS: ChannelOption[] = [
  { value: 'ALL', label: 'All Outlets' },
  { value: 'JP', label: 'Japan (NHK World)' },
  { value: 'FR', label: 'France (Le Monde)' },
  { value: 'DE', label: 'Germany (DW)' },
  { value: 'AE', label: 'UAE (The National)' },
  { value: 'BR', label: 'Brazil (Folha)' },
  { value: 'IN', label: 'India (The Hindu)' },
];

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { value: 'English', code: 'EN', label: 'English', nativeLabel: 'English' },
  { value: 'Telugu', code: 'TE', label: 'Telugu', nativeLabel: 'తెలుగు' },
  { value: 'Hindi', code: 'HI', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { value: 'Spanish', code: 'ES', label: 'Spanish', nativeLabel: 'Español' },
  { value: 'Arabic', code: 'AR', label: 'Arabic', nativeLabel: 'العربية' },
  { value: 'French', code: 'FR', label: 'French', nativeLabel: 'Français' },
  { value: 'Japanese', code: 'JA', label: 'Japanese', nativeLabel: '日本語' },
];

export const TARGET_LANGUAGES: TargetLanguage[] = LANGUAGE_OPTIONS.map(
  (l) => l.value
);

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'jp-chip-grid-01',
    outlet: 'NHK World',
    countryCode: 'JP',
    countryName: 'Japan',
    category: 'Technology',
    topicCluster: 'semiconductor-policy',
    publishedAt: '2026-12-27T16:40:00Z',
    timestamp: '18m ago',
    originalHeadline: '九州の次世代半導体拠点、送電網の増強計画を前倒しへ',
    originalLanguageCode: 'JA',
    originalDirection: 'ltr',
    diversityContribution: 0.24,
    qaoaRank: 1,
    crossBorderContext: [
      'Echoes sovereign chip-grid coordination underway across the EU and US Midwest.',
      'High-voltage lead times are now the primary bottleneck for sub-2nm foundry launches.',
      'Related wire coverage appears in Le Monde (FR) on European low-power chip guarantees.',
    ],
    translations: {
      English: {
        headline: 'Kyushu Semiconductor Hub Accelerates Grid Expansion Ahead of Fabrication Launch',
        summary:
          'Regional utilities moved up substation upgrades by 14 months to supply power for new 2-nanometer chip lines.',
      },
      Telugu: {
        headline: 'క్యూషూ సెమీకండక్టర్ హబ్ కోసం విద్యుత్ గ్రిడ్ విస్తరణ వేగవంతం',
        summary:
          'కొత్త 2-నానోమీటర్ చిప్ ఉత్పత్తి కేంద్రాల విద్యుత్ అవసరాలను తీర్చేందుకు టోక్యో అధికారులు సబ్‌స్టేషన్ పనులను 14 నెలలు ముందుగానే ప్రారంభించారు.',
      },
      Spanish: {
        headline: 'El polo de semiconductores de Kyushu acelera la expansión eléctrica antes de abrir',
        summary:
          'Las eléctricas regionales y Tokio adelantaron 14 meses la ampliación de subestaciones para abastecer las nuevas plantas de chips de 2 nanómetros.',
      },
    },
  },
  {
    id: 'fr-ai-chips-02',
    outlet: 'Le Monde',
    countryCode: 'FR',
    countryName: 'France',
    category: 'Technology',
    topicCluster: 'semiconductor-policy',
    publishedAt: '2026-12-27T16:15:00Z',
    timestamp: '43m ago',
    originalHeadline: 'Souveraineté industrielle : Paris et Berlin veulent un fonds commun pour les puces basse consommation',
    originalLanguageCode: 'FR',
    originalDirection: 'ltr',
    diversityContribution: 0.11,
    qaoaRank: 6,
    crossBorderContext: [
      'Shares the semiconductor-policy cluster with NHK World (JP) coverage this hour.',
      'Targets energy-efficient packaging rather than competing directly in leading-edge fabs.',
      'Signals tighter Franco-German alignment ahead of next quarter’s EU industrial budget.',
    ],
    translations: {
      English: {
        headline: 'Paris and Berlin Propose Joint Fund for Low-Power AI Chip Foundries',
        summary:
          'Finance ministers outlined a shared guarantee scheme to retain European semiconductor packaging capacity amid rising sovereign compute budgets.',
      },
      Telugu: {
        headline: 'తక్కువ విద్యుత్ AI చిప్‌ల కోసం పారిస్, బెర్లిన్ ఉమ్మడి నిధి ప్రతిపాదన',
        summary:
          'యూరప్‌లో సెమీకండక్టర్ తయారీ సామర్థ్యాన్ని నిలుపుకునేందుకు ఉమ్మడి రుణ హామీ పథకాన్ని ఇరు దేశాల ఆర్థిక మంత్రులు ప్రకటించారు.',
      },
      Spanish: {
        headline: 'París y Berlín proponen un fondo conjunto para chips de IA de bajo consumo',
        summary:
          'Los ministros de Finanzas presentaron garantías compartidas para sostener la capacidad europea de empaquetado de semiconductores.',
      },
    },
  },
  {
    id: 'br-amazon-bio-03',
    outlet: 'Folha',
    countryCode: 'BR',
    countryName: 'Brazil',
    category: 'Climate',
    topicCluster: 'forest-bioeconomy',
    publishedAt: '2026-12-27T15:50:00Z',
    timestamp: '1h ago',
    originalHeadline: 'Pacto amazônico amplia crédito rural para cadeias da bioeconomia e monitoramento por satélite',
    originalLanguageCode: 'PT',
    originalDirection: 'ltr',
    diversityContribution: 0.29,
    qaoaRank: 2,
    crossBorderContext: [
      'Pairs satellite verification with concessional credit to satisfy EU deforestation rules.',
      'Creates a replicable financing template for tropical forest basins in Congo and Indonesia.',
      'Ranks highest in marginal QAOA diversity against today’s industrial energy wire stories.',
    ],
    translations: {
      English: {
        headline: 'Amazon States Expand Rural Credit for Bioeconomy Co-ops Backed by Satellite Audits',
        summary:
          'Nine states tied low-interest loans to verified canopy retention, boosting sustainably harvested forest exports.',
      },
      Telugu: {
        headline: 'ఉపగ్రహ పర్యవేక్షణతో అమెజాన్ జీవ-ఆర్థిక సహకార సంఘాలకు రుణ విస్తరణ',
        summary:
          'అటవీ సంరక్షణను ధృవీకరించిన రైతులకు తక్కువ వడ్డీ రుణాలు అందిస్తూ తొమ్మిది బ్రెజిల్ రాష్ట్రాలు కొత్త ఒప్పందాన్ని ఆమోదించాయి.',
      },
      Spanish: {
        headline: 'Estados amazónicos amplían crédito rural para la bioeconomía con auditorías satelitales',
        summary:
          'Nueve estados aprobaron préstamos de bajo interés ligados a la conservación verificada del bosque para impulsar exportaciones sostenibles.',
      },
    },
  },
  {
    id: 'de-north-sea-04',
    outlet: 'DW',
    countryCode: 'DE',
    countryName: 'Germany',
    category: 'Energy',
    topicCluster: 'grid-interconnect',
    publishedAt: '2026-12-27T15:10:00Z',
    timestamp: '2h ago',
    originalHeadline: 'Nordsee-Stromkabel: Neue Gleichstromtrasse soll Engpässe im Süden abbauen',
    originalLanguageCode: 'DE',
    originalDirection: 'ltr',
    diversityContribution: 0.23,
    qaoaRank: 4,
    crossBorderContext: [
      'Links offshore wind surplus directly to southern Germany’s automotive manufacturing belt.',
      'Reduces wholesale price splits across central European interconnectors during peak load.',
      'Complements Japan’s utility-scale storage rollout covered separately by NHK World.',
    ],
    translations: {
      English: {
        headline: 'New North Sea HVDC Corridor Aims to Ease Southern Industrial Power Bottlenecks',
        summary:
          'Grid operators cleared final testing on a 640-kilometer underground line carrying offshore wind surpluses to manufacturing hubs in Bavaria.',
      },
      Telugu: {
        headline: 'దక్షిణ జర్మనీ పరిశ్రమలకు నార్త్ సీ పవన విద్యుత్ లైన్ తుది పరీక్షలు పూర్తి',
        summary:
          'సముద్ర పవన విద్యుత్‌ను బవేరియా పారిశ్రామిక కేంద్రాలకు చేరవేసే 640 కిలోమీటర్ల భూగర్భ కేబుల్ పరీక్షలు విజయవంతంగా పూర్తయ్యాయి.',
      },
      Spanish: {
        headline: 'Nuevo corredor del mar del Norte busca aliviar la congestión eléctrica en el sur alemán',
        summary:
          'Los operadores completaron las pruebas finales de una línea subterránea de 640 kilómetros para trasladar energía eólica marina hacia Baviera.',
      },
    },
  },
  {
    id: 'ae-subsea-05',
    outlet: 'The National',
    countryCode: 'AE',
    countryName: 'UAE',
    category: 'Trade',
    topicCluster: 'maritime-digital-corridor',
    publishedAt: '2026-12-27T14:35:00Z',
    timestamp: '2h ago',
    originalHeadline: 'الإمارات والهند تطلقان مساراً بحرياً جديداً لنقل البيانات والطاقة النظيفة',
    originalLanguageCode: 'AR',
    originalDirection: 'rtl',
    diversityContribution: 0.27,
    qaoaRank: 3,
    crossBorderContext: [
      'Diversifies subsea fiber landings away from congested Red Sea choke points.',
      'Bundles green-ammonia bunkering with sovereign cloud transit between Gulf and South Asia.',
      'Adds a distinct Trade & Maritime perspective not represented in European wire feeds.',
    ],
    translations: {
      English: {
        headline: 'UAE and India Open Redundancy Route for Subsea Data and Green Ammonia Shipping',
        summary:
          'Port authorities in Abu Dhabi and Gujarat linked high-capacity fiber landings with low-emission fuel hubs.',
      },
      Telugu: {
        headline: 'సముద్ర గర్భ డేటా, గ్రీన్ అమ్మోనియా రవాణాకు యూఏఈ–భారత్ కొత్త కారిడార్',
        summary:
          'అబుదాబి, గుజరాత్ ఓడరేవుల మధ్య హై-కెపాసిటీ ఫైబర్ కేబుల్స్ మరియు క్లీన్ ఎనర్జీ ఇంధన కేంద్రాలను అనుసంధానించే ఒప్పందం కుదిరింది.',
      },
      Spanish: {
        headline: 'EAU e India abren un corredor marítimo para cables submarinos y amoníaco verde',
        summary:
          'Las autoridades portuarias de Abu Dabi y Gujarat acordaron unir rutas de fibra de alta capacidad con estaciones de combustible limpio.',
      },
    },
  },
  {
    id: 'in-dpi-payments-06',
    outlet: 'The Hindu',
    countryCode: 'IN',
    countryName: 'India',
    category: 'Economy',
    topicCluster: 'digital-public-infra',
    publishedAt: '2026-12-27T13:55:00Z',
    timestamp: '3h ago',
    originalHeadline: 'Cross-Border Instant Payments Link Expands to Seven More Regional Banks',
    originalLanguageCode: 'EN',
    originalDirection: 'ltr',
    diversityContribution: 0.25,
    qaoaRank: 5,
    crossBorderContext: [
      'Advances interoperable instant-payment rails across seven additional regional corridors.',
      'Lowers foreign-exchange friction for high-volume remittance flows from the Gulf and ASEAN.',
      'Brings South Asian digital public infrastructure coverage into today’s diversified feed.',
    ],
    translations: {
      English: {
        headline: 'Cross-Border Instant Payments Link Expands to Seven More Regional Banks',
        summary:
          'Lower settlement fees and standardized QR routing are expected to trim remittance costs for migrant workers across South and Southeast Asia.',
      },
      Telugu: {
        headline: 'మరో ఏడు ప్రాంతీయ బ్యాంకులకు విస్తరించిన అంతర్జాతీయ తక్షణ చెల్లింపుల వ్యవస్థ',
        summary:
          'తగ్గిన సెటిల్‌మెంట్ రుసుములు, ఏకీకృత క్యూఆర్ కోడ్ సేవలతో దక్షిణాసియా వలస కార్మికుల నగదు బదిలీ ఖర్చులు తగ్గనున్నాయి.',
      },
      Spanish: {
        headline: 'La red de pagos instantáneos transfronterizos suma siete nuevos bancos regionales',
        summary:
          'La reducción de comisiones y el estándar QR común buscan abaratar el envío de remesas en el sur y sudeste asiático.',
      },
    },
  },
  {
    id: 'de-rhine-freight-07',
    outlet: 'DW',
    countryCode: 'DE',
    countryName: 'Germany',
    category: 'Climate',
    topicCluster: 'forest-bioeconomy',
    publishedAt: '2026-12-27T12:45:00Z',
    timestamp: '4h ago',
    originalHeadline: 'Niedrigwasser am Rhein: Logistikbranche testet leichtere Elektro-Binnenschiffe',
    originalLanguageCode: 'DE',
    originalDirection: 'ltr',
    diversityContribution: 0.14,
    qaoaRank: 7,
    crossBorderContext: [
      'Highlights climate adaptation shifting from emergency rerouting to vessel redesign.',
      'Modular battery barges cut fuel costs along drought-sensitive inland chemical routes.',
      'Shares the Climate tag with Folha (BR) but focuses on European logistics resilience.',
    ],
    translations: {
      English: {
        headline: 'Rhine Freight Operators Pilot Shallow-Draft Electric Barges After Dry Spell',
        summary:
          'Inland shippers are pairing composite hulls with modular batteries to preserve river cargo throughput during seasonal low-water periods.',
      },
      Telugu: {
        headline: 'నీటిమట్టం తగ్గడంతో రైన్ నదిలో తక్కువ లోతు ఎలక్ట్రిక్ బార్జ్‌ల ప్రయోగం',
        summary:
          'వర్షాభావ సమయాల్లో సరుకు రవాణాకు ఆటంకం కలగకుండా తేలికపాటి బ్యాటరీ ఆధారిత నౌకలను జర్మన్ సంస్థలు పరీక్షిస్తున్నాయి.',
      },
      Spanish: {
        headline: 'Operadores del Rin prueban barcazas eléctricas de bajo calado tras la sequía',
        summary:
          'El sector fluvial combina cascos ligeros y baterías modulares para mantener el transporte de carga durante las crecidas bajas.',
      },
    },
  },
  {
    id: 'jp-battery-08',
    outlet: 'NHK World',
    countryCode: 'JP',
    countryName: 'Japan',
    category: 'Energy',
    topicCluster: 'grid-interconnect',
    publishedAt: '2026-12-27T11:20:00Z',
    timestamp: '5h ago',
    originalHeadline: '北海道の系統用蓄電池、冬期の風力発電出力制御を大幅削減へ',
    originalLanguageCode: 'JA',
    originalDirection: 'ltr',
    diversityContribution: 0.13,
    qaoaRank: 8,
    crossBorderContext: [
      'Overlaps the grid-interconnect topic cluster with DW’s North Sea HVDC report.',
      'Captures overnight wind energy previously curtailed due to transmission limits.',
      'Supports lower winter LNG spot-market reliance for northern rail utilities.',
    ],
    translations: {
      English: {
        headline: 'Hokkaido Grid-Scale Batteries Cut Winter Wind Curtailment Across Northern Rail Line',
        summary:
          'New utility storage parks are absorbing overnight turbine output to stabilize evening commuter demand and reduce liquefied gas peaking.',
      },
      Telugu: {
        headline: 'హొక్కైడో గ్రిడ్ బ్యాటరీలతో శీతాకాల పవన విద్యుత్ వృథా గణనీయంగా తగ్గుదల',
        summary:
          'రాత్రిపూట ఉత్పత్తి అయ్యే పవన విద్యుత్‌ను నిల్వ చేసే కొత్త కేంద్రాలతో సాయంత్రం రైల్వే విద్యుత్ డిమాండ్ స్థిరపడుతోంది.',
      },
      Spanish: {
        headline: 'Baterías de red en Hokkaido reducen el recorte eólico invernal en la red norte',
        summary:
          'Nuevas plantas de almacenamiento absorben la generación nocturna para estabilizar la demanda ferroviaria vespertina.',
      },
    },
  },
];

/**
 * Clean data access boundary so future Python FastAPI endpoints can replace
 * mock articles without modifying UI components.
 */
export function getArticles(): Article[] {
  return MOCK_ARTICLES;
}

export function getOutletOptions(): ChannelOption[] {
  return CHANNEL_OPTIONS;
}
