import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  FiArrowLeft, FiArrowRight, FiCheck, FiChevronRight, FiEdit3, FiInfo, FiMapPin,
  FiMinus, FiPlus, FiPrinter, FiRefreshCw, FiSend, FiShield, FiTrash2, FiUser
} from 'react-icons/fi';
import {
  FaWhatsapp, FaInstagram, FaLinkedinIn, FaBehance, FaFacebookF, FaTiktok, FaSnapchatGhost
} from 'react-icons/fa';
import company from './company.json';
import heroPhoto from './assets/janna-cairo-wide.jpg';
import logo from './assets/jedar.png';
import './calculator.css';

const money = (value, ar) => new Intl.NumberFormat(ar ? 'ar-EG' : 'en-EG', {maximumFractionDigits: 0}).format(Math.max(0, Math.round(value || 0)));

const GOVERNORATES = [
  {
    id: 'cairo',
    name: ['القاهرة', 'Cairo'],
    cities: [
      ['التجمع الخامس والقاهرة الجديدة', 'Fifth Settlement & New Cairo'],
      ['الشيخ زايد', 'Sheikh Zayed'],
      ['6 أكتوبر', '6th of October'],
      ['نيو جيزة', 'New Giza'],
      ['المعادي ومصر الجديدة ومدينة نصر', 'Maadi, Heliopolis & Nasr City'],
      ['المهندسين والدقي والهرم', 'Mohandessin, Dokki & Haram']
    ]
  },
  {
    id: 'capital',
    name: ['العاصمة الإدارية وشرق القاهرة', 'New Capital & East Cairo'],
    cities: [
      ['العاصمة الإدارية الجديدة', 'New Administrative Capital'],
      ['مدينتي والمستقبل سيتي', 'Madinaty & Mostakbal City'],
      ['الشروق وبدر والعبور', 'Shorouk, Badr & Obour']
    ]
  },
  {
    id: 'delta',
    name: ['الدلتا ودمياط', 'Delta & Damietta'],
    cities: [
      ['دمياط الجديدة', 'New Damietta'],
      ['رأس البر ودمياط', 'Ras El Bar & Damietta'],
      ['المنصورة الجديدة والمنصورة', 'New Mansoura & Mansoura'],
      ['طنطا والمحلة والزقازيق', 'Tanta, Mahalla & Zagazig']
    ]
  },
  {
    id: 'alex',
    name: ['الإسكندرية والساحل', 'Alexandria & the North Coast'],
    cities: [
      ['العلمين الجديدة', 'New Alamein'],
      ['الساحل الشمالي', 'North Coast'],
      ['الإسكندرية', 'Alexandria']
    ]
  },
  {
    id: 'canal',
    name: ['مدن القناة وسيناء', 'Canal Cities & Sinai'],
    cities: [
      ['بورسعيد وبورفؤاد', 'Port Said & Port Fouad'],
      ['الإسماعيلية', 'Ismailia'],
      ['السويس والعين السخنة', 'Suez & Ain Sokhna']
    ]
  },
  {
    id: 'redsea',
    name: ['البحر الأحمر', 'Red Sea'],
    cities: [
      ['الغردقة', 'Hurghada'],
      ['الجونة وسهل حشيش', 'El Gouna & Sahl Hasheesh'],
      ['سفاجا ومرسى علم', 'Safaga & Marsa Alam']
    ]
  },
  {
    id: 'upper',
    name: ['الصعيد', 'Upper Egypt'],
    cities: [
      ['أسيوط الجديدة وأسيوط', 'New Assiut & Assiut'],
      ['المنيا الجديدة والمنيا', 'New Minya & Minya'],
      ['سوهاج وقنا', 'Sohag & Qena'],
      ['الأقصر وأسوان', 'Luxor & Aswan']
    ]
  }
];

const UNITS = [
  {id: 'apartment', kind: 'apartment', name: ['شقة سكنية', 'Apartment'], area: 160},
  {id: 'duplex', kind: 'villa', name: ['دوبلكس', 'Duplex'], area: 240},
  {id: 'penthouse', kind: 'villa', name: ['بنتهاوس', 'Penthouse'], area: 220},
  {id: 'townhouse', kind: 'villa', name: ['تاون هاوس', 'Townhouse'], area: 260},
  {id: 'villa', kind: 'villa', name: ['فيلا مستقلة', 'Standalone villa'], area: 320},
  {id: 'chalet', kind: 'apartment', name: ['شاليه / وحدة ساحلية', 'Chalet'], area: 130},
  {id: 'office', kind: 'office', name: ['مكتب إداري', 'Office'], area: 180},
  {id: 'hq', kind: 'office', name: ['مقر شركة', 'Corporate HQ'], area: 300},
  {id: 'clinic', kind: 'clinic', name: ['عيادة / مركز طبي', 'Clinic'], area: 120},
  {id: 'retail', kind: 'retail', name: ['محل / معرض', 'Retail / showroom'], area: 100},
  {id: 'cafe', kind: 'cafe', name: ['مطعم / كافيه', 'Restaurant / café'], area: 140}
];

const CONDITIONS = [
  {id: 'red-brick', mult: 1.22, name: ['على الطوب الأحمر', 'Red brick shell'], hint: ['محارة وحلوق', 'Plaster and frames']},
  {id: 'semi', mult: 1, name: ['نصف تشطيب', 'Semi-finished'], hint: ['محارة وحلوق جاهزة للتشطيب', 'Plaster and frames ready for finishes']},
  {id: 'renovation', mult: 1.38, name: ['تجديد وحدة قائمة', 'Renovation'], hint: ['تكسير وإزالة وتعديل مسارات', 'Demolition and re-routing services']}
];

const FLOORS = [
  {id: 'ground', mult: 1.05, name: ['دور أرضي / بحديقة', 'Ground floor / garden'], hint: ['عزل رطوبة وحماية إضافية', 'Extra damp-proofing']},
  {id: 'typical', mult: 1, name: ['أدوار متكررة', 'Typical floor'], hint: ['تشوين قياسي', 'Standard access']},
  {id: 'roof', mult: 1.07, name: ['دور علوي / سطح المبنى', 'Upper floor / roof'], hint: ['عزل حراري ومائي', 'Thermal and water insulation']}
];

const TIERS = [
  {id: 'standard', rate: 3600, name: ['اقتصادي عملي', 'Practical standard'], tag: ['Standard', 'Standard'], desc: ['خامات مصرية معتمدة، سيراميك فرز أول، دهانات عملية، وتنفيذ هندسي منضبط.', 'Certified local materials, first-grade ceramic, practical paint and disciplined execution.']},
  {id: 'balanced', rate: 5000, name: ['لوكس متوازن', 'Balanced luxe'], tag: ['الأكثر طلباً', 'Most popular'], desc: ['بورسلين فرز أول، دهانات جوتن، جبس بورد بإضاءات مخفية، وتشطيب متكامل.', 'First-grade porcelain, Jotun paint, concealed-lit gypsum ceilings and complete finishing first fix.']},
  {id: 'super', rate: 7200, name: ['سوبر لوكس', 'Super luxe'], tag: ['High-end', 'High-end'], desc: ['بورسلين مستورد، تجاليد بديل رخام وخشب، ألوميتال قطاعات حديثة، وتفاصيل معمارية دقيقة.', 'Imported porcelain, marble and wood-effect cladding, modern aluminium and precise architectural details.']},
  {id: 'vip', rate: 10000, name: ['VIP فاخر', 'VIP luxury'], tag: ['Luxury', 'Luxury'], desc: ['أرضيات رخام طبيعي، تأسيس Smart Home، تكييفات، إضاءات ماجنتيك وتشطيب فندقي.', 'Natural marble, smart-home infrastructure, air conditioning, magnetic lighting and hotel-grade finishes.']}
];

const BIM_LEVELS = [
  {value: 0, name: ['تنفيذ وإشراف فقط', 'Execution & supervision only'], hint: ['بدون تصميم أو نموذج جديد', 'No new design or model'], tag: ['—', '—']},
  {value: 22000, name: ['تصميم 3D + Shop Drawings', '3D design + shop drawings'], hint: ['تصميم ثلاثي الأبعاد ورسومات تنفيذ', '3D design and buildable drawings'], tag: ['LOD 300', 'LOD 300']},
  {value: 45000, name: ['BIM متكامل + Clash Detection', 'Coordinated BIM + clash detection'], hint: ['نموذج واحد يكشف التعارضات', 'One model that catches clashes'], tag: ['LOD 350', 'LOD 350']},
  {value: 75000, name: ['BIM تفصيلي + BOQ + 4D', 'Detailed BIM + BOQ + 4D'], hint: ['تفاصيل وكميات وجدول زمني', 'Details, quantities and schedule'], tag: ['LOD 400', 'LOD 400']}
];

const SOCIAL_FOLLOW = [
  ['instagram', 'Instagram', FaInstagram],
  ['linkedin', 'LinkedIn', FaLinkedinIn],
  ['behance', 'Behance', FaBehance],
  ['facebook', 'Facebook', FaFacebookF],
  ['tiktok', 'TikTok', FaTiktok],
  ['snapchat', 'Snapchat', FaSnapchatGhost]
];

const FLOOR_FINISHES = [
  {id: 'porcelain', name: ['بورسلين فرز أول', 'First-grade porcelain']},
  {id: 'marble', name: ['رخام طبيعي', 'Natural marble']},
  {id: 'parquet', name: ['باركيه HDF', 'HDF parquet']},
  {id: 'ceramic', name: ['سيراميك عالي التحمل', 'Heavy-duty ceramic']},
  {id: 'epoxy', name: ['إيبوكسي / تشطيب تجاري', 'Epoxy / commercial finish']}
];

const WALL_FINISHES = [
  {id: 'paint', name: ['دهان جوتن: سيلر + معجون + طبقتين بلاستيك مطفي', 'Jotun: sealer + putty + two coats matt emulsion']},
  {id: 'paint-decor', name: ['دهان ديكوري (ترافرتين / ستوكو) + طبقة حماية', 'Decorative paint (travertine / stucco) + protective coat']},
  {id: 'paint-acoustic', name: ['دهان + عزل صوتي وحراري للحوائط', 'Paint + acoustic & thermal wall insulation']}
];

// Kitchen & bathroom (wet) walls: tiled/stone only — no paint.
const WET_WALL_FINISHES = [
  {id: 'porcelain', name: ['بورسلين جدران مقاوم للرطوبة', 'Moisture-resistant porcelain walls']},
  {id: 'marble', name: ['رخام جداري', 'Marble walls']},
  {id: 'ceramic', name: ['سيراميك جدران عالي التحمل', 'Heavy-duty ceramic walls']}
];

const ALL_WALL_FINISHES = [...WALL_FINISHES, ...WET_WALL_FINISHES];

function isWetSpace(space) {
  return /مطبخ|kitchen|حمام|bath|تواليت|wc|دورة مياه/i.test((space?.name || []).join(' '));
}

const CEILING_FINISHES = [
  {id: 'gypsum', name: ['جبس بورد + بيت نور + سبوتات LED', 'Gypsum board + cove + LED spots'], hint: ['سقف معلق ببيت نور وإضاءة مخفية وسبوتات.', 'Suspended ceiling with a cove, concealed light and spots.']},
  {id: 'flat', name: ['سقف فلات بدون جبس', 'Flat ceiling without gypsum'], hint: ['سقف مستقيم بسيط، دهان فقط بدون إضاءة مخفية.', 'Simple straight ceiling, paint only, no concealed lighting.']},
  {id: 'magnetic', name: ['ماجنتيك تراك لايت', 'Magnetic track lighting'], hint: ['تراك ماجنتيك مرن مع سبوتات قابلة للتوزيع.', 'Flexible magnetic track with repositionable spots.']},
  {id: 'combo', name: ['فلات + سبوتات + ماجنتيك معًا', 'Flat + spots + magnetic combined'], hint: ['سقف فلات مع سبوتات وماجنتيك في نفس الفراغ.', 'Flat ceiling with both spots and magnetic track in one room.']},
  {id: 'moisture', name: ['جبس مقاوم للرطوبة (مطابخ وحمامات)', 'Moisture-resistant gypsum (kitchens & baths)'], hint: ['ألواح مقاومة للرطوبة مع سبوتات وتهوية.', 'Moisture-resistant boards with spots and ventilation.']}
];

