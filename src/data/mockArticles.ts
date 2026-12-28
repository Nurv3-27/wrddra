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
  { value: 'German', code: 'DE', label: 'German', nativeLabel: 'Deutsch' },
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
    sourceUrl: 'https://www3.nhk.or.jp/nhkworld/',
    originalHeadline: '九州の次世代半導体拠点、送電網の増強計画を前倒しへ',
    originalLanguageCode: 'JA',
    originalDirection: 'ltr',
    originalBody: [
      '九州地域の電力会社と経済産業省は、次世代半導体の量産開始に備え、高圧変電所と幹線送電網の増強計画を当初予定から14カ月前倒しする方針を固めた。新規稼働する2ナノメートル製造ラインの電力需要が想定を上回る見通しとなったためだ。',
      '当局によると、優先整備されるのは熊本・福岡の両県を結ぶ基幹ルートと蓄電設備の接続点である。工場の稼働率を落とさず再生可能エネルギーの比率を高めるため、昼間の太陽光余剰電力を工業団地へ直接融通する制御システムも導入される。',
      '産業界は送電網の前倒し投資を歓迎しているが、変圧器や専門技術者の確保が国際的に逼迫しており、予算管理と工期順守が次の課題となっている。',
    ],
    diversityContribution: 0.24,
    qaoaRank: 1,
    qaoaSignal: {
      relevance: 0.91,
      novelty: 0.82,
      redundancyPenalty: -0.09,
      rationale:
        'Selected as the stronger semiconductor-policy lead over overlapping European wire coverage.',
    },
    takeaways: [
      'Substation and transmission upgrades in Kyushu were pulled forward by 14 months.',
      'Direct daytime solar routing will feed new 2nm fab lines across Kumamoto and Fukuoka.',
      'Global transformer lead times and grid-engineer shortages remain the chief delivery risk.',
    ],
    crossBorderContext: [
      'Echoes sovereign chip-grid coordination underway across the EU and US Midwest.',
      'High-voltage lead times are now the primary bottleneck for sub-2nm foundry launches.',
      'Related wire coverage appears in Le Monde (FR) on European low-power chip guarantees.',
    ],
    translations: {
      English: {
        headline:
          'Kyushu Semiconductor Hub Accelerates Grid Expansion Ahead of Fabrication Launch',
        summary:
          'Regional utilities moved up substation upgrades by 14 months to supply power for new 2-nanometer chip lines.',
        body: [
          'Regional power utilities and Japan’s trade ministry agreed to accelerate high-voltage substation and backbone transmission upgrades in Kyushu by 14 months. Projected power demand from upcoming 2-nanometer fabrication lines has surpassed initial planning assumptions.',
          'Priority construction focuses on the trunk corridor linking Kumamoto and Fukuoka alongside new grid-scale storage tie-ins. Automated dispatch controls will also route surplus daytime solar generation directly to industrial parks to lift clean-power share without curtailing plant uptime.',
          'Industry groups welcomed the faster buildout, though tight global supply for large transformers and certified grid engineers puts schedule discipline and capital budgets under close watch.',
        ],
      },
      Telugu: {
        headline: 'క్యూషూ సెమీకండక్టర్ హబ్ కోసం విద్యుత్ గ్రిడ్ విస్తరణ వేగవంతం',
        summary:
          'కొత్త 2-నానోమీటర్ చిప్ ఉత్పత్తి కేంద్రాల విద్యుత్ అవసరాలను తీర్చేందుకు టోక్యో అధికారులు సబ్‌స్టేషన్ పనులను 14 నెలలు ముందుగానే ప్రారంభించారు.',
        body: [
          'కొత్త 2-నానోమీటర్ సెమీకండక్టర్ ఉత్పత్తి కేంద్రాల విద్యుత్ డిమాండ్ అంచనాలను మించిపోవడంతో క్యూషూ ప్రాంతీయ విద్యుత్ సంస్థలు, జపాన్ వాణిజ్య మంత్రిత్వ శాఖ హై-వోల్టేజ్ సబ్‌స్టేషన్ విస్తరణ పనులను 14 నెలలు ముందుగానే పూర్తి చేయాలని నిర్ణయించాయి.',
          'కుమామోటో మరియు ఫుకుయోకా జిల్లాలను కలిపే ప్రధాన ట్రాన్స్‌మిషన్ కారిడార్‌తో పాటు కొత్త బ్యాటరీ నిల్వ కేంద్రాలపై ప్రాధాన్యత ఇచ్చారు. పగటిపూట అదనపు సౌర విద్యుత్‌ను నేరుగా పారిశ్రామిక పార్కులకు మళ్లించే స్మార్ట్ నియంత్రణ వ్యవస్థను కూడా ఏర్పాటు చేస్తున్నారు.',
          'ఈ వేగవంతమైన మౌలిక సదుపాయాల నిర్ణయాన్ని పరిశ్రమ వర్గాలు స్వాగతించినప్పటికీ, పెద్ద ట్రాన్స్‌ఫార్మర్ల కొరత మరియు నిపుణులైన ఇంజనీర్ల లభ్యత ప్రధాన సవాలుగా నిలుస్తోంది.',
        ],
        takeaways: [
          'క్యూషూలో సబ్‌స్టేషన్ మరియు ట్రాన్స్‌మిషన్ పనులు 14 నెలలు ముందుగానే పూర్తి కానున్నాయి.',
          'కుమామోటో, ఫుకుయోకా ప్రాంతాల్లో సౌర విద్యుత్‌ను నేరుగా చిప్ ఫ్యాక్టరీలకు అందిస్తారు.',
          'ప్రపంచవ్యాప్తంగా ట్రాన్స్‌ఫార్మర్ల కొరత ప్రాజెక్టు వేగానికి కీలక సవాలుగా ఉంది.',
        ],
      },
      Spanish: {
        headline:
          'El polo de semiconductores de Kyushu acelera la expansión eléctrica antes de abrir',
        summary:
          'Las eléctricas regionales y Tokio adelantaron 14 meses la ampliación de subestaciones para abastecer las nuevas plantas de chips de 2 nanómetros.',
        body: [
          'Las empresas eléctricas de Kyushu y el Ministerio de Industria de Japón acordaron adelantar 14 meses la ampliación de subestaciones de alta tensión y líneas troncales. La demanda proyectada por las nuevas plantas de 2 nanómetros superó las estimaciones iniciales.',
          'Las obras prioritarias se concentran en el corredor que enlaza Kumamoto y Fukuoka, junto con nuevos nodos de almacenamiento. También se desplegarán controles automáticos para enviar excedentes solares diurnos directamente a los parques industriales.',
          'El sector celebró la aceleración, aunque la escasez internacional de grandes transformadores e ingenieros especializados mantiene bajo presión los plazos y presupuestos.',
        ],
        takeaways: [
          'Las subestaciones y líneas de Kyushu se adelantan 14 meses frente al plan original.',
          'La energía solar excedente se canalizará de forma directa hacia nuevas plantas de 2 nm.',
          'La falta global de transformadores supone el mayor riesgo para cumplir el calendario.',
        ],
      },
      German: {
        headline:
          'Halbleiterzentrum Kyushu beschleunigt Netzausbau vor Produktionsstart',
        summary:
          'Regionale Energieversorger ziehen Umspannwerks-Erweiterungen um 14 Monate vor, um neue 2-Nanometer-Chipfabriken zu versorgen.',
        body: [
          'Regionale Versorger und das japanische Industrieministerium haben beschlossen, den Ausbau von Hochspannungsumspannwerken und Hauptleitungen in Kyushu um 14 Monate vorzuziehen.',
          'Im Fokus stehen der Korridor zwischen Kumamoto und Fukuoka sowie neue Großspeicher, um tagsüber überschüssigen Solarstrom direkt in die Industrieparks einzuspeisen.',
          'Branchenverbände begrüßen das Tempo, verweisen jedoch auf weltweite Lieferengpässe bei Großtransformatoren und Fachkräften.',
        ],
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
    sourceUrl: 'https://www.lemonde.fr/',
    originalHeadline:
      'Souveraineté industrielle : Paris et Berlin veulent un fonds commun pour les puces basse consommation',
    originalLanguageCode: 'FR',
    originalDirection: 'ltr',
    originalBody: [
      'À la veille d’une réunion européenne sur la compétitivité, les ministres des Finances de France et d’Allemagne ont détaillé un mécanisme de garanties conjointes destiné à soutenir l’encapsulage et la conception de puces basse consommation en Europe.',
      'Plutôt que de rivaliser sur les fonderies les plus coûteuses, le plan cible les composants spécialisés pour l’industrie automobile, la robotique et l’inférence d’intelligence artificielle à faible empreinte énergétique.',
      'Les gouvernements espèrent mobiliser des capitaux privés dès le printemps, tout en soumettant chaque subvention à des critères stricts de sobriété électrique et de recyclage de l’eau.',
    ],
    diversityContribution: 0.11,
    qaoaRank: 6,
    qaoaSignal: {
      relevance: 0.84,
      novelty: 0.41,
      redundancyPenalty: -0.34,
      rationale:
        'Penalized in QAOA preview due to topical overlap with NHK World’s semiconductor-policy dispatch.',
    },
    takeaways: [
      'Paris and Berlin propose shared loan guarantees instead of standalone cash subsidies.',
      'Focus sits on low-power AI inference and industrial packaging rather than sub-2nm logic fabs.',
      'Public backing requires binding water-recycling and electricity-efficiency milestones.',
    ],
    crossBorderContext: [
      'Shares the semiconductor-policy cluster with NHK World (JP) coverage this hour.',
      'Targets energy-efficient packaging rather than competing directly in leading-edge fabs.',
      'Signals tighter Franco-German alignment ahead of next quarter’s EU industrial budget.',
    ],
    translations: {
      English: {
        headline:
          'Paris and Berlin Propose Joint Fund for Low-Power AI Chip Foundries',
        summary:
          'Finance ministers outlined a shared guarantee scheme to retain European semiconductor packaging capacity amid rising sovereign compute budgets.',
        body: [
          'Ahead of an EU competitiveness meeting, finance ministers from France and Germany outlined a shared guarantee vehicle aimed at retaining advanced chip packaging and low-power design capacity across Europe.',
          'Rather than competing head-on with mega-fabs overseas, the program concentrates on specialized processors for industrial robotics, automotive electronics, and energy-frugal AI inference.',
          'Officials hope to crowd in private institutional capital by spring, tying every public guarantee to verifiable water-recycling and power-efficiency benchmarks.',
        ],
      },
      Telugu: {
        headline:
          'తక్కువ విద్యుత్ AI చిప్‌ల కోసం పారిస్, బెర్లిన్ ఉమ్మడి నిధి ప్రతిపాదన',
        summary:
          'యూరప్‌లో సెమీకండక్టర్ తయారీ సామర్థ్యాన్ని నిలుపుకునేందుకు ఉమ్మడి రుణ హామీ పథకాన్ని ఇరు దేశాల ఆర్థిక మంత్రులు ప్రకటించారు.',
        body: [
          'యూరోపియన్ యూనియన్ పోటీతత్వ సమావేశానికి ముందు, ఫ్రాన్స్ మరియు జర్మనీ ఆర్థిక మంత్రులు తక్కువ విద్యుత్ వినియోగించే చిప్ డిజైన్ మరియు ప్యాకేజింగ్ సామర్థ్యాన్ని నిలుపుకునేందుకు ఉమ్మడి రుణ హామీ యంత్రాంగాన్ని ప్రకటించారు.',
          'భారీ విదేశీ ఫౌండ్రీలతో నేరుగా పోటీపడకుండా, పారిశ్రామిక రోబోటిక్స్, ఆటోమొబైల్ ఎలక్ట్రానిక్స్ మరియు తక్కువ విద్యుత్ AI ఇన్ఫరెన్స్ చిప్‌లపై ఈ కార్యక్రమం దృష్టి సారిస్తుంది.',
          'వచ్చే వసంతకాలం నాటికి ప్రైవేటు పెట్టుబడులను ఆకర్షించాలని అధికారులు ఆశిస్తున్నారు; ప్రతి హామీని నీటి పునర్వినియోగం మరియు విద్యుత్ సామర్థ్య ప్రమాణాలకు అనుసంధానిస్తారు.',
        ],
      },
      Spanish: {
        headline:
          'París y Berlín proponen un fondo conjunto para chips de IA de bajo consumo',
        summary:
          'Los ministros de Finanzas presentaron garantías compartidas para sostener la capacidad europea de empaquetado de semiconductores.',
        body: [
          'Antes de una cumbre europea de competitividad, Francia y Alemania presentaron un vehículo conjunto de garantías para retener en Europa el diseño de bajo consumo y el empaquetado avanzado de chips.',
          'En lugar de competir directamente con las mega-fábricas asiáticas, el plan prioriza procesadores especializados para robótica industrial, automoción e inferencia de IA eficiente.',
          'Las capitales esperan movilizar capital privado en primavera, vinculando cada respaldo público a metas verificables de reciclaje de agua y eficiencia eléctrica.',
        ],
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
    sourceUrl: 'https://www1.folha.uol.com.br/',
    originalHeadline:
      'Pacto amazônico amplia crédito rural para cadeias da bioeconomia e monitoramento por satélite',
    originalLanguageCode: 'PT',
    originalDirection: 'ltr',
    originalBody: [
      'Nove estados da Amazônia Legal aprovaram uma linha ampliada de crédito rural de baixo custo voltada a cooperativas de bioeconomia que comprovem preservação contínua da cobertura florestal por meio de auditoria por satélite.',
      'Os recursos financiarão pequenas usinas de beneficiamento de castanha, açaí, óleos vegetais e resinas sustentáveis, permitindo que produtores agreguem valor antes da exportação para mercados europeus e asiáticos.',
      'Técnicos estaduais afirmam que o cruzamento automático entre registros fundiários e imagens semanais de radar reduz o tempo de liberação do financiamento de seis meses para poucas semanas.',
    ],
    diversityContribution: 0.29,
    qaoaRank: 2,
    qaoaSignal: {
      relevance: 0.89,
      novelty: 0.96,
      redundancyPenalty: -0.04,
      rationale:
        'Highest marginal diversity contribution: introduces Latin American forest-finance coverage with zero topic overlap.',
    },
    takeaways: [
      'Nine Legal Amazon states unlocked low-interest loans tied to continuous canopy retention.',
      'Funding targets local processing plants so forest co-ops export higher-value goods.',
      'Automated radar-imagery checks cut rural loan approval times from six months to weeks.',
    ],
    crossBorderContext: [
      'Pairs satellite verification with concessional credit to satisfy EU deforestation rules.',
      'Creates a replicable financing template for tropical forest basins in Congo and Indonesia.',
      'Ranks highest in marginal QAOA diversity against today’s industrial energy wire stories.',
    ],
    translations: {
      English: {
        headline:
          'Amazon States Expand Rural Credit for Bioeconomy Co-ops Backed by Satellite Audits',
        summary:
          'Nine states tied low-interest loans to verified canopy retention, boosting sustainably harvested forest exports.',
        body: [
          'Nine states in Brazil’s Legal Amazon approved an expanded low-interest rural credit line for bioeconomy cooperatives that document continuous forest-canopy retention via satellite audits.',
          'The capital funds small local processing facilities for Brazil nuts, açaí, plant oils, and natural resins, letting rural producers capture greater export value before shipping to European and Asian buyers.',
          'State officials note that matching land-registry records against weekly radar imagery has reduced financing approval timelines from six months down to just a few weeks.',
        ],
      },
      Telugu: {
        headline:
          'ఉపగ్రహ పర్యవేక్షణతో అమెజాన్ జీవ-ఆర్థిక సహకార సంఘాలకు రుణ విస్తరణ',
        summary:
          'అటవీ సంరక్షణను ధృవీకరించిన రైతులకు తక్కువ వడ్డీ రుణాలు అందిస్తూ తొమ్మిది బ్రెజిల్ రాష్ట్రాలు కొత్త ఒప్పందాన్ని ఆమోదించాయి.',
        body: [
          'ఉపగ్రహ ఆడిట్ల ద్వారా నిరంతర అటవీ సంరక్షణను నిరూపించుకున్న జీవ-ఆర్థిక సహకార సంఘాలకు తక్కువ వడ్డీ గ్రామీణ రుణాలను విస్తరించే పథకాన్ని బ్రెజిల్‌లోని తొమ్మిది అమెజాన్ రాష్ట్రాలు ఆమోదించాయి.',
          'ఈ నిధులతో స్థానికంగా నట్స్, అకాయ్, సహజ నూనెల ప్రాసెసింగ్ కేంద్రాలను ఏర్పాటు చేస్తారు; తద్వారా యూరప్ మరియు ఆసియా మార్కెట్లలో రైతులకు మెరుగైన ఎగుమతి ధర లభిస్తుంది.',
          'భూ రికార్డులను వారానికోసారి తీసే రాడార్ చిత్రాలతో పోల్చడం వల్ల రుణ ఆమోద సమయం ఆరు నెలల నుంచి కొన్ని వారాలకు తగ్గిందని అధికారులు తెలిపారు.',
        ],
      },
      Spanish: {
        headline:
          'Estados amazónicos amplían crédito rural para la bioeconomía con auditorías satelitales',
        summary:
          'Nueve estados aprobaron préstamos de bajo interés ligados a la conservación verificada del bosque para impulsar exportaciones sostenibles.',
        body: [
          'Nueve estados de la Amazonía Legal aprobaron una línea ampliada de crédito rural de bajo interés para cooperativas de bioeconomía que acrediten la conservación continua del dosel mediante auditorías satelitales.',
          'Los fondos financiarán pequeñas plantas locales de procesamiento de castaña, açaí, aceites vegetales y resinas, permitiendo retener mayor valor antes de exportar hacia Europa y Asia.',
          'Los técnicos destacan que cruzar catastros rurales con imágenes semanales de radar redujo los tiempos de aprobación crediticia de seis meses a pocas semanas.',
        ],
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
    sourceUrl: 'https://www.dw.com/',
    originalHeadline:
      'Nordsee-Stromkabel: Neue Gleichstromtrasse soll Engpässe im Süden abbauen',
    originalLanguageCode: 'DE',
    originalDirection: 'ltr',
    originalBody: [
      'Deutsche Übertragungsnetzbetreiber haben die abschließenden Lasttests für eine rund 640 Kilometer lange Hochspannungs-Gleichstrom-Trasse abgeschlossen, die Windstrom von der Nordsee in bayerische Industriezentren leiten soll.',
      'Bisher mussten Windparks an der Küste bei starker Brise regelmäßig abgeregelt werden, während im Süden teure Gaskraftwerke einsprangen. Die größtenteils unterirdisch verlegte Leitung verringert diese Redispatch-Kosten spürbar.',
      'Nach Angaben der Bundesnetzagentur soll der Regelbetrieb im ersten Halbjahr schrittweise anlaufen und die Preisunterschiede zwischen Nord- und Süddeutschland weiter dämpfen.',
    ],
    diversityContribution: 0.23,
    qaoaRank: 4,
    qaoaSignal: {
      relevance: 0.86,
      novelty: 0.79,
      redundancyPenalty: -0.12,
      rationale:
        'Retained over Hokkaido battery storage inside the grid-interconnect cluster for broader regional balance.',
    },
    takeaways: [
      'Final load testing wrapped up on a 640 km underground HVDC corridor to Bavaria.',
      'Helps cut both northern wind curtailment and southern gas-peaker redispatch fees.',
      'Phased commercial operation begins next half, easing north-south wholesale bottlenecks.',
    ],
    crossBorderContext: [
      'Links offshore wind surplus directly to southern Germany’s automotive manufacturing belt.',
      'Reduces wholesale price splits across central European interconnectors during peak load.',
      'Complements Japan’s utility-scale storage rollout covered separately by NHK World.',
    ],
    translations: {
      English: {
        headline:
          'New North Sea HVDC Corridor Aims to Ease Southern Industrial Power Bottlenecks',
        summary:
          'Grid operators cleared final testing on a 640-kilometer underground line carrying offshore wind surpluses to manufacturing hubs in Bavaria.',
        body: [
          'German transmission operators completed final load tests on a 640-kilometer high-voltage direct-current corridor built to move offshore North Sea wind output to industrial hubs in Bavaria.',
          'Previously, strong coastal winds forced utilities to curtail northern turbines while southern manufacturers leaned on costlier gas peaker plants. The largely buried link is projected to sharply curb those redispatch expenses.',
          'Federal regulators expect phased commercial operation in the first half of the year, narrowing regional congestion premiums across central Europe’s interconnected grid.',
        ],
      },
      Telugu: {
        headline:
          'దక్షిణ జర్మనీ పరిశ్రమలకు నార్త్ సీ పవన విద్యుత్ లైన్ తుది పరీక్షలు పూర్తి',
        summary:
          'సముద్ర పవన విద్యుత్‌ను బవేరియా పారిశ్రామిక కేంద్రాలకు చేరవేసే 640 కిలోమీటర్ల భూగర్భ కేబుల్ పరీక్షలు విజయవంతంగా పూర్తయ్యాయి.',
        body: [
          'నార్త్ సీ సముద్ర పవన విద్యుత్‌ను దక్షిణ జర్మనీలోని బవేరియా పారిశ్రామిక కేంద్రాలకు తరలించే 640 కిలోమీటర్ల భూగర్భ హై-వోల్టేజ్ డైరెక్ట్ కరెంట్ లైన్ తుది పరీక్షలను జర్మన్ గ్రిడ్ ఆపరేటర్లు పూర్తి చేశారు.',
          'ఇప్పటివరకు బలమైన గాలుల సమయంలో ఉత్తరాన టర్బైన్లను ఆపివేసి, దక్షిణాన ఖరీదైన గ్యాస్ విద్యుత్ కేంద్రాలపై ఆధారపడాల్సి వచ్చేది. ఈ కొత్త కారిడార్ వల్ల ఆ రీడిస్పాచ్ ఖర్చులు గణనీయంగా తగ్గనున్నాయి.',
          'సంవత్సరం ప్రథమార్థంలో దశలవారీగా వాణిజ్య కార్యకలాపాలు ప్రారంభమై, మధ్య యూరప్ గ్రిడ్‌లో ప్రాంతీయ ధరల వ్యత్యాసం తగ్గుతుందని నియంత్రణ సంస్థలు భావిస్తున్నాయి.',
        ],
      },
      Spanish: {
        headline:
          'Nuevo corredor del mar del Norte busca aliviar la congestión eléctrica en el sur alemán',
        summary:
          'Los operadores completaron las pruebas finales de una línea subterránea de 640 kilómetros para trasladar energía eólica marina hacia Baviera.',
        body: [
          'Los operadores de red alemanes completaron las pruebas finales de carga de un corredor subterráneo de corriente continua de 640 kilómetros diseñado para llevar excedentes eólicos marinos hasta el polo industrial de Baviera.',
          'Hasta ahora, los fuertes vientos obligaban a frenar turbinas en el norte mientras el sur recurría a costosas plantas de gas. La nueva traza reducirá de forma notable esos costes de redespacho.',
          'El regulador federal prevé iniciar la operación comercial por fases durante el primer semestre, atenuando las diferencias de precios en la red centroeuropea.',
        ],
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
    sourceUrl: 'https://www.thenationalnews.com/',
    originalHeadline:
      'الإمارات والهند تطلقان مساراً بحرياً جديداً لنقل البيانات والطاقة النظيفة',
    originalLanguageCode: 'AR',
    originalDirection: 'rtl',
    originalBody: [
      'وقّعت هيئات الموانئ في أبوظبي وغوجارات إطار عمل مشتركاً لإنشاء مسار بحري رديف يجمع بين كابلات الألياف الضوئية عالية السعة ومحطات التزود بالأمونيا الخضراء للسفن التجارية.',
      'يهدف المشروع إلى تخفيف الضغط عن الممرات البحرية التقليدية وتقليص زمن انتقال البيانات بين مراكز الحوسبة السحابية في الخليج وجنوب آسيا، مع توفير بديل منخفض الانبعاثات لخطوط الشحن الطويلة.',
      'ويجري حالياً إعداد الدراسات الهندسية النهائية لتوسيع نقاط الإنزال البحرية وربطها بمناطق حرة مخصصة للذكاء الاصطناعي والخدمات اللوجستية النظيفة بحلول العام المقبل.',
    ],
    diversityContribution: 0.27,
    qaoaRank: 3,
    qaoaSignal: {
      relevance: 0.88,
      novelty: 0.91,
      redundancyPenalty: -0.05,
      rationale:
        'Unique Trade & Maritime corridor signal bridging Gulf and South Asian cloud/fuel infrastructure.',
    },
    takeaways: [
      'Abu Dhabi and Gujarat signed a dual-purpose subsea fiber and clean-fuel corridor pact.',
      'Reduces latency between Gulf and Indian cloud clusters while adding route redundancy.',
      'Landing stations will link directly to low-emission bunkering and logistics free zones.',
    ],
    crossBorderContext: [
      'Diversifies subsea fiber landings away from congested Red Sea choke points.',
      'Bundles green-ammonia bunkering with sovereign cloud transit between Gulf and South Asia.',
      'Adds a distinct Trade & Maritime perspective not represented in European wire feeds.',
    ],
    translations: {
      English: {
        headline:
          'UAE and India Open Redundancy Route for Subsea Data and Green Ammonia Shipping',
        summary:
          'Port authorities in Abu Dhabi and Gujarat linked high-capacity fiber landings with low-emission fuel hubs.',
        body: [
          'Port authorities in Abu Dhabi and Gujarat signed a joint framework to build a redundant maritime corridor pairing high-capacity subsea fiber landings with green-ammonia bunkering hubs for commercial shipping.',
          'The initiative eases pressure on legacy maritime choke points, trims data-transit latency between cloud clusters in the Gulf and South Asia, and offers lower-emission refueling along long-haul freight lanes.',
          'Final engineering surveys are underway to connect the landing stations directly to dedicated free zones for sovereign compute and clean-logistics operators next year.',
        ],
      },
      Telugu: {
        headline:
          'సముద్ర గర్భ డేటా, గ్రీన్ అమ్మోనియా రవాణాకు యూఏఈ–భారత్ కొత్త కారిడార్',
        summary:
          'అబుదాబి, గుజరాత్ ఓడరేవుల మధ్య హై-కెపాసిటీ ఫైబర్ కేబుల్స్ మరియు క్లీన్ ఎనర్జీ ఇంధన కేంద్రాలను అనుసంధానించే ఒప్పందం కుదిరింది.',
        body: [
          'అబుదాబి మరియు గుజరాత్ ఓడరేవుల అధికారులు హై-కెపాసిటీ సముద్ర గర్భ ఫైబర్ కేబుళ్లతో పాటు వాణిజ్య నౌకలకు గ్రీన్ అమ్మోనియా ఇంధన కేంద్రాలను కలిపే ప్రత్యామ్నాయ సముద్ర కారిడార్ ఒప్పందంపై సంతకం చేశారు.',
          'ఈ ప్రాజెక్టు సంప్రదాయ సముద్ర మార్గాలపై ఒత్తిడిని తగ్గిస్తుంది, గల్ఫ్–దక్షిణాసియా క్లౌడ్ కేంద్రాల మధ్య డేటా ఆలస్యాన్ని తగ్గిస్తుంది మరియు తక్కువ ఉద్గారాల ఇంధన సరఫరాను అందిస్తుంది.',
          'వచ్చే ఏడాది నాటికి ల్యాండింగ్ స్టేషన్లను ప్రత్యేక డేటా మరియు క్లీన్-లాజిస్టిక్స్ జోన్లకు అనుసంధానించేందుకు తుది ఇంజనీరింగ్ అధ్యయనాలు జరుగుతున్నాయి.',
        ],
      },
      Spanish: {
        headline:
          'EAU e India abren un corredor marítimo para cables submarinos y amoníaco verde',
        summary:
          'Las autoridades portuarias de Abu Dabi y Gujarat acordaron unir rutas de fibra de alta capacidad con estaciones de combustible limpio.',
        body: [
          'Las autoridades portuarias de Abu Dabi y Gujarat firmaron un acuerdo marco para crear un corredor marítimo redundante que combina cables submarinos de alta capacidad con nodos de abastecimiento de amoníaco verde.',
          'La iniciativa alivia la presión sobre rutas marítimas congestionadas, recorta la latencia entre centros en la nube del Golfo y Asia meridional y ofrece combustible bajo en emisiones.',
          'Los estudios de ingeniería finales buscan enlazar el año próximo estos puntos de amarre con zonas francas dedicadas a computación soberana y logística limpia.',
        ],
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
    sourceUrl: 'https://www.thehindu.com/',
    originalHeadline:
      'Cross-Border Instant Payments Link Expands to Seven More Regional Banks',
    originalLanguageCode: 'EN',
    originalDirection: 'ltr',
    originalBody: [
      'India’s real-time cross-border payments gateway added seven regional commercial banks this week, extending instant account-to-account settlement and standardized QR acceptance across additional South and Southeast Asian corridors.',
      'Banking officials said unified fee caps and transparent midpoint exchange rates should meaningfully trim remittance costs for migrant workers sending monthly household transfers.',
      'Compliance teams are simultaneously rolling out shared fraud-scoring APIs so smaller partner institutions can clear instant settlements without sacrificing anti-money-laundering oversight.',
    ],
    diversityContribution: 0.25,
    qaoaRank: 5,
    qaoaSignal: {
      relevance: 0.85,
      novelty: 0.87,
      redundancyPenalty: -0.06,
      rationale:
        'Sole fintech / digital-public-infrastructure story in today’s batch, maximizing topic entropy.',
    },
    takeaways: [
      'Seven additional regional banks joined instant QR-linked cross-border settlement rails.',
      'Transparent midpoint FX quotes target lower monthly remittance fees for workers.',
      'Shared fraud-scoring APIs allow smaller banks to participate safely in real time.',
    ],
    crossBorderContext: [
      'Advances interoperable instant-payment rails across seven additional regional corridors.',
      'Lowers foreign-exchange friction for high-volume remittance flows from the Gulf and ASEAN.',
      'Brings South Asian digital public infrastructure coverage into today’s diversified feed.',
    ],
    translations: {
      English: {
        headline:
          'Cross-Border Instant Payments Link Expands to Seven More Regional Banks',
        summary:
          'Lower settlement fees and standardized QR routing are expected to trim remittance costs for migrant workers across South and Southeast Asia.',
        body: [
          'India’s real-time cross-border payments gateway added seven regional commercial banks this week, extending instant account-to-account settlement and standardized QR acceptance across additional South and Southeast Asian corridors.',
          'Banking officials said unified fee caps and transparent midpoint exchange rates should meaningfully trim remittance costs for migrant workers sending monthly household transfers.',
          'Compliance teams are simultaneously rolling out shared fraud-scoring APIs so smaller partner institutions can clear instant settlements without sacrificing anti-money-laundering oversight.',
        ],
      },
      Telugu: {
        headline:
          'మరో ఏడు ప్రాంతీయ బ్యాంకులకు విస్తరించిన అంతర్జాతీయ తక్షణ చెల్లింపుల వ్యవస్థ',
        summary:
          'తగ్గిన సెటిల్‌మెంట్ రుసుములు, ఏకీకృత క్యూఆర్ కోడ్ సేవలతో దక్షిణాసియా వలస కార్మికుల నగదు బదిలీ ఖర్చులు తగ్గనున్నాయి.',
        body: [
          'భారత రియల్-టైమ్ క్రాస్-బోర్డర్ చెల్లింపుల వ్యవస్థలో ఈ వారం మరో ఏడు ప్రాంతీయ వాణిజ్య బ్యాంకులు చేరాయి. దీంతో దక్షిణ, ఆగ్నేయాసియా దేశాల్లో తక్షణ ఖాతా-నుండి-ఖాతా సెటిల్‌మెంట్ మరియు ఏకీకృత క్యూఆర్ కోడ్ సేవలు మరింత విస్తరించాయి.',
          'పారదర్శక మార్పిడి ధరలు మరియు పరిమిత రుసుముల వల్ల నెలవారీగా కుటుంబాలకు డబ్బు పంపే వలస కార్మికులపై ఆర్థిక భారం తగ్గుతుందని బ్యాంకింగ్ అధికారులు తెలిపారు.',
          'చిన్న బ్యాంకులు సైతం భద్రతతో తక్షణ లావాదేవీలను పూర్తి చేసేలా ఉమ్మడి ఫ్రాడ్-స్కోరింగ్ ఏపీఐలను కూడా అమలు చేస్తున్నారు.',
        ],
      },
      Spanish: {
        headline:
          'La red de pagos instantáneos transfronterizos suma siete nuevos bancos regionales',
        summary:
          'La reducción de comisiones y el estándar QR común buscan abaratar el envío de remesas en el sur y sudeste asiático.',
        body: [
          'La pasarela de pagos instantáneos transfronterizos de la India incorporó esta semana a siete bancos regionales, ampliando la liquidación directa entre cuentas y el uso estándar de códigos QR en el sur y sudeste asiático.',
          'Las entidades prevén que los topes de comisiones y los tipos de cambio transparentes reduzcan el coste de las remesas mensuales para los trabajadores migrantes.',
          'En paralelo, se despliegan API compartidas de detección de fraude para que bancos medianos participen sin relajar los controles regulatorios.',
        ],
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
    sourceUrl: 'https://www.dw.com/',
    originalHeadline:
      'Niedrigwasser am Rhein: Logistikbranche testet leichtere Elektro-Binnenschiffe',
    originalLanguageCode: 'DE',
    originalDirection: 'ltr',
    originalBody: [
      'Nach wiederholten Niedrigwasserphasen auf dem Rhein erproben deutsche Binnenschiffer flachere Frachtkähne mit Verbundwerkstoff-Rümpfen und austauschbaren Batteriecontainern.',
      'Die leichtere Bauweise erlaubt es den Schiffen, selbst bei sinkendem Pegel rund dreißig Prozent mehr Ladung zu befördern als herkömmliche Dieselschiffe vergleichbarer Größe.',
      'Häfen zwischen Duisburg und Mannheim installieren dafür erste Ladebuchten, um den Containerwechsel während regulärer Be- und Entladezeiten abzuwickeln.',
    ],
    diversityContribution: 0.14,
    qaoaRank: 7,
    qaoaSignal: {
      relevance: 0.78,
      novelty: 0.52,
      redundancyPenalty: -0.24,
      rationale:
        'Shares Climate cluster with Folha (BR) and country slot with DW’s North Sea grid report.',
    },
    takeaways: [
      'Composite-hull electric barges carry ~30% more freight during seasonal Rhine low water.',
      'Swappable battery containers recharge at ports without extending berth turnaround times.',
      'Duisburg and Mannheim terminals are piloting dedicated quay-side swap bays.',
    ],
    crossBorderContext: [
      'Highlights climate adaptation shifting from emergency rerouting to vessel redesign.',
      'Modular battery barges cut fuel costs along drought-sensitive inland chemical routes.',
      'Shares the Climate tag with Folha (BR) but focuses on European logistics resilience.',
    ],
    translations: {
      English: {
        headline:
          'Rhine Freight Operators Pilot Shallow-Draft Electric Barges After Dry Spell',
        summary:
          'Inland shippers are pairing composite hulls with modular batteries to preserve river cargo throughput during seasonal low-water periods.',
        body: [
          'Following repeated low-water stretches along the Rhine, German inland freight operators are piloting shallow-draft cargo barges built with composite hulls and swappable battery containers.',
          'The lighter architecture lets vessels haul roughly 30 percent more freight than comparable diesel barges when river gauges drop during dry seasonal spells.',
          'Terminals between Duisburg and Mannheim are adding initial swap bays so crews can trade depleted packs during normal cargo loading windows.',
        ],
      },
      Telugu: {
        headline:
          'నీటిమట్టం తగ్గడంతో రైన్ నదిలో తక్కువ లోతు ఎలక్ట్రిక్ బార్జ్‌ల ప్రయోగం',
        summary:
          'వర్షాభావ సమయాల్లో సరుకు రవాణాకు ఆటంకం కలగకుండా తేలికపాటి బ్యాటరీ ఆధారిత నౌకలను జర్మన్ సంస్థలు పరీక్షిస్తున్నాయి.',
        body: [
          'రైన్ నదిలో తరచూ నీటిమట్టం తగ్గుతుండటంతో జర్మన్ నదీ రవాణా సంస్థలు తేలికపాటి కాంపోజిట్ హల్స్ మరియు మార్చుకోగల బ్యాటరీ కంటైనర్లతో కూడిన ఎలక్ట్రిక్ బార్జ్‌లను పరీక్షిస్తున్నాయి.',
          'నది నీటిమట్టం తగ్గినప్పుడు కూడా సాధారణ డీజిల్ నౌకలతో పోలిస్తే ఇవి దాదాపు 30 శాతం ఎక్కువ సరుకును తీసుకెళ్లగలవు.',
          'సాధారణ లోడింగ్ సమయంలోనే బ్యాటరీలను మార్చుకునేలా డ్యూస్‌బర్గ్ మరియు మాన్‌హైమ్ ఓడరేవులలో కొత్త బేలను ఏర్పాటు చేస్తున్నారు.',
        ],
      },
      Spanish: {
        headline:
          'Operadores del Rin prueban barcazas eléctricas de bajo calado tras la sequía',
        summary:
          'El sector fluvial combina cascos ligeros y baterías modulares para mantener el transporte de carga durante las crecidas bajas.',
        body: [
          'Tras repetidos episodios de estiaje en el Rin, operadores fluviales alemanes prueban barcazas de bajo calado con cascos compuestos y contenedores de baterías intercambiables.',
          'Su menor peso permite transportar alrededor de un 30 por ciento más de carga que los barcos diésel comparables cuando desciende el nivel del río.',
          'Los puertos entre Duisburgo y Mannheim instalan puntos de intercambio para sustituir paquetes descargados durante las maniobras habituales.',
        ],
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
    sourceUrl: 'https://www3.nhk.or.jp/nhkworld/',
    originalHeadline: '北海道の系統用蓄電池、冬期の風力発電出力制御を大幅削減へ',
    originalLanguageCode: 'JA',
    originalDirection: 'ltr',
    originalBody: [
      '北海道内で新たに稼働を始めた大型系統用蓄電池施設が、夜間から早朝にかけて余る風力電力を吸収し、冬期の出力制御を大幅に減らす効果を上げている。',
      '蓄えた電力は夕方以降の通勤時間帯や鉄道網のピーク需要に合わせて放電され、高騰しやすい液化天然ガス火力の発電量を抑える役割も果たす。',
      '地元自治体は再生可能エネルギーの受け入れ余力をさらに広げるため、来年度も寒冷地仕様の蓄電池パークを増設する計画を進めている。',
    ],
    diversityContribution: 0.13,
    qaoaRank: 8,
    qaoaSignal: {
      relevance: 0.77,
      novelty: 0.48,
      redundancyPenalty: -0.26,
      rationale:
        'Overlaps DW’s grid-interconnect topic and NHK World’s outlet slot; held outside the top 5 QAOA slice.',
    },
    takeaways: [
      'Hokkaido storage parks soak up overnight wind output to slash winter curtailment.',
      'Stored power discharges during evening commuter rail peaks to reduce LNG usage.',
      'Cold-weather battery installations are scheduled for expansion next fiscal year.',
    ],
    crossBorderContext: [
      'Overlaps the grid-interconnect topic cluster with DW’s North Sea HVDC report.',
      'Captures overnight wind energy previously curtailed due to transmission limits.',
      'Supports lower winter LNG spot-market reliance for northern rail utilities.',
    ],
    translations: {
      English: {
        headline:
          'Hokkaido Grid-Scale Batteries Cut Winter Wind Curtailment Across Northern Rail Line',
        summary:
          'New utility storage parks are absorbing overnight turbine output to stabilize evening commuter demand and reduce liquefied gas peaking.',
        body: [
          'Newly commissioned grid-scale battery parks in Hokkaido are absorbing excess overnight wind output, sharply reducing forced winter curtailment across northern turbine sites.',
          'Stored electricity is dispatched during evening commuter peaks along regional rail corridors, cutting reliance on costly spot-market liquefied natural gas generation.',
          'Prefectural planners aim to add further cold-weather storage sites next fiscal year to expand clean-generation hosting capacity ahead of grid-link upgrades.',
        ],
      },
      Telugu: {
        headline:
          'హొక్కైడో గ్రిడ్ బ్యాటరీలతో శీతాకాల పవన విద్యుత్ వృథా గణనీయంగా తగ్గుదల',
        summary:
          'రాత్రిపూట ఉత్పత్తి అయ్యే పవన విద్యుత్‌ను నిల్వ చేసే కొత్త కేంద్రాలతో సాయంత్రం రైల్వే విద్యుత్ డిమాండ్ స్థిరపడుతోంది.',
        body: [
          'హొక్కైడోలో కొత్తగా ప్రారంభించిన గ్రిడ్-స్కేల్ బ్యాటరీ పార్కులు రాత్రిపూట అదనపు పవన విద్యుత్‌ను నిల్వ చేస్తూ శీతాకాలంలో విద్యుత్ వృథాను గణనీయంగా తగ్గిస్తున్నాయి.',
          'నిల్వ చేసిన విద్యుత్‌ను సాయంత్రం రద్దీ సమయాల్లో ప్రాంతీయ రైల్వే మార్గాల కోసం విడుదల చేయడం వల్ల ఖరీదైన ఎల్‌ఎన్‌జీ గ్యాస్ వాడకం తగ్గుతోంది.',
          'పునరుత్పాదక విద్యుత్ సామర్థ్యాన్ని మరింత పెంచేందుకు వచ్చే ఆర్థిక సంవత్సరంలో అదనపు శీతల-వాతావరణ నిల్వ కేంద్రాలను ఏర్పాటు చేయాలని అధికారులు యోచిస్తున్నారు.',
        ],
      },
      Spanish: {
        headline:
          'Baterías de red en Hokkaido reducen el recorte eólico invernal en la red norte',
        summary:
          'Nuevas plantas de almacenamiento absorben la generación nocturna para estabilizar la demanda ferroviaria vespertina.',
        body: [
          'Nuevas plantas de baterías a escala de red en Hokkaido están absorbiendo el excedente eólico nocturno, reduciendo notablemente los recortes invernales en el norte del país.',
          'La electricidad almacenada se libera durante el pico ferroviario de la tarde, reduciendo el uso de gas natural licuado importado de alto coste.',
          'Las autoridades prevén sumar parques adicionales adaptados al clima frío el próximo año fiscal para ampliar la capacidad renovable.',
        ],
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