// value = indicative price per linear metre (EGP, before the 15% market markup); whole numbers, no cents.
const KITCHEN_MATERIALS = [
  {value: 0, name: ['بدون تفصيل مطبخ', 'No kitchen units'], detail: ['بدون وحدات مطبخ في المقايسة.', 'No kitchen units in the estimate.']},
  {value: 5200, name: ['كلادينج دابل ألومنيوم', 'Double aluminium cladding'], detail: ['هيكل مقاوم للرطوبة 18 مم، أبواب كلادينج دابل ألومنيوم، تشطيب عملي ضد الرطوبة، أدراج علوية وسفلية وبارزة.', 'Moisture-resistant 18 mm carcass, double aluminium cladding doors, practical damp-proof finish; base, wall and pull-out units.']},
  {value: 7800, name: ['HPL عالي الضغط', 'High-pressure HPL'], detail: ['ألواح HPL مقاومة للحرارة والخدش والرطوبة والبكتيريا، حواف PVC محكمة، سماكة 16–18 مم، هيكل بالوني أو إيطالي، سهلة التنظيف ومتينة مع الاستخدام اليومي.', 'Heat-, scratch-, moisture- and bacteria-resistant HPL, sealed PVC edges, 16–18 mm, honeycomb or European carcass; easy to clean and durable for daily use.']},
  {value: 8500, name: ['بولي لاك + سوفت كلوز', 'PolyLac + soft close'], detail: ['دهان بولي لاك لامع/مطفي، مقاوم للرطوبة، مفصلات سوفت كلوز، أدراج هيدروليك، هيكل 18 مم، حواف مطابقة — تشطيب أرقى من الـ HPL.', 'PolyLac gloss/matt finish, moisture-resistant, soft-close hinges, hydraulic drawers, 18 mm carcass, matched edges — a step above HPL.']},
  {value: 9500, name: ['أكريليك + إكسسوارات أوروبي', 'Acrylic + European hardware'], detail: ['واجهات أكريليك لامعة/مطفية عالية اللمعان، مفصلات سوفت كلوز، مجاري سحب إيطالية، مقابض وزوايا مخصصة، مقاومة للبصمات.', 'High-gloss/matt acrylic fronts, soft-close hinges, Italian runners, custom handles and corner pull-outs, fingerprint-resistant.']},
  {value: 11200, name: ['UV Lak / نانو مات', 'UV Lak / nano matte'], detail: ['تشطيب UV Lak أو نانو مات مقاوم للبصمات والخدش، مفصلات Blum/Hettich، هيكل MDF/بلوك بورد مغلف، ملحقات أوروبية.', 'UV Lak / nano-matte fingerprint- and scratch-resistant finish, Blum/Hettich hinges, veneered MDF/blockboard carcass, European accessories.']},
  {value: 11220, name: ['قشرة خشب طبيعي (Veneer)', 'Natural wood veneer'], detail: ['قشرة خشب طبيعي (بلوط/جوز) بتشطيب لاك شفاف، دفء وشكل فاخر، تحتاج صيانة وتنظيف بمنتج مناسب للخشب، الأعلى سعرًا.', 'Natural wood veneer (oak/walnut) with clear lacquer, warm and luxurious, needs care with wood-safe cleaners; the highest price point.']}
];

// value = indicative add-on price per linear metre (EGP, before the 15% markup).
const KITCHEN_HINGES = [
  {value: 0, name: ['مفصلات عادية (صيني)', 'Standard hinges'], detail: ['مفصلة 110° عادية بسلك بلاستيك، بدون تخميد، أرخص اختيار ومتاحة للميزانية المحدودة.', 'Standard 110° hinge with plastic sleeve, no damping — the cheapest budget choice.']},
  {value: 650, name: ['مفصلات تركي (Turan / Samet)', 'Turkish hinges (Turan / Samet)'], detail: ['مفصلة تركي معدنية بضمان متوسط، تتحمل الاستخدام اليومي، سعر اقتصادي وجودة أفضل من الصيني.', 'Turkish metal hinge with a mid-range warranty; handles daily use and costs more than Chinese but less than European.']},
  {value: 900, name: ['Titus سوفت كلوز', 'Titus soft close'], detail: ['Titus (ماليزيا / تركيا) بتخميد هادي وغلق ناعم، بديل اقتصادي للماركات الأوروبية.', 'Titus (Malaysia/Turkey) with quiet damping and soft close; an economical alternative to European brands.']},
  {value: 1200, name: ['JustTop', 'JustTop'], detail: ['JustTop، مفصلة تجارية معدنية سوفت كلوز، تتحمل الاستخدام العالي وسعرها اقتصادي وجودة أفضل من الصيني.', 'JustTop commercial metal soft-close hinge; handles heavy use at an economical price with better quality than basic Chinese hinges.']},
  {value: 1600, name: ['Hettich سوفت كلوز + مجاري كاملة', 'Hettich soft close + full-extension runners'], detail: ['Hettich الألماني + مجاري سحب كاملة قابلة للفك والتنظيف وأدراج هيدروليك وزوايا/بلا زوايا.', 'German Hettich + full-extension removable runners, hydraulic drawers and corner pull-outs.']},
  {value: 2100, name: ['Blum — أعلى فئة وأعلى سعر', 'Blum — top tier, highest price'], detail: ['Blum النمساوي (Clip Top / Tandembox) أعلى مستوى في السوق: تخميد مضبوط، عمر افتراضي أطول، ضمان أطول، وسعر أعلى من كل البدائل.', 'Austrian Blum (Clip Top / Tandembox), the market top tier: precise damping, longer service life, longer warranty and the highest price of all options.']}
];

const KITCHEN_CEILINGS = [
  {value: 0, rate: 0, name: ['سقف جبس فلات مقاوم للحرارة — مشمول', 'Heat-resistant flat gypsum — included'], detail: ['سقف فلات مقاوم للحرارة والرطوبة ضمن أعمال المطبخ.', 'Flat heat- and moisture-resistant ceiling included in kitchen works.']},
  {value: 'moisture', rate: 180, name: ['جبس مقاوم للرطوبة + سبوتات', 'Moisture-resistant gypsum + spots'], detail: ['ألواح مقاومة للرطوبة مع سبوتات LED وتهوية.', 'Moisture-resistant boards with LED spots and ventilation.']},
  {value: 'magnetic', rate: 420, name: ['ماجنتيك تراك لايت', 'Magnetic track lighting'], detail: ['تراك ماجنتيك فوق الرخام مع إضاءة موجهة.', 'Magnetic track above the counter with directional light.']}
];

// value = indicative price per m² (EGP, before the 15% markup); whole-number rates, no cents.
// Sorted cheapest → most expensive. Stone specifics are called out in each detail:
// thickness, absorption, heat resistance and maintenance.
const COUNTER_MATERIALS = [
  {value: 'none', rate: 0, name: ['بدون كونترتوب إضافي', 'No extra countertop'], detail: ['بدون سطح عمل إضافي في المقايسة.', 'No extra worktop in the estimate.']},
  {value: 'hpl', rate: 3040, name: ['HPL عالي الضغط (اقتصادي)', 'High-pressure HPL (budget)'], detail: ['سطح HPL مضغوط 12 مم على قلب مقاوم للرطوبة، مقاوم للخدش والحرارة المعتدلة، بدون فواصل ظاهرة، سعر اقتصادي لكن الحواف تحتاج عناية.', '12 mm compact HPL on a moisture-resistant core, scratch- and moderate-heat resistant, no visible seams; budget price but the edges need care.']},
  {value: 'granite-eg', rate: 3400, name: ['جرانيت مصري (بلاك أسوان / رمادي)', 'Egyptian granite (Black Aswan / grey)'], detail: ['جرانيت طبيعي مصري (أسود أسوان / بلاك أسوان أو رمادي), سماكة 2–3 سم، حواف مشطوفة أو مقوسة، مقاوم للحرارة والخدش جدًا، امتصاص مياه منخفض (~0.2–0.4%) لكنه مسامي شوية ويحتاج عزل وتلميع كل فترة.', 'Egyptian natural granite (Black Aswan or grey), 2–3 cm, chamfered or bullnose edges; very heat- and scratch-resistant, low water absorption (~0.2–0.4%) but still porous, so it needs sealing and periodic polishing.']},
  {value: 'granite-white', rate: 3400, name: ['جرانيت أبيض', 'White granite'], detail: ['جرانيت أبيض طبيعي مسامي، مش رخام الكالسيت، سماكة 2–3 سم، مصقول، يحتاج عزل لحماية البقع.', 'Natural porous white granite (not calcitic marble), 2–3 cm, polished; needs sealing to protect against stains.']},
  {value: 'granite-red', rate: 3600, name: ['جرانيت أحمر (ريد جرانيت)', 'Red granite'], detail: ['جرانيت أحمر طبيعي من درجات الأحمر الغامق والفاتح، سماكة 2–3 سم، مصقول، مسامي ويحتاج عزل.', 'Natural red granite in dark and light shades, 2–3 cm, polished; porous and needs sealing.']},
  {value: 'granite-green', rate: 3700, name: ['أوبالا (Opala)', 'Opala granite'], detail: ['جرانيت أخضر طبيعي بخلطات بيضاء وسوداء وبنية أو خطوط ملونة (أوبالا), سماكة 2–3 سم، مصقول، يحتاج عزل.', 'Natural green granite with white, black, brown or coloured markings (Opala), 2–3 cm, polished; needs sealing.']},
  {value: 'granite-blue', rate: 3800, name: ['بهاما (Bahama)', 'Bahama granite'], detail: ['جرانيت أزرق طبيعي بخلطات بيضاء أو سوداء أو بقع ملونة، سماكة 2–3 سم، مصقول، يحتاج عزل وتلميع.', 'Natural blue granite with white, black or coloured markings, 2–3 cm, polished; needs sealing and polishing.']},
  {value: 'marble-eg', rate: 4200, name: ['رخام مصري (جلالة / قاش / سيلفيا)', 'Egyptian marble (Galala / Qash / Sylvia)'], detail: ['رخام طبيعي مصري، سماكة 2 سم، تشطيب مصقول أو هوند كاشيفو، حواف مشطوفة، امتصاص مياه أعلى من الجرانيت (~0.5–1%)، بيتأثر بالليمون والخل، ويحتاج عزل ضد البقع ومسح فوري.', 'Egyptian natural marble, 2 cm, polished or honed finish, chamfered edge; higher water absorption than granite (~0.5–1%), sensitive to lemon and vinegar, needs stain sealing and immediate wiping.']},
  {value: 'marble-sahel-salem', rate: 4300, name: ['ساحل سالم (Sahel Salem)', 'Sahel Salem'], detail: ['رخام مصري بقاعدة أبيض بيج وعروق ذهبية/بنية، سماكة 2 سم، مصقول، يحتاج عزل ضد البقع.', 'Egyptian marble with a beige-white base and golden/brown veining, 2 cm, polished; needs stain sealing.']},
  {value: 'marble-bianco', rate: 4400, name: ['بيانكو (Bianco)', 'Bianco'], detail: ['رخام أبيض فاخر بخطوط خفيفة، سماكة 2 سم، مصقول أو هوند، بيتأثر بالليمون والخل، يحتاج عزل وصيانة.', 'Luxury white marble with fine veining, 2 cm, polished or honed; sensitive to acids, needs sealing and care.']},
  {value: 'granite-black-aba', rate: 4500, name: ['بلاك أبا (أسود أبا)', 'Black Aba granite'], detail: ['جرانيت أسود مصري شهير من أبا بحبيبات غامقة ولمعان قوي، سماكة 2–3 سم، مصقول، يحتاج عزل وتلميع.', 'Popular Egyptian black granite from Aba with dark flecks and a strong polish, 2–3 cm; needs sealing and polishing.']},
  {value: 'granite-black-galala', rate: 4500, name: ['بلاك جلالة (أسود الجلالة)', 'Black Galala granite'], detail: ['جرانيت أسود مصري من الجلالة بحبيبات كثيفة، سماكة 2–3 سم، مصقول، مقاوم جدًا للخدش، يحتاج عزل.', 'Egyptian black granite from Galala with dense grain, 2–3 cm, polished; very scratch-resistant, needs sealing.']},
  {value: 'marble-maximus', rate: 4500, name: ['ماكسيموس (Maximus)', 'Maximus'], detail: ['رخام مصري جلالة، شكل أبيض بعروق ذهبية/بنية ناعمة، سماكة 2 سم، مصقول أو هوند، يحتاج عزل ضد البقع.', 'Egyptian Galala marble, white with soft golden or brown veining, 2 cm, polished or honed; needs stain sealing.']},
  {value: 'granite-black-tiger', rate: 4700, name: ['بلاك تايجر (أسود تايجر)', 'Black Tiger granite'], detail: ['جرانيت أسود بعروق بيضاء أو رمادية متتاندفة بشكل خطوط (تايجر), سماكة 2–3 سم، مصقول، مسامي ويحتاج عزل، كثير الطلب في المطابخ.', 'Black granite with white or grey veining in a tiger-stripe pattern, 2–3 cm, polished, porous and needing sealing; popular for kitchens.']},
  {value: 'marble-jura', rate: 4700, name: ['جورا (Jura)', 'Jura'], detail: ['رخام مصري بقاعدة أبيض/كريمي وعروق رمادية وبنية، سماكة 2 سم، تشطيب مصقول، يحتاج عزل.', 'Egyptian marble with a white/cream base and grey and brown veining, 2 cm, polished; needs sealing.']},
  {value: 'granite-imported', rate: 5400, name: ['جرانيت مستورد (دابل بلاك / تان براون)', 'Imported granite (Double Black / Tan Brown)'], detail: ['جرانيت مستورد بألوان ثابتة وحبيبات كثيفة، سماكة 2–3 سم، مصقول، مقاوم للحرارة والخدش والبكتيريا، امتصاص منخفض، ويحتاج عزل دوري. دابل بلاك (Double Black) لون أسود كامل وحبيبات غامقة خفيفة.', 'Imported granite with consistent colour and dense grain, 2–3 cm, polished; heat-, scratch- and bacteria-resistant, low absorption, needs periodic sealing. Double Black is a solid black with subtle dark flecks.']},
  {value: 'galaxy', rate: 5800, name: ['جرانيت جلاكسي', 'Galaxy granite'], detail: ['جرانيت طبيعي جلاكسي، حبيبات داكنة في قاعدة فاتحة، سماكة 2–3 سم، مصقول، من أقوى الخامات للحرارة والخدش، يحتاج عزل وتلميع.', 'Natural Galaxy granite with dark flecks in a light base, 2–3 cm, polished; one of the strongest options for heat and scratches, needs sealing and polishing.']},
  {value: 'corian', rate: 7360, name: ['كوريان صناعي (Solid Surface)', 'Corian solid surface'], detail: ['سطح متصل صناعي (أكريليك + ملء) بدون فواصل، سماكة ~12 مم، قابل للتجليخ وإصلاح الخدوش، مقاوم للبكتيريا، لكنه بيتأثر بالحرارة العالية (حط قاعدة تحت الحلل).', 'Seamless solid surface (acrylic + filler), ~12 mm, sandable with repairable scratches, bacteria-resistant; sensitive to high heat, so use trivets under hot pots.']},
  {value: 'marble-imported', rate: 7800, name: ['رخام مستورد (كارارا / كريما مرمريت)', 'Imported marble (Carrara / Crema Marfil)'], detail: ['رخام طبيعي مستورد، سماكة 2 سم، مصقول أو هوند، عروق وشكل فاخر، امتصاص أعلى من الجرانيت، بيتأثر بالأحماض وبيحتاج عزل قوي وصيانة منتظمة.', 'Imported natural marble, 2 cm, polished or honed; luxurious veining, higher absorption than granite, affected by acids and needs strong sealing and regular care.']},
  {value: 'quartz', rate: 9200, name: ['كوارتز هندسي', 'Engineered quartz'], detail: ['كوارتز معدني ~93% + راتنج، سماكة 2–3 سم، مقاوم للخدش والبقع والحرارة، امتصاص شبه معدوم، تشطيب موحد وألوان ثابتة، من أغلى الخامات الصناعية.', 'Engineered quartz ~93% mineral + resin, 2–3 cm, scratch-, stain- and heat-resistant with near-zero absorption; uniform finish and consistent colour — among the priciest engineered surfaces.']},
  {value: 'onyx', rate: 10800, name: ['أونيكس / ترافرتين طبيعي', 'Onyx / travertine'], detail: ['أونيكس أو ترافرتين طبيعي بشكل شفاف/عروق مميزة، سماكة 2 سم، الأغلى والأفخم، مسامي جدًا وبيحتاج عزل قوي، مناسب أكثر لكونترتوب ديكوري أو حمامات ضيوف مش للاستخدام اليومي العنيف.', 'Natural onyx or travertine with translucency and statement veining, 2 cm; the most expensive and luxurious, but highly porous and needs heavy sealing — best for a decorative counter or guest bathroom, not heavy daily use.']}
];

// Backsplash fills the space between kitchen units.
// These options choose which material covers that gap; area is taken from the kitchen run.
const BACKSPLASH = [
  {value: 'walls', height: 0.25, rate: 0, name: ['من نفس خامة حوائط المطبخ ومشمول ضمن الباقة', 'Matching kitchen wall finish — included in the package'], detail: ['المسافة بين الوحدتين مغطاة بنفس خامة حوائط المطبخ، والتجهيز مشمول ضمن الباقة من غير خامة إضافية.', 'The space between kitchen units is covered in the same finish as the kitchen walls, included in the package with no extra material.']},
  {value: 'counter', height: 0.25, rate: 1, name: ['من نفس خامة الكاونتر توب', 'Matching countertop material'], detail: ['المسافة بين الوحدتين مغطاة بنفس خامة الكاونتر توب المختارة، بنفس اللون والتشطيب لشكل أرقى.', 'The space between kitchen units is covered in the selected countertop material, matching colour and finish.']},
  {value: 'porcelain-120x60', height: 0.6, rate: 2200, name: ['بورسلين 120×60', 'Porcelain 120×60'], detail: ['لوح بورسلين كبير 120×60 يغطي المسافة بين الوحدتين، مقاوم للمياه والبقع وسهل التنظيف.', 'A large-format 120×60 porcelain panel covering the space between kitchen units; water- and stain-resistant and easy to clean.']}
];

const WINDOWS = [
  {value: 0, name: ['مشمول ضمن الباقة', 'Included in the package']},
  {value: 38000, name: ['ألوميتال حديث + زجاج سنجل', 'Modern aluminium + single glass']},
  {value: 62000, name: ['ألوميتال عازل + زجاج دبل', 'Insulated aluminium + double glass']},
  {value: 78000, name: ['UPVC عازل + زجاج دبل', 'UPVC insulated + double glass']}
];

const DOORS = [
  {value: 0, name: ['أبواب قياسية ضمن الباقة', 'Standard doors included']},
  {value: 26000, name: ['WPC / PVC مقاوم للرطوبة', 'Moisture-resistant WPC / PVC']},
  {value: 44000, name: ['قشرة بلوط / دوكو فرن', 'Oak veneer / oven-baked lacquer']}
];

const FURNITURE = [
  {value: 0, name: ['بدون فرش وأثاث', 'No furniture'], detail: ['بدون أثاث في المقايسة.', 'No furniture in the estimate.']},
  {value: 1500, name: ['باقة فرش عملية', 'Practical furniture package'], detail: ['سفرة + كنبة + سرير + دواليب، خامات عملية.', 'Dining set, sofa, bed and wardrobes in practical materials.']},
  {value: 2800, name: ['فرش مودرن / نيو كلاسيك', 'Modern / neo-classic package'], detail: ['كنب مودولار + طاولات + مرايا + قطع مختارة.', 'Modular seating, tables, mirrors and selected pieces.']},
  {value: 4800, name: ['فرش VIP + إضاءة ديكورية', 'VIP furniture + decorative lighting'], detail: ['أثاث فاخر وتفصيل حسب الطلب مع إضاءة ديكورية.', 'Luxury made-to-order furniture with decorative lighting.']}
];

const CURTAINS = [
  {value: 0, name: ['بدون ستائر', 'No curtains'], detail: ['بدون ستائر في المقايسة.', 'No curtains in the estimate.']},
  {value: 20000, name: ['شيفون + بلاك أوت', 'Sheer + blackout'], detail: ['قماش شيفون وبلاك أوت، مجرى عادي، تركيب وتنسيق.', 'Sheer and blackout fabric, standard track, hanging and dressing.']},
  {value: 32000, name: ['ستائر ويفي بمجاري مخفية', 'Wave curtains with concealed tracks'], detail: ['قماش ويفي كثيف، مجاري مخفية داخل الجبس.', 'Dense wave fabric with tracks concealed in the gypsum.']},
  {value: 45000, name: ['رومان + ويفي + شيدر', 'Roman + wave + sheers'], detail: ['ستائر رومان للغرف + ويفي للريسبشن + شيدر خفيف.', 'Roman blinds for rooms, wave drapes for reception, light sheers.']},
  {value: 58000, name: ['ستائر كهربائية سمارت', 'Smart motorised curtains'], detail: ['موتور + ريموت + تكامل مع السمارت، مجاري مخفية.', 'Motor, remote and smart integration with concealed tracks.']}
];

const AC_OPTIONS = [
  {value: 0, name: ['بدون تكييف', 'No AC'], price: 0},
  {value: 1, name: ['تكييف سبليت 1.5 حصان', '1.5 HP split AC'], price: 24000},
  {value: 2, name: ['تكييف سبليت 2.25 حصان', '2.25 HP split AC'], price: 32000},
  {value: 3, name: ['تكييف سبليت 3 حصان', '3 HP split AC'], price: 42000},
  {value: 4, name: ['تكييف مركزي / مخفي', 'Ducted / concealed AC'], price: 60000}
];

const PHONE_COUNTRIES = [
  {code: '+20', name: ['مصر', 'Egypt'], placeholder: '01012345678', flag: '🇪🇬'},
  {code: '+966', name: ['السعودية', 'Saudi Arabia'], placeholder: '0553959269', flag: '🇸🇦'},
  {code: '+971', name: ['الإمارات', 'United Arab Emirates'], placeholder: '0501234567', flag: '🇦🇪'},
  {code: '+974', name: ['قطر', 'Qatar'], placeholder: '55123456', flag: '🇶🇦'},
  {code: '+965', name: ['الكويت', 'Kuwait'], placeholder: '51234567', flag: '🇰🇼'},
  {code: '+973', name: ['البحرين', 'Bahrain'], placeholder: '36001234', flag: '🇧🇭'},
  {code: '+968', name: ['عُمان', 'Oman'], placeholder: '91234567', flag: '🇴🇲'},
  {code: '+962', name: ['الأردن', 'Jordan'], placeholder: '791234567', flag: '🇯🇴'},
  {code: '+964', name: ['العراق', 'Iraq'], placeholder: '7701234567', flag: '🇮🇶'},
  {code: '+1', name: ['الولايات المتحدة / كندا', 'United States / Canada'], placeholder: '2025550123', flag: '🇺🇸'},
  {code: '+44', name: ['المملكة المتحدة', 'United Kingdom'], placeholder: '2012345678', flag: '🇬🇧'}
];

const SPACE_PRESETS = {
  apartment: [
    {name: ['الليفنج والسفرة', 'Living & dining'], area: 50, floor: 'porcelain', wall: 'paint-decor', ceiling: 'gypsum'},
    {name: ['أوضة النوم الرئيسية', 'Master bedroom'], area: 26, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['أوض النوم والأطفال', 'Bedrooms'], area: 36, floor: 'parquet', wall: 'paint', ceiling: 'flat'},
    {name: ['المطبخ', 'Kitchen'], area: 14, floor: 'ceramic', wall: 'paint-wash', ceiling: 'moisture'},
    {name: ['الحمامات', 'Bathrooms'], area: 12, floor: 'porcelain', wall: 'paint-wash', ceiling: 'moisture'}
  ],
  villa: [
    {name: ['الليفنج الرئيسي والسفرة', 'Main living & dining'], area: 70, floor: 'marble', wall: 'paint-decor', ceiling: 'gypsum'},
    {name: ['الأنتريه', 'Guest reception'], area: 30, floor: 'marble', wall: 'paint-decor', ceiling: 'magnetic'},
    {name: ['أوضة النوم الماستر', 'Master suite'], area: 38, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['أوض النوم', 'Bedrooms'], area: 52, floor: 'parquet', wall: 'paint', ceiling: 'flat'},
    {name: ['المطبخ', 'Main kitchen'], area: 20, floor: 'ceramic', wall: 'paint-wash', ceiling: 'moisture'},
    {name: ['الحمامات والتراس', 'Bathrooms & terrace'], area: 26, floor: 'porcelain', wall: 'paint-wash', ceiling: 'moisture'}
  ],
  office: [
    {name: ['الاستقبال', 'Reception & waiting'], area: 30, floor: 'porcelain', wall: 'paint-decor', ceiling: 'magnetic'},
    {name: ['مساحة العمل', 'Open workspace'], area: 80, floor: 'porcelain', wall: 'paint-acoustic', ceiling: 'flat'},
    {name: ['مكتب المدير', 'Management office'], area: 20, floor: 'parquet', wall: 'paint-acoustic', ceiling: 'gypsum'},
    {name: ['قاعة الاجتماعات', 'Meeting room'], area: 20, floor: 'parquet', wall: 'paint-acoustic', ceiling: 'gypsum'},
    {name: ['البانتري والحمامات', 'Pantry & bathrooms'], area: 15, floor: 'ceramic', wall: 'paint-wash', ceiling: 'moisture'}
  ],
  clinic: [
    {name: ['الاستقبال والانتظار', 'Reception & waiting'], area: 24, floor: 'porcelain', wall: 'paint', ceiling: 'gypsum'},
    {name: ['أوضة الكشف', 'Examination room'], area: 16, floor: 'porcelain', wall: 'paint-wash', ceiling: 'moisture'},
    {name: ['أوضة العلاج', 'Treatment room'], area: 20, floor: 'porcelain', wall: 'paint-wash', ceiling: 'moisture'},
    {name: ['مكتب الطبيب', 'Doctor office'], area: 15, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['المعمل والتعقيم', 'Lab & sterilization'], area: 12, floor: 'ceramic', wall: 'paint-wash', ceiling: 'moisture'}
  ],
  retail: [
    {name: ['صالة العرض', 'Display area'], area: 60, floor: 'porcelain', wall: 'paint-decor', ceiling: 'magnetic'},
    {name: ['الكاشير', 'Cashier'], area: 8, floor: 'porcelain', wall: 'paint', ceiling: 'flat'},
    {name: ['المخزن', 'Stock room'], area: 15, floor: 'ceramic', wall: 'paint', ceiling: 'flat'},
    {name: ['أوضة القياس', 'Fitting room'], area: 10, floor: 'parquet', wall: 'paint-decor', ceiling: 'gypsum'}
  ],
  cafe: [
    {name: ['صالة القعدة', 'Seating area'], area: 70, floor: 'porcelain', wall: 'paint-decor', ceiling: 'magnetic'},
    {name: ['الكاونتر', 'Counter'], area: 15, floor: 'porcelain', wall: 'paint-wash', ceiling: 'flat'},
    {name: ['المطبخ', 'Kitchen'], area: 25, floor: 'ceramic', wall: 'paint-wash', ceiling: 'moisture'},
    {name: ['المخزن', 'Storage'], area: 10, floor: 'ceramic', wall: 'paint', ceiling: 'flat'},
    {name: ['الحمامات', 'Bathrooms'], area: 10, floor: 'porcelain', wall: 'paint-wash', ceiling: 'moisture'}
  ]
};

const STEPS = [
  {id: 1, name: ['الموقع والوحدة', 'Location & unit']},
  {id: 2, name: ['مستوى التشطيب', 'Finish level']},
  {id: 3, name: ['تفاصيل الفراغات', 'Spaces']},
  {id: 4, name: ['المطبخ والرخام', 'Kitchen & marble']},
  {id: 5, name: ['الأبواب والفرش', 'Doors & FF&E']},
  {id: 6, name: ['احسب التكلفة', 'Get estimate']}
];

const STEP_COUNT = STEPS.length;
const DRAFT_KEY = 'jedar-calc-draft-v1';
const PRICE_MARKUP = 1.15;

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

let spaceSeed = 100;

function clonePreset(kind) {
  return (SPACE_PRESETS[kind] || SPACE_PRESETS.apartment).map((space) => ({
    ...space,
    id: ++spaceSeed,
    name: [...space.name],
    ac: 0,
    // Kitchen & bathroom (wet) walls are tiled/stone — no paint.
    wall: isWetSpace(space) ? 'porcelain' : (space.wall && !/paint/.test(space.wall) ? space.wall : 'paint')
  }));
}

function OptionSelect({label, value, onChange, options, ar, hint}) {
  return (
    <label className="calc-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}>
        {options.map((option) => (
          <option key={String(option.value)} value={option.value}>{option.name[ar ? 0 : 1]}</option>
        ))}
      </select>
      {hint && <small>{hint}</small>}
    </label>
  );
}

// --- Finishing estimate calculation (customer name and phone are required).

function isValidName(raw) {
  const value = String(raw || '').trim().replace(/\s+/g, ' ');
  return value.length >= 3 && value.length <= 80 && !/\d/.test(value) && /[\p{L}]/u.test(value);
}

// Per-country phone validation. Numbers are checked against the selected country's
// national format; a full international number is accepted when it starts with that
// country's dialing code. Kept conservative: shapes are verified, not reachability.
const COUNTRY_PHONE_RULES = {
  '+20':  {trunk: '0', patterns: [/^1[0125]\d{8}$/, /^[2-9]\d{7,8}$/]},        // Egypt: mobile + landline
  '+966': {trunk: '0', patterns: [/^5\d{8}$/, /^1\d{8}$/, /^8\d{7}$/]},        // Saudi Arabia
  '+971': {trunk: '0', patterns: [/^5[024568]\d{7}$/, /^[2-9]\d{7}$/, /^4\d{7}$/, /^800\d{6,7}$/]}, // UAE
  '+974': {trunk: '0', patterns: [/^[3-9]\d{7}$/, /^2\d{7}$/, /^800\d{5,6}$/]}, // Qatar
  '+965': {trunk: '0', patterns: [/^[24569]\d{7}$/, /^8\d{6}$/, /^1\d{7}$/]},  // Kuwait
  '+973': {trunk: '0', patterns: [/^[1369]\d{7}$/, /^800\d{4}$/, /^9\d{6}$/]}, // Bahrain
  '+968': {trunk: '0', patterns: [/^[2479]\d{7}$/, /^800\d{4,5}$/]},           // Oman
  '+962': {trunk: '0', patterns: [/^7[789]\d{7}$/, /^[2689]\d{7}$/, /^4\d{7}$/]}, // Jordan
  '+964': {trunk: '0', patterns: [/^7[5-9]\d{8}$/, /^[1-9]\d{7}$/, /^8\d{8}$/]}, // Iraq
  '+1':   {trunk: '1', patterns: [/^[2-9]\d{2}[2-9]\d{6}$/]},                  // US / Canada NANP
  '+44':  {trunk: '0', patterns: [/^7\d{9}$/, /^[12]\d{8,9}$/, /^3\d{9}$/]}    // United Kingdom
};

function nationalPhoneDigits(raw, countryCode = '+20') {
  let value = String(raw || '').trim().replace(/[\s().-]/g, '');
  if (!value) return '';
  if (value.startsWith('00')) value = '+' + value.slice(2);
  if (value.startsWith('+')) {
    let intl = value.slice(1);
    const cc = String(countryCode || '').replace(/\D/g, '');
    if (cc && intl.startsWith(cc)) intl = intl.slice(cc.length);
    return intl.replace(/\D/g, '');
  }
  let digits = value.replace(/\D/g, '');
  const rule = COUNTRY_PHONE_RULES[countryCode];
  const trunk = rule?.trunk || '0';
  if (digits.startsWith(trunk)) digits = digits.slice(1);
  return digits;
}

function isValidPhone(raw, countryCode = '+20') {
  const digits = nationalPhoneDigits(raw, countryCode);
  if (!/^\d{6,15}$/.test(digits)) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  const rule = COUNTRY_PHONE_RULES[countryCode];
  if (!rule) return /^\d{7,15}$/.test(digits);
  return rule.patterns.some((pattern) => pattern.test(digits));
}

function composePhone(raw, countryCode = '+20') {
  let value = String(raw || '').trim().replace(/[\s().-]/g, '');
  if (!value) return '';
  if (value.startsWith('+') || value.startsWith('00')) return value;
  if (value.startsWith('0')) value = value.slice(1);
  return `${countryCode}${value}`;
}

export function CalculatorPage({ar}) {
  const i = ar ? 0 : 1;
  const draft = useMemo(readDraft, []);
  const initialUnit = UNITS.find((item) => item.id === draft.unitId) || UNITS[0];
  const initialGov = GOVERNORATES.find((item) => item.id === draft.govId) || GOVERNORATES[0];
  const [step, setStep] = useState(1);
  const [govId, setGovId] = useState(initialGov.id);
  const [cityIndex, setCityIndex] = useState(() => Math.min(Math.max(0, Number(draft.cityIndex) || 0), initialGov.cities.length - 1));
  const [unitId, setUnitId] = useState(initialUnit.id);
  const [conditionId, setConditionId] = useState(draft.conditionId || 'semi');
  const [floorId, setFloorId] = useState(draft.floorId || 'typical');
  const [area, setArea] = useState(draft.area || 160);
  const [tierId, setTierId] = useState(draft.tierId || 'balanced');
  const [bimValue, setBimValue] = useState(typeof draft.bimValue === 'number' ? draft.bimValue : 0);
  const [spaces, setSpaces] = useState(() => {
    const restored = Array.isArray(draft.spaces)
      ? draft.spaces.filter((space) => space && Array.isArray(space.name) && space.name.length === 2)
      : [];
    if (!restored.length) return clonePreset(initialUnit.kind);
    const maxId = restored.reduce((max, space) => Math.max(max, Number(space.id) || 0), 0);
    if (maxId > spaceSeed) spaceSeed = maxId;
    return restored.map((space) => ({...space, ac: Number(space.ac) || 0}));
  });
  const [kitchenMaterial, setKitchenMaterial] = useState(() => KITCHEN_MATERIALS.some((item) => item.value === draft.kitchenMaterial) ? draft.kitchenMaterial : 5200);
  const [kitchenHinges, setKitchenHinges] = useState(typeof draft.kitchenHinges === 'number' ? draft.kitchenHinges : 900);
  const [kitchenMeters, setKitchenMeters] = useState(draft.kitchenMeters ?? '');
  const [counterMeters, setCounterMeters] = useState(draft.counterMeters ?? '');
  const [kitchenCeiling, setKitchenCeiling] = useState(draft.kitchenCeiling ?? 0);
  const [counterMaterial, setCounterMaterial] = useState(() => COUNTER_MATERIALS.some((item) => item.value === draft.counterMaterial) ? draft.counterMaterial : 'hpl');
  const [backsplash, setBacksplash] = useState(() => BACKSPLASH.some((item) => item.value === draft.backsplash) ? draft.backsplash : 'walls');
  const [builtIn, setBuiltIn] = useState(typeof draft.builtIn === 'boolean' ? draft.builtIn : false);
  const [windowSystem, setWindowSystem] = useState(typeof draft.windowSystem === 'number' ? draft.windowSystem : 0);
  const [interiorDoors, setInteriorDoors] = useState(typeof draft.interiorDoors === 'number' ? draft.interiorDoors : 0);
  const [furniturePackage, setFurniturePackage] = useState(() => FURNITURE.some((item) => item.value === draft.furniturePackage) ? draft.furniturePackage : 0);
  const [curtainsPackage, setCurtainsPackage] = useState(typeof draft.curtainsPackage === 'number' ? draft.curtainsPackage : 0);
  const [decorPackage, setDecorPackage] = useState(typeof draft.decorPackage === 'boolean' ? draft.decorPackage : false);
  const [quickFloor, setQuickFloor] = useState('porcelain');
  const [quickWall, setQuickWall] = useState('paint');
  const [quickCeiling, setQuickCeiling] = useState('gypsum');
  const [quickAc, setQuickAc] = useState(0);
  const [hasDraft, setHasDraft] = useState(() => Object.keys(draft).length > 0);
  const [contactsSupported, setContactsSupported] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneCountry, setPhoneCountry] = useState('+20');
  const [fieldErrors, setFieldErrors] = useState({name: '', phone: ''});
  const [status, setStatus] = useState({state: 'idle', message: ''});
  const [report, setReport] = useState(null);
  const [calculated, setCalculated] = useState(false);
  const reportRef = useRef(null);
  const leadIdRef = useRef('');
  const skipDraftRef = useRef(false);
  const firstSaveRef = useRef(true);

  const gov = GOVERNORATES.find((item) => item.id === govId) || GOVERNORATES[0];
  const unit = UNITS.find((item) => item.id === unitId) || UNITS[0];
  const condition = CONDITIONS.find((item) => item.id === conditionId) || CONDITIONS[1];
  const floor = FLOORS.find((item) => item.id === floorId) || FLOORS[1];
  const tier = TIERS.find((item) => item.id === tierId) || TIERS[1];
  const selectedPhoneCountry = PHONE_COUNTRIES.find((country) => country.code === phoneCountry) || PHONE_COUNTRIES[0];

  useEffect(() => {
    setCityIndex(0);
  }, [govId]);

  useEffect(() => {
    if (step === STEP_COUNT) setStatus((current) => current.state === 'error' ? current : {state: 'idle', message: ''});
  }, [step]);

  useEffect(() => {
    setContactsSupported(typeof navigator !== 'undefined' && 'contacts' in navigator && 'ContactsManager' in window);
  }, []);

  // Keep the visitor's choices if they refresh or come back later (no personal data).
  useEffect(() => {
    if (skipDraftRef.current) {
      skipDraftRef.current = false;
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      return;
    }
    if (firstSaveRef.current) {
      firstSaveRef.current = false;
      if (!hasDraft) return;
    }
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        govId, cityIndex, unitId, conditionId, floorId, area, tierId, bimValue, spaces,
        kitchenMaterial, kitchenHinges, kitchenMeters, counterMeters, kitchenCeiling, counterMaterial, backsplash, builtIn,
        windowSystem, interiorDoors, furniturePackage, curtainsPackage, decorPackage
      }));
    } catch {}
  }, [
    govId, cityIndex, unitId, conditionId, floorId, area, tierId, bimValue, spaces,
    kitchenMaterial, kitchenHinges, kitchenMeters, counterMeters, kitchenCeiling, counterMaterial, backsplash, builtIn,
    windowSystem, interiorDoors, furniturePackage, curtainsPackage, decorPackage
  ]);

  function chooseUnit(nextId) {
    const next = UNITS.find((item) => item.id === nextId) || UNITS[0];
    setUnitId(nextId);
    setArea(next.area);
    setSpaces(clonePreset(next.kind));
    setReport(null);
  }

  function updateSpace(id, key, value) {
    setSpaces((current) => current.map((space) => space.id === id ? {...space, [key]: key === 'area' ? Math.max(1, Number(value) || 1) : value} : space));
    setReport(null);
  }

  function addSpace() {
    setSpaces((current) => [...current, {
      id: ++spaceSeed,
      name: [ar ? 'فراغ إضافي' : 'Additional space', ar ? 'Additional space' : 'فراغ إضافي'],
      area: 15,
      floor: 'porcelain',
      wall: 'paint',
      ceiling: 'gypsum',
      ac: 0
    }]);
    setReport(null);
  }

  function removeSpace(id) {
    setSpaces((current) => current.length > 1 ? current.filter((space) => space.id !== id) : current);
    setReport(null);
  }

  function resetSpaces() {
    setSpaces(clonePreset(unit.kind));
    setReport(null);
  }

  // One tap replaces editing 3 dropdowns in every room.
  function applyToAll() {
    setSpaces((current) => current.map((space) => ({
      ...space,
      floor: quickFloor,
      wall: isWetSpace(space) ? 'porcelain' : quickWall,
      ceiling: quickCeiling,
      ac: Number(quickAc) || 0
    })));
    setReport(null);
  }

  function resetAll() {
    const first = UNITS[0];
    setGovId('delta');
    setCityIndex(0);
    setUnitId(first.id);
    setConditionId('semi');
    setFloorId('typical');
    setArea(160);
    setTierId('balanced');
    setBimValue(0);
    setSpaces(clonePreset(first.kind));
    setKitchenMaterial(5200);
    setKitchenHinges(900);
    setKitchenMeters('');
    setCounterMeters('');
    setKitchenCeiling(0);
    setCounterMaterial('hpl');
    setBacksplash('walls');
    setBuiltIn(false);
    setWindowSystem(0);
    setInteriorDoors(0);
    setFurniturePackage(0);
    setCurtainsPackage(0);
    setDecorPackage(false);
    setName('');
    setPhone('');
    setPhoneCountry('+20');
    setFieldErrors({name: '', phone: ''});
    setReport(null);
    setCalculated(false);
    setHasDraft(false);
    skipDraftRef.current = true;
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    goTo(1);
  }

  // Contact Picker API (Chrome on Android): fill name + phone in one tap.
  async function fillFromContacts() {
    try {
      const [contact] = await navigator.contacts.select(['name', 'tel'], {multiple: false});
      if (!contact) return;
      const fullName = contact.name?.[0];
      const number = contact.tel?.[0];
      if (fullName) setName(fullName);
      if (number) {
        const raw = String(number).trim();
        if (raw.startsWith('+')) {
          const match = PHONE_COUNTRIES
            .map((country) => country.code)
            .sort((a, b) => b.length - a.length)
            .find((code) => raw.startsWith(code));
          if (match) {
            setPhoneCountry(match);
            setPhone(raw.slice(match.length).replace(/[\s().-]/g, ''));
          } else {
            setPhone(raw);
          }
        } else {
          setPhone(raw.replace(/[\s().-]/g, ''));
        }
      }
      setFieldErrors({name: '', phone: ''});
    } catch {}
  }

  const activeCounter = COUNTER_MATERIALS.find((item) => item.value === counterMaterial) || COUNTER_MATERIALS.find((item) => item.value === 'hpl') || COUNTER_MATERIALS[0];
  const activeBacksplash = BACKSPLASH.find((item) => item.value === backsplash) || BACKSPLASH[0];
  const activeKitchenCeiling = KITCHEN_CEILINGS.find((item) => item.value === kitchenCeiling) || KITCHEN_CEILINGS[0];

  const totals = useMemo(() => {
    const marbleArea = spaces.filter((space) => space.floor === 'marble').reduce((sum, space) => sum + (Number(space.area) || 0), 0);
    const finishing = area * tier.rate * condition.mult * floor.mult * PRICE_MARKUP;
    const bim = bimValue * PRICE_MARKUP;
    const meters = Math.max(0, Number(kitchenMeters) || 0);
    const kitchenSpace = spaces.find((space) => /مطبخ|kitchen/i.test(space.name.join(' ')));
    const kitchenArea = Number(kitchenSpace?.area) || Math.max(10, meters * 1.8);
    const kitchenCeilingCost = meters > 0 ? activeKitchenCeiling.rate * kitchenArea : 0;
    const marbleMeters = Math.max(0, Number(counterMeters) || 0);
    const counterRun = marbleMeters > 0 ? marbleMeters : meters;
    const counterArea = counterRun * 0.7;
    const counterCost = activeCounter.rate * counterArea;
    const kitchenUnitsCost = (kitchenMaterial + kitchenHinges) * meters;
    const backsplashArea = meters * (activeBacksplash.height || 0);
    const backsplashRate = activeBacksplash.rate === 1 ? activeCounter.rate : (activeBacksplash.rate || 0);
    const backsplashCost = backsplashArea * backsplashRate;
    const kitchen = (kitchenUnitsCost + counterCost + backsplashCost + (builtIn ? 28000 : 0) + kitchenCeilingCost) * PRICE_MARKUP;
    const openings = (windowSystem + interiorDoors) * PRICE_MARKUP;
    const acUnits = spaces
      .map((space) => AC_OPTIONS.find((item) => item.value === Number(space.ac)) || AC_OPTIONS[0])
      .filter((item) => item.price > 0);
    const ac = acUnits.reduce((sum, item) => sum + item.price, 0) * PRICE_MARKUP;
    const ffe = (area * furniturePackage + curtainsPackage + (decorPackage ? 22000 : 0)) * PRICE_MARKUP;
    const grand = finishing + bim + kitchen + openings + ac + ffe;
    return {
      marbleArea,
      finishing,
      bim,
      kitchen,
      kitchenArea,
      kitchenMeters: meters,
      kitchenCeilingCost,
      marbleMeters,
      counterArea,
      counterCost,
      backsplashArea,
      backsplashRate,
      backsplashCost: backsplashCost * PRICE_MARKUP,
      openings,
      ac,
      acUnits,
      ffe,
      grand,
      min: Math.round((grand * 0.92) / 1000) * 1000,
      max: Math.round((grand * 1.08) / 1000) * 1000
    };
  }, [area, tier, condition, floor, spaces, bimValue, kitchenMaterial, kitchenHinges, counterMaterial, backsplash, kitchenMeters, counterMeters, kitchenCeiling, builtIn, windowSystem, interiorDoors, furniturePackage, curtainsPackage, decorPackage, activeCounter.rate, activeBacksplash.height, activeBacksplash.rate, activeKitchenCeiling.rate]);

  // Hide every price until the user presses "احسب التكلفة"; any change re-hides it.
  useEffect(() => { setCalculated(false); setReport(null); }, [
    area, tierId, conditionId, floorId, spaces, bimValue, kitchenMaterial, kitchenHinges, kitchenMeters, counterMeters, kitchenCeiling,
    counterMaterial, backsplash, builtIn, windowSystem, interiorDoors,
    furniturePackage, curtainsPackage, decorPackage
  ]);

  function buildText() {
    const place = `${gov.cities[cityIndex]?.[i] || ''} — ${gov.name[i]}`;
    const lines = [
      ar ? 'طلب حاسبة تشطيب — JEDAR' : 'JEDAR finishing estimate request',
      `${ar ? 'الاسم' : 'Name'}: ${name}`,
      `${ar ? 'الهاتف' : 'Phone'}: ${composePhone(phone, phoneCountry)}`,
      `${ar ? 'الموقع' : 'Location'}: ${place}`,
      `${ar ? 'الوحدة' : 'Unit'}: ${unit.name[i]} — ${area} ${ar ? 'م²' : 'm²'}`,
      `${ar ? 'حالة التسليم' : 'Handover condition'}: ${condition.name[i]}`,
      `${ar ? 'الدور' : 'Floor'}: ${floor.name[i]}`,
      `${ar ? 'مستوى التشطيب' : 'Finish level'}: ${tier.name[i]}`,
      `${ar ? 'BIM / LOD' : 'BIM / LOD'}: ${BIM_LEVELS.find((item) => item.value === bimValue)?.name[i] || '—'}`,
      `${ar ? 'المطبخ' : 'Kitchen'}: ${KITCHEN_MATERIALS.find((item) => item.value === kitchenMaterial)?.name[i] || '—'} · ${KITCHEN_HINGES.find((item) => item.value === kitchenHinges)?.name[i] || '—'}${totals.kitchenMeters > 0 ? ` — ${totals.kitchenMeters} ${ar ? 'م.ط' : 'lm'}` : ''}`,
      `${ar ? 'سقف المطبخ' : 'Kitchen ceiling'}: ${activeKitchenCeiling.name[i]}`,
      `${ar ? 'الكونترتوب' : 'Countertop'}: ${activeCounter.name[i]}${totals.counterArea > 0 ? ` — ≈ ${money(activeCounter.rate * PRICE_MARKUP, ar)} ${ar ? 'ج.م/م²' : 'EGP/m²'} (${money(totals.counterArea, ar)} ${ar ? 'م² تقريبًا' : 'approx. m²'})` : ''}${builtIn ? (ar ? ' + تجهيز أجهزة Built-in' : ' + built-in appliances') : ''}`,
      `${ar ? 'كام متر رخام' : 'Marble metres'}: ${totals.marbleMeters > 0 ? `${totals.marbleMeters} ${ar ? 'م.ط' : 'lm'}` : (ar ? 'حسب متر المطبخ' : 'From kitchen run')}`,
      `${ar ? 'الباك سبلاش (المسافة بين الوحدتين)' : 'Backsplash (space between kitchen units)'}: ${activeBacksplash.name[i]}${totals.backsplashRate > 0 ? ` — ≈ ${money(totals.backsplashRate * PRICE_MARKUP, ar)} ${ar ? 'ج.م/م²' : 'EGP/m²'} (${money(totals.backsplashArea, ar)} ${ar ? 'م² تقريبًا' : 'approx. m²'})` : (ar ? ' — مشمول ضمن الباقة' : ' — included in the package')}`,
      `${ar ? 'الشبابيك' : 'Windows'}: ${WINDOWS.find((item) => item.value === windowSystem)?.name[i] || '—'}`,
      `${ar ? 'الأبواب' : 'Doors'}: ${DOORS.find((item) => item.value === interiorDoors)?.name[i] || '—'}`,
      `${ar ? 'الفرش' : 'Furniture'}: ${FURNITURE.find((item) => item.value === furniturePackage)?.name[i] || '—'}`,
      `${ar ? 'الستائر' : 'Curtains'}: ${CURTAINS.find((item) => item.value === curtainsPackage)?.name[i] || '—'}${decorPackage ? (ar ? ' + ديكور وإكسسوارات' : ' + decor accessories') : ''}`,
      `${ar ? 'التكييف' : 'Air conditioning'}: ${totals.acUnits.length ? totals.acUnits.map((item) => item.name[i]).join(' · ') : (ar ? 'بدون' : 'None')}`,
      `${ar ? 'الفراغات' : 'Spaces'}: ${spaces.map((space) => { const acOption = AC_OPTIONS.find((item) => item.value === Number(space.ac)); return `${space.name[i]} (${FLOOR_FINISHES.find((item) => item.id === space.floor)?.name[i]}, ${ALL_WALL_FINISHES.find((item) => item.id === space.wall)?.name[i]}, ${CEILING_FINISHES.find((item) => item.id === space.ceiling)?.name[i]}${acOption && acOption.price > 0 ? `, ${acOption.name[i]}` : ''})`; }).join(' | ')}`,
      `${ar ? 'التقدير' : 'Estimate'}: ${money(totals.min, ar)} – ${money(totals.max, ar)} ${ar ? 'ج.م' : 'EGP'}`
    ];
    return lines.join('\n');
  }

  async function saveLead() {
    const id = leadIdRef.current || crypto.randomUUID();
    leadIdRef.current = id;
    const text = buildText();
    setStatus({state: 'saving', message: ''});
    try {
      const response = await fetch('/api/requests', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id, type: 'client', text}),
        signal: AbortSignal.timeout(15000)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.id !== id) throw new Error('save failed');
      setStatus({state: 'saved', message: ''});
      return true;
    } catch {
      setStatus({state: 'error', message: ar ? 'لم نتمكن من تأكيد الحفظ في Google Sheets. التقدير ظاهر، ويمكنك إعادة المحاولة أو إرساله على واتساب.' : 'We could not confirm the Google Sheets save. Your estimate is shown — retry or send it on WhatsApp.'});
      return false;
    }
  }

  async function calculate(event) {
    event?.preventDefault();
    const nextErrors = {
      name: isValidName(name) ? '' : (ar ? 'اكتب الاسم بالكامل (3 أحرف على الأقل، بدون أرقام).' : 'Enter your full name (at least 3 letters, no numbers).'),
      phone: isValidPhone(composePhone(phone, phoneCountry), phoneCountry) ? '' : (ar ? `أدخل رقم صحيح للبلد المختار، مثل ${selectedPhoneCountry.placeholder}.` : `Enter a valid number for the selected country, e.g. ${selectedPhoneCountry.placeholder}.`)
    };
    setFieldErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) {
      setStatus({state: 'error', message: ar ? 'الاسم ورقم الهاتف مطلوبان قبل حساب التكلفة.' : 'Name and phone number are required before calculating.'});
      const input = document.querySelector(`.calc-lead input[name="${nextErrors.name ? 'name' : 'phone'}"]`);
      input?.focus();
      return;
    }
    setStatus({state: 'idle', message: ''});
    leadIdRef.current = crypto.randomUUID();
    setReport({...totals, name: name.trim(), phone: composePhone(phone, phoneCountry)});
    setCalculated(true);
    await saveLead();
    window.setTimeout(() => reportRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'}), 80);
  }

  async function sendWhatsApp() {
    const text = buildText();
    const url = `https://wa.me/${company.offices[0].waNumber}?text=${encodeURIComponent(text)}`;
    if (status.state === 'saved') {
      window.open(url, '_blank', 'noopener');
      return;
    }
    const ok = await saveLead();
    if (ok) window.open(url, '_blank', 'noopener');
  }

  function goTo(next) {
    const target = Math.min(STEP_COUNT, Math.max(1, next));
    setStep(target);
    window.setTimeout(() => {
      const panel = document.getElementById('calculator-wizard')?.querySelector('.calc-panel');
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const viewport = window.innerHeight;
      const room = viewport - 170;
      const offset = rect.height < room ? (viewport - rect.height) / 2 - 26 : 96;
      const top = Math.max(0, window.scrollY + rect.top - offset);
      window.scrollTo({top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    }, 70);
  }

  function next() {
    const areaNum = Number(area);
    if (step === 1 && (!Number.isFinite(areaNum) || areaNum < 10 || String(area).trim() === '' || !/^\d+$/.test(String(area).trim()))) {
      setStatus({state: 'error', message: ar ? 'أدخل رقمًا صحيحًا للمساحة (خانتان على الأقل، 10 م² فأكثر).' : 'Enter a valid whole-number area (at least two digits, 10 m² or more).'});
      return;
    }
    setStatus({state: 'idle', message: ''});
    goTo(step + 1);
  }

  const progress = Math.round((step / STEP_COUNT) * 100);
  const activeBim = BIM_LEVELS.find((item) => item.value === bimValue) || BIM_LEVELS[0];
  const visitMessage = [
    ar ? 'أرغب في حجز معاينة مجانية — JEDAR' : 'I would like to book a free inspection — JEDAR',
    `${ar ? 'الاسم' : 'Name'}: ${name.trim() || '—'}`,
    `${ar ? 'الموقع' : 'Location'}: ${gov.cities[cityIndex]?.[i] || ''} — ${gov.name[i]}`,
    `${ar ? 'الوحدة' : 'Unit'}: ${unit.name[i]} — ${area} ${ar ? 'م²' : 'm²'}`,
    `${ar ? 'مستوى التشطيب' : 'Finish level'}: ${tier.name[i]}`,
    report ? `${ar ? 'التقدير' : 'Estimate'}: ${money(report.min, ar)} – ${money(report.max, ar)} ${ar ? 'ج.م' : 'EGP'}` : ''
  ].filter(Boolean).join('\n');
  const visitUrl = `https://wa.me/${company.offices[0].waNumber}?text=${encodeURIComponent(visitMessage)}`;

  return (
    <div className="calc-root" dir={ar ? 'rtl' : 'ltr'} lang={ar ? 'ar' : 'en'}>
      <section className="calc-hero">
        <img src={heroPhoto} alt="" className="calc-hero-img" />
        <div className="wrap calc-hero-inner">
          <div className="calc-hero-copy">
            <h1>{ar ? <>احسب تكلفة التشطيب <em>بنفسك</em></> : <>Estimate your finishing cost <em>yourself</em></>}</h1>
            <p>{ar ? 'ست خطوات قصيرة، والتقدير جاهز بالاختيارات الافتراضية. عدّل بس اللي يهمك — بدون التزام وبدون أسعار مخفية.' : 'Six short steps, and the estimate is ready with sensible defaults. Change only what matters to you — no obligation, no hidden pricing.'}</p>
            <ul className="calc-hero-points">
              <li><FiCheck aria-hidden="true" />{ar ? 'تقدير فوري بعد إدخال الاسم والهاتف' : 'Instant estimate after your name and phone'}</li>
              <li><FiCheck aria-hidden="true" />{ar ? 'كل خطوة بقيم افتراضية جاهزة — عدّل اللي يهمك' : 'Every step starts with sensible defaults — change what matters'}</li>
              <li><FiCheck aria-hidden="true" />{ar ? 'مقايسة قابلة للطباعة أو الإرسال' : 'Printable and shareable breakdown'}</li>
            </ul>
          </div>
          <div className="calc-hero-badge" aria-hidden="true">
            <span>{STEP_COUNT}</span>
            <strong>{ar ? 'خطوات' : 'steps'}</strong>
            <small>{ar ? 'تقدير تشطيب' : 'finishing estimate'}</small>
          </div>
        </div>
      </section>

      <section className="calc-stage" id="calculator-wizard">
        <div className="wrap calc-shell">
        <div className="calc-progress">
          <div className="calc-progress-meta">
            <span>{ar ? 'خطوتك' : 'Step'} <strong>{ar ? `${step} من ${STEP_COUNT}` : `${step} / ${STEP_COUNT}`} — {STEPS[step - 1].name[i]}</strong></span>
            <span>{ar ? 'إنجاز' : 'Progress'} <strong>{progress}%</strong></span>
          </div>
          <div className="calc-progress-track"><i style={{width: `${progress}%`}} /></div>
          <nav className="calc-stepper" aria-label={ar ? 'خطوات الحاسبة' : 'Calculator steps'}>
            {STEPS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`calc-step${step === item.id ? ' is-active' : ''}${item.id < step ? ' is-done' : ''}`}
                aria-current={step === item.id ? 'step' : undefined}
                onClick={() => goTo(item.id)}
              >
                <span>{item.id < step ? <FiCheck aria-hidden="true" /> : item.id}</span>
                <strong>{item.name[i]}</strong>
              </button>
            ))}
          </nav>
        </div>

        <div className="calc-panel">
          {step === 1 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة 1 من ${STEP_COUNT}` : `Step 1 of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'بيانات الموقع والوحدة والمساحة' : 'Location, unit and area'}</h2>
                <p>{ar ? 'حدد المحافظة والمدينة ونوع الوحدة والمساحة. حالة التسليم والدور لهما قيمة افتراضية مناسبة — غيّرهما فقط لو مختلفين.' : 'Choose the governorate, city, unit type and area. Handover condition and floor have sensible defaults — change them only if yours differ.'}</p>
              </header>
              <div className="calc-grid-3">
                <label className="calc-field">
                  <span>{ar ? 'المحافظة / الإقليم' : 'Governorate / region'}</span>
                  <select value={govId} onChange={(event) => setGovId(event.target.value)} aria-label={ar ? 'المحافظة / الإقليم' : 'Governorate / region'}>
                    {GOVERNORATES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}
                  </select>
                </label>
                <label className="calc-field">
                  <span>{ar ? 'المدينة / المنطقة' : 'City / area'}</span>
                  <select value={cityIndex} onChange={(event) => setCityIndex(Number(event.target.value))} aria-label={ar ? 'المدينة / المنطقة' : 'City / area'}>
                    {gov.cities.map((city, index) => <option key={city[1]} value={index}>{city[i]}</option>)}
                  </select>
                </label>
                <label className="calc-field">
                  <span>{ar ? 'تصنيف الوحدة' : 'Unit type'}</span>
                  <select value={unitId} onChange={(event) => chooseUnit(event.target.value)} aria-label={ar ? 'تصنيف الوحدة' : 'Unit type'}>
                    {UNITS.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}
                  </select>
                </label>
              </div>
              <div className="calc-grid-3">
                <OptionSelect ar={ar} label={ar ? 'حالة التسليم' : 'Handover condition'} value={conditionId} onChange={setConditionId}
                  options={CONDITIONS.map((item) => ({value: item.id, name: item.name, hint: item.hint}))} hint={condition.hint[i]} />
                <OptionSelect ar={ar} label={ar ? 'الدور / طبيعة المبنى' : 'Floor / building type'} value={floorId} onChange={setFloorId}
                  options={FLOORS.map((item) => ({value: item.id, name: item.name}))} hint={floor.hint[i]} />
                <label className="calc-field">
                  <span>{ar ? 'إجمالي المساحة التقريبية (م²) *' : 'Approximate total area (m²) *'}</span>
                  <input
                    type="number" inputMode="numeric" name="area" id="calc-area"
                    min={10} step={1} value={area} required
                    aria-label={ar ? 'إجمالي المساحة التقريبية بالمتر المربع' : 'Approximate total area in square metres'}
                    placeholder={ar ? 'مثال: 120' : 'e.g. 120'}
                    aria-describedby="calc-area-hint"
                    onChange={(event) => {setArea(event.target.value); setReport(null);}}
                  />
                  <small id="calc-area-hint">{ar ? 'مثال: 120 — أدخل رقمًا صحيحًا (10 م² فأكثر).' : 'e.g. 120 — enter a whole number (10 m² or more).'}</small>
                </label>
              </div>
              <div className="calc-note"><FiInfo aria-hidden="true" />{ar ? 'المساحة تُستخدم لتقدير التشطيب والفرش؛ يمكنك توزيعها على الفراغات في الخطوة الثالثة.' : 'The area is used for finishes and furniture; you can distribute it across rooms in step three.'}</div>
              {hasDraft && (
                <div className="calc-note calc-draft-note">
                  <FiInfo aria-hidden="true" />
                  <span>{ar ? 'استعدنا اختياراتك السابقة لتوفير وقتك.' : 'We restored your previous choices to save you time.'}</span>
                  <button type="button" className="calc-link" onClick={resetAll}>{ar ? 'ابدأ من جديد' : 'Start over'}</button>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة 2 من ${STEP_COUNT}` : `Step 2 of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'مستوى التشطيب' : 'Finish level'}</h2>
                <p>{ar ? 'اختار مستوى التشطيب اللي يناسبك. BIM / LOD اختياري — أضفه فقط لو محتاج تصميم أو نموذج.' : 'Choose the finish level that suits you. BIM / LOD is optional — add it only if you need design or a model.'}</p>
              </header>
              <div className="calc-subhead"><b>{ar ? 'تفاصيل التشطيب' : 'Finish specification'}</b><small>{ar ? 'السعر لكل م² شامل الخامات والتركيب.' : 'Price per m² including materials and installation.'}</small></div>
              <div className="calc-tier-grid">
                {TIERS.map((item) => (
                  <button key={item.id} type="button" className={`calc-choice${tierId === item.id ? ' is-active' : ''}`} onClick={() => {setTierId(item.id); setReport(null);}}>
                    <span className="calc-choice-top"><b>{item.name[i]}</b><em>{item.tag[i]}</em></span>
                    <span>{item.desc[i]}</span>
                    <i className="calc-choice-check" aria-hidden="true">{tierId === item.id && <FiCheck />}</i>
                  </button>
                ))}
              </div>
              <div className="calc-subhead"><b>BIM / LOD {ar ? '(اختياري)' : '(optional)'}</b><small>{ar ? 'اتركه على «تنفيذ وإشراف فقط» لو مش محتاج تصميم.' : 'Leave it on “Execution & supervision only” if you do not need design.'}</small></div>
              <div className="calc-bim-grid">
                {BIM_LEVELS.map((item) => (
                  <button key={item.value} type="button" className={`calc-bim${bimValue === item.value ? ' is-active' : ''}`} onClick={() => {setBimValue(item.value); setReport(null);}}>
                    <span>{item.tag[i]}</span>
                    <b>{item.name[i]}</b>
                    <small>{item.hint[i]}</small>
                  </button>
                ))}
              </div>
              <div className="calc-note"><FiShield aria-hidden="true" />{ar ? 'الأسعار تقديرية وفق السوق المصري، وتُعتمد بعد المعاينة وحصر الكميات.' : 'Prices are indicative for the Egyptian market and confirmed after a site visit and quantity take-off.'}</div>
            </div>
          )}

          {step === 3 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة 3 من ${STEP_COUNT}` : `Step 3 of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'تشطيبات كل فراغ' : 'Finishes for every room'}</h2>
                <p>{ar ? 'اختر الأرضيات والحوائط والسقف لكل فراغ. المساحات محسوبة من إجمالي مساحة الوحدة في الخطوة الأولى، فلا حاجة لإدخالها مرة أخرى.' : 'Choose the floor, walls and ceiling for each room. Areas come from the unit total in step one, so there is nothing to re-enter.'}</p>
              </header>

                  <div className="calc-quick-apply">
                    <div className="calc-quick-apply-head">
                      <b>{ar ? 'تطبيق سريع على كل الفراغات' : 'Apply to all rooms'}</b>
                      <small>{ar ? 'اختَر مرة واحدة بدل تعديل كل غرفة — الفراغات الرطبة تأخذ بورسلين للحوائط تلقائيًا.' : 'Pick once instead of editing every room — wet rooms get porcelain walls automatically.'}</small>
                    </div>
                    <div className="calc-quick-apply-controls">
                      <label className="calc-field"><span>{ar ? 'الأرضيات' : 'Floor'}</span><select value={quickFloor} onChange={(event) => setQuickFloor(event.target.value)} aria-label={ar ? 'أرضيات كل الفراغات' : 'Floor for all rooms'}>{FLOOR_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'الحوائط' : 'Walls'}</span><select value={quickWall} onChange={(event) => setQuickWall(event.target.value)} aria-label={ar ? 'حوائط كل الفراغات' : 'Walls for all rooms'}>{WALL_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'السقف والإضاءة' : 'Ceiling & lighting'}</span><select value={quickCeiling} onChange={(event) => setQuickCeiling(event.target.value)} aria-label={ar ? 'سقف كل الفراغات' : 'Ceiling for all rooms'}>{CEILING_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'التكييف' : 'Air conditioning'}</span><select value={quickAc} onChange={(event) => setQuickAc(Number(event.target.value))} aria-label={ar ? 'تكييف كل الفراغات' : 'AC for all rooms'}>{AC_OPTIONS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}</option>)}</select></label>
                      <button type="button" className="calc-btn ghost calc-quick-apply-btn" onClick={applyToAll}><FiCheck aria-hidden="true" />{ar ? 'طبّق على الكل' : 'Apply to all'}</button>
                    </div>
                  </div>
              <div className="calc-spaces-bar">
                <div><span>{ar ? 'الفراغات المختارة' : 'Selected rooms'}</span><strong>{spaces.length}</strong><small>{ar ? 'عدّل الأسماء أو أضف فراغًا خاصًا' : 'Rename rooms or add a custom space'}</small></div>
                <div className="calc-spaces-actions">
                  <button type="button" className="calc-btn ghost" onClick={addSpace}><FiPlus aria-hidden="true" />{ar ? 'إضافة فراغ' : 'Add room'}</button>
                  <button type="button" className="calc-btn ghost" onClick={resetSpaces}><FiRefreshCw aria-hidden="true" />{ar ? 'استعادة الافتراضي' : 'Reset'}</button>
                </div>
              </div>
              <div className="calc-spaces">
                {spaces.map((space) => (
                  <article className="calc-space" key={space.id}>
                    <div className="calc-space-head">
                      <input type="text" value={space.name[i]} aria-label={ar ? 'اسم الفراغ' : 'Room name'} onChange={(event) => updateSpace(space.id, 'name', {...space.name, [i]: event.target.value})} />
                      <button type="button" className="calc-icon-btn" aria-label={ar ? 'حذف الفراغ' : 'Remove room'} onClick={() => removeSpace(space.id)} disabled={spaces.length <= 1}><FiTrash2 aria-hidden="true" /></button>
                    </div>
                    <div className="calc-space-grid">
                      <label className="calc-field"><span>{ar ? 'الأرضيات' : 'Floor'}</span><select value={space.floor} onChange={(event) => updateSpace(space.id, 'floor', event.target.value)} aria-label={ar ? 'أرضيات الفراغ' : 'Room floor'}>{FLOOR_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'الحوائط' : 'Walls'}</span><select value={space.wall} onChange={(event) => updateSpace(space.id, 'wall', event.target.value)} aria-label={ar ? 'حوائط الفراغ' : 'Room walls'}>{(isWetSpace(space) ? WET_WALL_FINISHES : WALL_FINISHES).map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select>{isWetSpace(space) && <small>{ar ? 'مطبخ/حمام: بورسلين أو رخام أو سيراميك.' : 'Kitchen/bath: porcelain, marble or ceramic.'}</small>}</label>
                      <label className="calc-field"><span>{ar ? 'السقف والإضاءة' : 'Ceiling & lighting'}</span><select value={space.ceiling} onChange={(event) => updateSpace(space.id, 'ceiling', event.target.value)} aria-label={ar ? 'سقف وإضاءة الفراغ' : 'Room ceiling and lighting'}>{CEILING_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'التكييف' : 'Air conditioning'}</span><select value={Number(space.ac) || 0} onChange={(event) => updateSpace(space.id, 'ac', Number(event.target.value))} aria-label={ar ? 'تكييف الفراغ' : 'Room air conditioning'}>{AC_OPTIONS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}</option>)}</select>{Number(space.ac) > 0 && <small>{ar ? `≈ ${money((AC_OPTIONS.find((item) => item.value === Number(space.ac))?.price || 0) * PRICE_MARKUP, ar)} ج.م` : `≈ ${money((AC_OPTIONS.find((item) => item.value === Number(space.ac))?.price || 0) * PRICE_MARKUP, ar)} EGP`}</small>}</label>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة 4 من ${STEP_COUNT}` : `Step 4 of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'المطبخ والرخام' : 'Kitchen & marble'}</h2>
                <p>{ar ? 'اختار خامة وحدات المطبخ والمفصلات وعدد الأمتار الطولية، وبعدها كونترتوب رخامة المطبخ والباك سبلاش وسقف المطبخ.' : 'Choose the kitchen units, hinges and linear metres, then the kitchen countertop, backsplash and ceiling.'}</p>
              </header>
              <div className="calc-grid-2">
                <div className="calc-subcard">
                  <h3>{ar ? 'وحدات المطبخ' : 'Kitchen units'}</h3>
                  <label className="calc-field">
                    <span>{ar ? 'خامة الوحدات' : 'Unit material'}</span>
                    <select value={kitchenMaterial} onChange={(event) => {setKitchenMaterial(Number(event.target.value)); setReport(null);}} aria-label={ar ? 'خامة وحدات المطبخ' : 'Kitchen unit material'}>{KITCHEN_MATERIALS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}{item.value > 0 ? ` — ≈ ${money(item.value * PRICE_MARKUP, ar)} ${ar ? 'ج.م/م.ط' : 'EGP/lm'}` : ''}</option>)}</select>
                    <small>{KITCHEN_MATERIALS.find((item) => item.value === kitchenMaterial)?.detail[i]}</small>
                  </label>
                  {kitchenMaterial > 0 && <div className="calc-price-line"><b>≈ {money(kitchenMaterial * PRICE_MARKUP, ar)}</b> {ar ? 'ج.م / م.ط تقريبي' : 'EGP / lm approx.'} <span>· {ar ? 'الكلادينج دابل ألومنيوم هو الخامة البديلة' : 'Double aluminium cladding is the baseline'}</span></div>}
                  <OptionSelect ar={ar} label={ar ? 'المفصلات والمجاري' : 'Hinges & runners'} value={kitchenHinges} onChange={(value) => {setKitchenHinges(Number(value)); setReport(null);}} options={KITCHEN_HINGES} />
                  <small className="calc-detail">{KITCHEN_HINGES.find((item) => item.value === kitchenHinges)?.detail[i]}</small>
                  <label className="calc-field">
                    <span>{ar ? 'الأمتار الطولية للمطبخ (م.ط)' : 'Kitchen linear metres (lm)'}</span>
                    <div className="calc-number-row">
                      <input
                        type="number" inputMode="decimal" name="kitchen-meters" min={0} step={0.1}
                        aria-label={ar ? 'الأمتار الطولية للمطبخ' : 'Kitchen linear metres'}
                        value={kitchenMeters}
                        placeholder={ar ? 'اكتب العدد — مثال: 4.5' : 'Type a number — e.g. 4.5'}
                        onChange={(event) => {setKitchenMeters(event.target.value); setReport(null);}}
                      />
                      <b>{ar ? 'م.ط' : 'lm'}</b>
                    </div>
                    <small>{ar ? 'اكتب عدد الأمتار الطولية لوحدات المطبخ يدويًا. اتركه فارغًا إذا لم تكن هناك وحدات مطبخ في المقايسة.' : 'Type the kitchen run in linear metres. Leave it empty if kitchen units are not part of the estimate.'}</small>
                  </label>
                  <label className="calc-field">
                    <span>{ar ? 'كام متر رخام' : 'How many marble metres'}</span>
                    <div className="calc-number-row">
                      <input
                        type="number" inputMode="decimal" name="counter-meters" min={0} step={0.1}
                        aria-label={ar ? 'كام متر رخام' : 'Marble metres'}
                        value={counterMeters}
                        placeholder={ar ? 'مثال: 4.5 — اتركه فارغ يستخدم متر المطبخ' : 'e.g. 4.5 — empty uses kitchen run'}
                        onChange={(event) => {setCounterMeters(event.target.value); setReport(null);}}
                      />
                      <b>{ar ? 'م.ط' : 'lm'}</b>
                    </div>
                    <small>{ar ? 'عدد أمتار الرخام/الجرانيت/الكاونتر توب الطولية. لو تركته فارغ، نستخدم متر المطبخ. السعر للمتر المربع، ونحسب المساحة بمتوسط 0.7 م² لكل متر طولي.' : 'Linear metres of marble/granite/countertop. Empty uses kitchen run. Priced per m²; area is estimated at 0.7 m² per linear metre.'}</small>
                  </label>
                  <OptionSelect ar={ar} label={ar ? 'سقف المطبخ' : 'Kitchen ceiling'} value={kitchenCeiling} onChange={(value) => {setKitchenCeiling(value); setReport(null);}} options={KITCHEN_CEILINGS} />
                  <small className="calc-detail">{activeKitchenCeiling.detail[i]}{calculated && activeKitchenCeiling.rate > 0 ? ` · ≈ ${money(activeKitchenCeiling.rate * PRICE_MARKUP, ar)} ${ar ? 'ج.م/م²' : 'EGP/m²'}` : ''}</small>
                </div>
                <div className="calc-subcard">
                  <h3>{ar ? 'كاونتر توب عادي / رخامة المطبخ' : 'Countertop / kitchen marble'}</h3>
                  <label className="calc-field">
                    <span>{ar ? 'خامة الكاونتر (الرخامة)' : 'Countertop (stone) material'}</span>
                    <select value={counterMaterial} onChange={(event) => {setCounterMaterial(event.target.value); setReport(null);}} aria-label={ar ? 'خامة الكونترتوب' : 'Countertop material'}>{COUNTER_MATERIALS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}{item.rate > 0 ? ` — ≈ ${money(item.rate * PRICE_MARKUP, ar)} ${ar ? 'ج.م/م²' : 'EGP/m²'}` : ''}</option>)}</select>
                    <small>{activeCounter.detail[i]}</small>
                  </label>
                  {activeCounter.rate > 0 && <div className="calc-price-line"><b>≈ {money(activeCounter.rate * PRICE_MARKUP, ar)}</b> {ar ? 'ج.م / م² تقريبي' : 'EGP / m² approx.'} <span>· {money(totals.counterArea, ar)} {ar ? 'م²' : 'm²'}</span></div>}
                  <OptionSelect ar={ar} label={ar ? 'الباك سبلاش (المسافة بين الوحدتين)' : 'Backsplash (space between kitchen units)'} value={backsplash} onChange={(value) => {setBacksplash(value); setReport(null);}} options={BACKSPLASH} />
                  <small className="calc-detail">{activeBacksplash.detail[i]}</small>
                  {activeBacksplash.rate !== 0 && <div className="calc-price-line"><b>≈ {money(totals.backsplashRate * PRICE_MARKUP, ar)}</b> {ar ? 'ج.م / م² تقريبي' : 'EGP / m² approx.'} <span>· {money(totals.backsplashArea, ar)} {ar ? 'م²' : 'm²'}</span></div>}
                  {calculated && (totals.kitchenMeters > 0 || totals.marbleMeters > 0 || builtIn) && <div className="calc-price-line total"><span>{ar ? 'إجمالي المطبخ والكونترتوب' : 'Kitchen & countertop total'}</span><b>{money(totals.kitchen, ar)} {ar ? 'ج.م' : 'EGP'}</b></div>}
                  {!calculated && <div className="calc-note"><FiInfo aria-hidden="true" />{ar ? 'أدخل الأمتار الطولية أعلاه ثم اضغط «احسب التكلفة» لعرض تقدير المطبخ.' : 'Enter the linear metres above, then press “Calculate” to see the kitchen estimate.'}</div>}
                  <label className="calc-check"><input type="checkbox" checked={builtIn} onChange={(event) => {setBuiltIn(event.target.checked); setReport(null);}} /><span>{ar ? 'تجهيز أجهزة Built-in (فرن، مسطح، شفاط، ميكروويف، غسالة أطباق)' : 'Built-in appliance preparation (oven, hob, hood, microwave, dishwasher)'}</span></label>
                </div>
              </div>
              <div className="calc-note"><FiInfo aria-hidden="true" />{ar ? 'أسعار المتر الطولي والمتر المربع تقديرية ومحدثة على السوق المصري، وتشمل التركيب بدون أجهزة كهربائية. تُعتمد بعد المعاينة وحصر الكميات.' : 'Per-metre and per-m² prices are indicative, updated for the Egyptian market, and include installation without appliances. Confirmed after a site survey and quantity take-off.'}</div>
            </div>
          )}

          {step === 5 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة 5 من ${STEP_COUNT}` : `Step 5 of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'الأبواب والشبابيك والفرش' : 'Doors, windows, furniture & curtains'}</h2>
                <p>{ar ? 'اختر أنظمة الألوميتال أو UPVC والأبواب الداخلية وباقة الفرش والستائر.' : 'Choose aluminium or UPVC systems, interior doors, furniture and curtains.'}</p>
              </header>
              <div className="calc-grid-2">
                <div className="calc-subcard">
                  <h3>{ar ? 'الأبواب والشبابيك' : 'Doors & windows'}</h3>
                  <OptionSelect ar={ar} label={ar ? 'قطاعات الشبابيك' : 'Window systems'} value={windowSystem} onChange={(value) => {setWindowSystem(Number(value)); setReport(null);}} options={WINDOWS} />
                  <OptionSelect ar={ar} label={ar ? 'الأبواب الداخلية' : 'Interior doors'} value={interiorDoors} onChange={(value) => {setInteriorDoors(Number(value)); setReport(null);}} options={DOORS} />
                </div>
                <div className="calc-subcard">
                  <h3>{ar ? 'الفرش والستائر' : 'Furniture & curtains'}</h3>
                  <OptionSelect ar={ar} label={ar ? 'باقة الفرش' : 'Furniture package'} value={furniturePackage} onChange={(value) => {setFurniturePackage(Number(value)); setReport(null);}} options={FURNITURE} />
                  <small className="calc-detail">{FURNITURE.find((item) => item.value === furniturePackage)?.detail[i]}</small>
                  {calculated && <div className="calc-price-line"><b>≈ {money(furniturePackage * PRICE_MARKUP, ar)}</b> {ar ? 'ج.م / م² تقريبي' : 'EGP / m² approx.'}</div>}
                  <OptionSelect ar={ar} label={ar ? 'تفاصيل الستائر' : 'Curtain details'} value={curtainsPackage} onChange={(value) => {setCurtainsPackage(Number(value)); setReport(null);}} options={CURTAINS} />
                  <small className="calc-detail">{CURTAINS.find((item) => item.value === curtainsPackage)?.detail[i]}</small>
                  {calculated && curtainsPackage > 0 && <div className="calc-price-line"><span>{ar ? 'تقدير الستائر' : 'Curtain estimate'}</span><b>{money(curtainsPackage, ar)} {ar ? 'ج.م' : 'EGP'}</b></div>}
                  <label className="calc-check"><input type="checkbox" checked={decorPackage} onChange={(event) => {setDecorPackage(event.target.checked); setReport(null);}} /><span>{ar ? 'إضافة إكسسوارات ديكور ولوحات فنية وسجاد' : 'Add decor accessories, artwork and rugs'}</span></label>
                </div>
              </div>
              <div className="calc-note"><FiShield aria-hidden="true" />{ar ? 'مش متأكد من أي اختيار؟ سيبه زي ما هو — كل القيم لها افتراضي واضح وتقدر تعدّلها بعدين.' : 'Not sure about a choice? Leave it as it is — every value has a clear default you can change later.'}</div>
            </div>
          )}

          {step === 6 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? `الخطوة ${STEP_COUNT} من ${STEP_COUNT}` : `Step ${STEP_COUNT} of ${STEP_COUNT}`}</span>
                <h2>{ar ? 'احسب التكلفة الآن' : 'Calculate your cost now'}</h2>
              </header>
              <div className="calc-summary">
                <div><span>{ar ? 'الموقع' : 'Location'}</span><strong>{gov.cities[cityIndex]?.[i]}</strong></div>
                <div><span>{ar ? 'الوحدة' : 'Unit'}</span><strong>{unit.name[i]} · {area} {ar ? 'م²' : 'm²'}</strong></div>
                <div><span>{ar ? 'مستوى التشطيب' : 'Finish level'}</span><strong>{tier.name[i]}</strong></div>
                <div><span>{ar ? 'BIM' : 'BIM'}</span><strong>{activeBim.tag[i]}</strong></div>
              </div>
              <form className="calc-lead" onSubmit={calculate} noValidate>
                {contactsSupported && (
                  <div className="calc-contact-fill">
                    <button type="button" className="calc-btn ghost" onClick={fillFromContacts}><FiUser aria-hidden="true" />{ar ? 'تعبئة الاسم والهاتف من جهات الاتصال' : 'Fill name & phone from contacts'}</button>
                  </div>
                )}
                <label className={`calc-field${fieldErrors.name ? ' is-invalid' : ''}`}>
                  <span>{ar ? 'الاسم بالكامل *' : 'Full name *'}</span>
                  <input
                    type="text" name="name" id="calc-name" autoComplete="name" maxLength={80} minLength={3}
                    autoCapitalize="words" autoCorrect="off" spellCheck={false} enterKeyHint="next" autoFocus
                    aria-label={ar ? 'الاسم بالكامل' : 'Full name'}
                    value={name} placeholder={ar ? 'مثال: م. أحمد محمود' : 'e.g. Ahmed Mahmoud'} required
                    aria-invalid={fieldErrors.name ? 'true' : 'false'}
                    aria-describedby={fieldErrors.name ? 'calc-name-error' : undefined}
                    onChange={(event) => {setName(event.target.value); if (fieldErrors.name) setFieldErrors((current) => ({...current, name: ''}));}}
                  />
                  {fieldErrors.name && <small className="calc-field-error" id="calc-name-error" role="alert">{fieldErrors.name}</small>}
                </label>
                <label className={`calc-field${fieldErrors.phone ? ' is-invalid' : ''}`}>
                  <span>{ar ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}</span>
                  <div className="calc-phone-row">
                    <select
                      name="phone-country" id="calc-phone-country"
                      autoComplete="tel-country-code"
                      aria-label={ar ? 'كود البلد' : 'Country code'}
                      value={phoneCountry}
                      onChange={(event) => {setPhoneCountry(event.target.value); if (fieldErrors.phone) setFieldErrors((current) => ({...current, phone: ''}));}}
                    >
                      {PHONE_COUNTRIES.map((country) => (
                        <option key={country.code + country.name[1]} value={country.code}>
                          {country.flag ? `${country.flag} ` : ''}{country.name[i]} ({country.code})
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel" name="phone" id="calc-phone" autoComplete="tel-national" inputMode="tel" dir="ltr" maxLength={20}
                      enterKeyHint="done"
                      aria-label={ar ? 'رقم الهاتف أو واتساب' : 'Phone or WhatsApp'}
                      value={phone} placeholder={selectedPhoneCountry.placeholder} required
                      aria-invalid={fieldErrors.phone ? 'true' : 'false'}
                      aria-describedby={fieldErrors.phone ? 'calc-phone-error' : undefined}
                      onChange={(event) => {setPhone(event.target.value); if (fieldErrors.phone) setFieldErrors((current) => ({...current, phone: ''}));}}
                    />
                  </div>
                  {fieldErrors.phone && <small className="calc-field-error" id="calc-phone-error" role="alert">{fieldErrors.phone}</small>}
                </label>
                <div className="calc-privacy"><FiShield aria-hidden="true" /><span>{ar ? 'رقمك يُستخدم للتواصل بخصوص هذا التقدير فقط — بدون رسائل إعلانية.' : 'Your number is only used to contact you about this estimate — no marketing messages.'}</span></div>
                <button type="submit" className="calc-btn primary" disabled={status.state === 'saving'}>
                  {status.state === 'saving' ? <FiRefreshCw className="calc-spin" aria-hidden="true" /> : <FiSend aria-hidden="true" />}
                  {status.state === 'saving' ? (ar ? 'جارٍ الحساب…' : 'Calculating…') : (ar ? 'احسب التكلفة الآن' : 'Calculate my estimate')}
                </button>
              </form>
              {status.message && <div className={`calc-status ${status.state}`} role="status">{status.message}</div>}
            </div>
          )}
        </div>

        <div className="calc-dock">
          <div className="calc-dock-meta">
            <span>{ar ? 'الخطوة' : 'Step'} <strong>{ar ? `${step} من ${STEP_COUNT}` : `${step} / ${STEP_COUNT}`}</strong></span>
            <span><FiMapPin aria-hidden="true" />{gov.cities[cityIndex]?.[i]}</span>
            <span>{area} {ar ? 'م²' : 'm²'}</span>
          </div>
          <div className="calc-dock-actions">
            <button type="button" className="calc-btn ghost" onClick={() => goTo(step - 1)} disabled={step === 1}><FiArrowLeft className="flip-rtl" aria-hidden="true" />{ar ? 'السابق' : 'Back'}</button>
            {step < STEP_COUNT ? <button type="button" className="calc-btn primary" onClick={next}>{ar ? 'التالي' : 'Next'}<FiArrowRight className="flip-rtl" aria-hidden="true" /></button> : <button type="button" className="calc-btn primary" onClick={() => document.querySelector('.calc-lead')?.requestSubmit()}><FiCheck aria-hidden="true" />{ar ? 'احسب التكلفة' : 'Calculate'}</button>}
          </div>
        </div>
        </div>
      </section>

      {report && (
        <section className="wrap calc-report" ref={reportRef} id="calculator-report">
          <div className="calc-print-watermark" aria-hidden="true"><img src={logo} alt="" /></div>
          <div className="calc-report-hero">
            <div>
              <span>{ar ? 'المقايسة التقديرية — JEDAR' : 'Indicative estimate — JEDAR'}</span>
              <h2>{money(report.min, ar)} – {money(report.max, ar)} <small>{ar ? 'ج.م' : 'EGP'}</small></h2>
              <p>{report.name} · {report.phone} · {gov.cities[cityIndex]?.[i]} · {unit.name[i]} {area} {ar ? 'م²' : 'm²'}</p>
              <p className="calc-per-sqm">{ar ? 'سعر المتر المربع التقريبي للتشطيب الكامل' : 'Approx. rate per m² for the full finishing scope'}: <bdi dir="ltr">≈ {money(report.grand / (Number(area) || 1), ar)} {ar ? 'ج.م / م²' : 'EGP / m²'}</bdi></p>
            </div>
            <div className="calc-report-actions">
              <button type="button" className="calc-btn ghost" onClick={() => goTo(1)}><FiEdit3 aria-hidden="true" />{ar ? 'تعديل الاختيارات' : 'Edit choices'}</button>
              <button type="button" className="calc-btn ghost" onClick={() => window.print()}><FiPrinter aria-hidden="true" />{ar ? 'طباعة / PDF' : 'Print / PDF'}</button>
              <button type="button" className="calc-btn whatsapp" onClick={sendWhatsApp}><FaWhatsapp aria-hidden="true" />{ar ? 'إرسال واتساب' : 'Send on WhatsApp'}</button>
            </div>
          </div>
          {status.state === 'error' && <div className="calc-status error" role="status">{status.message} <button type="button" className="calc-link" onClick={saveLead}>{ar ? 'إعادة المحاولة' : 'Retry'}</button></div>}
          <div className="calc-table-wrap">
            <table>
              <thead><tr><th>{ar ? 'البند' : 'Item'}</th><th>{ar ? 'التفاصيل' : 'Details'}</th><th>{ar ? 'التقدير' : 'Estimate'}</th></tr></thead>
              <tbody>
                <tr><td><strong>{ar ? 'التشطيب المعماري' : 'Architectural finishes'}</strong></td><td>{tier.name[i]} · {condition.name[i]} · {floor.name[i]}</td><td>{money(report.finishing, ar)}</td></tr>
                <tr><td><strong>{ar ? 'BIM / التصميم' : 'BIM / design'}</strong></td><td>{activeBim.name[i]}</td><td>{report.bim ? money(report.bim, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
                <tr><td><strong>{ar ? 'المطبخ والكونترتوب' : 'Kitchen & countertop'}</strong></td><td>{KITCHEN_MATERIALS.find((item) => item.value === kitchenMaterial)?.name[i]} · {KITCHEN_HINGES.find((item) => item.value === kitchenHinges)?.name[i]}{report.kitchenMeters > 0 ? ` · ${report.kitchenMeters} ${ar ? 'م.ط' : 'lm'}` : ''}{report.marbleMeters > 0 ? ` · ${ar ? 'كام متر رخام' : 'marble metres'} ${report.marbleMeters}` : ''} · {activeCounter.name[i]} · {activeBacksplash.name[i]} · {activeKitchenCeiling.name[i]}</td><td>{report.kitchen ? money(report.kitchen, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
                <tr><td><strong>{ar ? 'الأبواب والشبابيك' : 'Doors & windows'}</strong></td><td>{WINDOWS.find((item) => item.value === windowSystem)?.name[i]} · {DOORS.find((item) => item.value === interiorDoors)?.name[i]}</td><td>{report.openings ? money(report.openings, ar) : (ar ? 'ضمن الباقة' : 'Included')}</td></tr>
                <tr><td><strong>{ar ? 'التكييف' : 'Air conditioning'}</strong></td><td>{report.acUnits?.length ? Object.entries(report.acUnits.reduce((map, item) => { map[item.name[i]] = (map[item.name[i]] || 0) + 1; return map; }, {})).map(([name, count]) => count > 1 ? `${name} × ${count}` : name).join(' · ') : (ar ? 'غير مضاف' : 'Not included')}</td><td>{report.ac ? money(report.ac, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
                <tr><td><strong>{ar ? 'الفرش والستائر' : 'Furniture & curtains'}</strong></td><td>{FURNITURE.find((item) => item.value === furniturePackage)?.name[i]} · {CURTAINS.find((item) => item.value === curtainsPackage)?.name[i]}</td><td>{report.ffe ? money(report.ffe, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="calc-report-title">{ar ? 'تفصيل الفراغات' : 'Room-by-room breakdown'}</h3>
          <div className="calc-table-wrap">
            <table>
              <thead><tr><th>{ar ? 'الفراغ' : 'Room'}</th><th>{ar ? 'الأرضيات' : 'Floor'}</th><th>{ar ? 'الحوائط' : 'Walls'}</th><th>{ar ? 'السقف' : 'Ceiling'}</th><th>{ar ? 'التكييف' : 'AC'}</th></tr></thead>
              <tbody>{spaces.map((space) => <tr key={space.id}><td><strong>{space.name[i]}</strong></td><td>{FLOOR_FINISHES.find((item) => item.id === space.floor)?.name[i]}</td><td>{ALL_WALL_FINISHES.find((item) => item.id === space.wall)?.name[i]}</td><td>{CEILING_FINISHES.find((item) => item.id === space.ceiling)?.name[i]}</td><td>{AC_OPTIONS.find((item) => item.value === Number(space.ac))?.name[i] || AC_OPTIONS[0].name[i]}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="calc-follow-card">
            <div className="calc-follow-copy">
              <span className="kicker">{ar ? 'خطوتك التالية' : 'Your next step'}</span>
              <h3>{ar ? 'خلّي التقدير يتحوّل لمشروع حقيقي' : 'Turn this estimate into a real project'}</h3>
              <p>{ar ? 'تابع أعمالنا على السوشيال ميديا، أو احجز معاينة مجانية مع فريق جدار لمراجعة التفاصيل وحصر الكميات على الطبيعة.' : 'Follow our work on social media, or book a free inspection with the Jedar team to review the details and take off quantities on site.'}</p>
            </div>
            <div className="calc-follow-side">
              <div className="calc-social-follow">
                <span>{ar ? 'تابعنا' : 'Follow us'}</span>
                <div className="calc-socials">
                  {SOCIAL_FOLLOW.map(([key, label, Icon]) => (
                    <a key={key} href={company.links[key]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <Icon aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
              <a className="calc-btn primary calc-visit-btn" href={visitUrl} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" />
                {ar ? 'احجز معاينة مجانية' : 'Book a free inspection'}
              </a>
            </div>
          </div>
          <p className="calc-disclaimer">{ar ? '* الأسعار استرشادية وفق السوق المصري، وتُعتمد المقايسة النهائية بعد المعاينة الهندسية وحصر الكميات. لا تشمل رسوم التراخيص أو أعمال البنية التحتية خارج الوحدة.' : '* Indicative Egyptian-market pricing. The final estimate is confirmed after a site survey and quantity take-off. It excludes permits and infrastructure works outside the unit.'}</p>

          <div className="calc-print-sheet" aria-hidden="true">
            <div className="calc-print-inner">
              <span className="calc-print-kicker">JEDAR · {ar ? 'مقايسة تشطيب' : 'Finishing estimate'}</span>
              <h2>{ar ? 'شكرًا لثقتك في جدار' : 'Thank you for choosing Jedar'}</h2>
              <p>{ar ? 'تم تسجيل طلبك. هذه صفحة مراجعة سريعة لما يحدث بعد كده، وبيانات التواصل مع مكاتبنا.' : 'Your request is saved. This page is a quick review of what happens next, with our office contact details.'}</p>
              <div className="calc-print-rate">
                <strong><bdi dir="ltr">≈ {money(report.grand / (Number(area) || 1), ar)} {ar ? 'ج.م / م²' : 'EGP / m²'}</bdi></strong>
                <span>{ar ? 'سعر المتر المربع التقريبي للتشطيب الكامل' : 'Approx. rate per m² for the full finishing scope'}</span>
              </div>
              <ol className="calc-print-steps">
                <li><b>{ar ? 'مراجعة المقايسة' : 'Estimate review'}</b><span>{ar ? 'فريق جدار يراجع اختياراتك والمساحات قبل أي التزام.' : 'The Jedar team reviews your choices and areas before any commitment.'}</span></li>
                <li><b>{ar ? 'زيارة الموقع' : 'Site visit'}</b><span>{ar ? 'نعاين الوحدة على الطبيعة ونثبت حدود العمل والكميات.' : 'We inspect the unit, confirm the scope and take off quantities.'}</span></li>
                <li><b>{ar ? 'عرض السعر النهائي' : 'Final proposal'}</b><span>{ar ? 'تستلم مقايسة تفصيلية وجدول زمني قبل بدء التنفيذ.' : 'You receive a detailed quote and programme before work starts.'}</span></li>
              </ol>
              <div className="calc-print-offices">
                {company.offices.map((office) => (
                  <div key={office.id}>
                    <b>{office.name[i]}</b>
                    <span>{office.address[i]}</span>
                    <a href={`tel:${office.phone}`} dir="ltr">{office.phone}</a>
                  </div>
                ))}
              </div>
            </div>
            <footer className="calc-print-footer">
              <div className="calc-print-footer-brand"><img src={logo} alt="JEDAR" className="calc-print-logo" /></div>
              <div className="calc-print-footer-copy">
                <strong>JEDAR</strong>
                <span>{ar ? 'للإنشاءات والعمارة' : 'Construction & Architecture'}</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <span>www.jedar-arch.com</span>
              </div>
              <div className="calc-print-footer-phones">
                {company.offices.map((office) => <a key={office.id} href={`tel:${office.phone}`} dir="ltr">{office.phone}</a>)}
              </div>
            </footer>
          </div>
        </section>
      )}
    </div>
  );
}
