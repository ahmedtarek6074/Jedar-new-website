import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  FiArrowLeft, FiArrowRight, FiCheck, FiChevronRight, FiInfo, FiMapPin,
  FiMinus, FiPlus, FiPrinter, FiRefreshCw, FiSend, FiShield, FiTrash2
} from 'react-icons/fi';
import {FaWhatsapp} from 'react-icons/fa';
import company from './company.json';
import heroPhoto from './assets/janna-cairo-wide.jpg';
import './calculator.css';

const money = (value, ar) => new Intl.NumberFormat(ar ? 'ar-EG' : 'en-EG', {maximumFractionDigits: 0}).format(Math.max(0, Math.round(value || 0)));

const GOVERNORATES = [
  {
    id: 'cairo',
    name: ['القاهرة الكبرى', 'Greater Cairo'],
    cities: [
      ['التجمع الخامس والقاهرة الجديدة', 'Fifth Settlement & New Cairo'],
      ['الشيخ زايد و6 أكتوبر', 'Sheikh Zayed & 6th of October'],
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
  {id: 'red-brick', mult: 1.22, name: ['على الطوب الأحمر', 'Red brick shell'], hint: ['تأسيس كهرباء وسباكة ومحارة وحلوق', 'Electrical, plumbing, plaster and frames']},
  {id: 'semi', mult: 1, name: ['نصف تشطيب', 'Semi-finished'], hint: ['محارة وحلوق جاهزة للتشطيب', 'Plaster and frames ready for finishes']},
  {id: 'renovation', mult: 1.38, name: ['تجديد وحدة قائمة', 'Renovation'], hint: ['تكسير وإزالة وتعديل مسارات', 'Demolition and re-routing services']}
];

const FLOORS = [
  {id: 'ground', mult: 1.05, name: ['دور أرضي / بحديقة', 'Ground floor / garden'], hint: ['عزل رطوبة وحماية إضافية', 'Extra damp-proofing']},
  {id: 'typical', mult: 1, name: ['أدوار متكررة', 'Typical floor'], hint: ['تشوين قياسي', 'Standard access']},
  {id: 'roof', mult: 1.07, name: ['دور عليا / روف', 'Upper floor / roof'], hint: ['عزل حراري ومائي', 'Thermal and water insulation']}
];

const TIERS = [
  {id: 'standard', rate: 3800, name: ['اقتصادي عملي', 'Practical standard'], tag: ['Standard', 'Standard'], desc: ['خامات مصرية معتمدة، سيراميك فرز أول، دهانات عملية، وتنفيذ هندسي منضبط.', 'Certified local materials, first-grade porcelain, practical paint and disciplined execution.']},
  {id: 'balanced', rate: 5500, name: ['لوكس متوازن', 'Balanced luxe'], tag: ['الأكثر طلباً', 'Most popular'], desc: ['بورسلين فرز أول، دهانات جوتن، جبس بورد بإضاءات مخفية، وتأسيس كهرباء وسباكة متكامل.', 'First-grade porcelain, Jotun paint, concealed-lit gypsum ceilings and complete MEP first fix.']},
  {id: 'super', rate: 8200, name: ['سوبر لوكس', 'Super luxe'], tag: ['High-end', 'High-end'], desc: ['بورسلين مستورد، تجاليد بديل رخام وخشب، ألوميتال قطاعات حديثة، وتفاصيل معمارية دقيقة.', 'Imported porcelain, marble and wood-effect cladding, modern aluminium and precise architectural details.']},
  {id: 'vip', rate: 12500, name: ['VIP فاخر', 'VIP luxury'], tag: ['Luxury', 'Luxury'], desc: ['أرضيات رخام طبيعي، تأسيس Smart Home، تكييفات، إضاءات ماجنتيك وتشطيب فندقي.', 'Natural marble, smart-home infrastructure, air conditioning, magnetic lighting and hotel-grade finishes.']}
];

const BIM_LEVELS = [
  {value: 0, name: ['تنفيذ وإشراف فقط', 'Execution & supervision only'], hint: ['بدون نموذج BIM جديد', 'No new BIM model'], tag: ['—', '—']},
  {value: 22000, name: ['تصميم 3D + Shop Drawings', '3D design + shop drawings'], hint: ['LOD 300', 'LOD 300'], tag: ['LOD 300', 'LOD 300']},
  {value: 45000, name: ['BIM متكامل + Clash Detection', 'Coordinated BIM + clash detection'], hint: ['LOD 350', 'LOD 350'], tag: ['LOD 350', 'LOD 350']},
  {value: 75000, name: ['BIM تفصيلي + BOQ + 4D', 'Detailed BIM + BOQ + 4D'], hint: ['LOD 400', 'LOD 400'], tag: ['LOD 400', 'LOD 400']}
];

const FLOOR_FINISHES = [
  {id: 'porcelain', name: ['بورسلين فرز أول', 'First-grade porcelain']},
  {id: 'marble', name: ['رخام طبيعي', 'Natural marble'], extra: 2450},
  {id: 'parquet', name: ['باركيه HDF', 'HDF parquet']},
  {id: 'ceramic', name: ['سيراميك عالي التحمل', 'Heavy-duty ceramic']},
  {id: 'epoxy', name: ['إيبوكسي / تشطيب تجاري', 'Epoxy / commercial finish']}
];

const WALL_FINISHES = [
  {id: 'paint', name: ['دهانات جوتن / سيلر ومعجون', 'Jotun paint / sealer and putty']},
  {id: 'cladding', name: ['دهانات + بديل رخام / خشب', 'Paint + marble / wood-effect cladding']},
  {id: 'acoustic', name: ['عزل صوتي وحراري + دهانات', 'Acoustic and thermal insulation + paint']},
  {id: 'tiles', name: ['تكسيات بورسلين / سيراميك', 'Porcelain / ceramic wall tiles']}
];

const CEILING_FINISHES = [
  {id: 'gypsum', name: ['جبس بورد بيت نور + سبوتات LED', 'Gypsum ceiling + LED spots']},
  {id: 'flat', name: ['سقف فلات + إنارة مخفية', 'Flat ceiling + concealed lighting']},
  {id: 'magnetic', name: ['ماجنتيك تراك لايت', 'Magnetic track lighting']},
  {id: 'moisture', name: ['سقف مقاوم للرطوبة', 'Moisture-resistant ceiling']}
];

const KITCHEN_MATERIALS = [
  {value: 0, name: ['بدون تفصيل مطبخ', 'No kitchen units']},
  {value: 6200, name: ['كلادينج ألومنيوم', 'Aluminium cladding']},
  {value: 8500, name: ['HPL عالي الضغط', 'High-pressure HPL']},
  {value: 10800, name: ['بولي لاك + سوفت كلوز', 'PolyLac + soft close']},
  {value: 13200, name: ['أكريليك + إكسسوارات أوروبي', 'Acrylic + European hardware']},
  {value: 15800, name: ['UV Lak / نانو مات', 'UV Lak / nano matte']}
];

const COUNTER_MATERIALS = [
  {value: 0, name: ['بدون كونترتوب إضافي', 'No extra countertop']},
  {value: 2900, name: ['جرانيت مصري فاخر', 'Premium Egyptian granite']},
  {value: 3900, name: ['رخام طبيعي مصري', 'Egyptian natural marble']},
  {value: 5300, name: ['جرانيت مستورد', 'Imported granite']},
  {value: 7600, name: ['رخام مستورد / كوارتز', 'Imported marble / quartz']}
];

const WINDOWS = [
  {value: 0, name: ['مشمول ضمن الباقة', 'Included in the package']},
  {value: 38000, name: ['ألوميتال حديث + زجاج سنجل', 'Modern aluminium + single glass']},
  {value: 62000, name: ['ألوميتال عازل + زجاج دبل', 'Insulated aluminium + double glass']},
  {value: 78000, name: ['UPVC عازل + زجاج دبل', 'UPVC insulated + double glass']}
];

const SHUTTERS = [
  {value: 0, name: ['بدون شاتر', 'No shutters']},
  {value: 24000, name: ['شاتر ألومنيوم يدوي', 'Manual aluminium shutters']},
  {value: 42000, name: ['شاتر عازل بموتور', 'Insulated motorised shutters']},
  {value: 58000, name: ['شاتر سمارت', 'Smart shutters']}
];

const DOORS = [
  {value: 0, name: ['أبواب قياسية ضمن الباقة', 'Standard doors included']},
  {value: 26000, name: ['WPC / PVC مقاوم للرطوبة', 'Moisture-resistant WPC / PVC']},
  {value: 44000, name: ['قشرة أرو / دوكو فرن', 'Oak veneer / oven-baked lacquer']}
];

const FURNITURE = [
  {value: 0, name: ['بدون فرش وأثاث', 'No furniture']},
  {value: 1800, name: ['باقة فرش عملية', 'Practical furniture package']},
  {value: 3200, name: ['فرش مودرن / نيو كلاسيك', 'Modern / neo-classic package']},
  {value: 5500, name: ['فرش VIP + إضاءة ديكورية', 'VIP furniture + decorative lighting']}
];

const CURTAINS = [
  {value: 0, name: ['بدون ستائر', 'No curtains']},
  {value: 18000, name: ['شيفون + بلاك أوت', 'Sheer + blackout']},
  {value: 29000, name: ['ستائر ويفي بمجاري مخفية', 'Wave curtains with concealed tracks']},
  {value: 46000, name: ['ستائر كهربائية سمارت', 'Smart motorised curtains']}
];

const SPACE_PRESETS = {
  apartment: [
    {name: ['الريسبشن والطعام', 'Living & dining'], area: 50, floor: 'porcelain', wall: 'cladding', ceiling: 'gypsum'},
    {name: ['غرفة النوم الرئيسية', 'Master bedroom'], area: 26, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['غرف النوم والأطفال', 'Bedrooms'], area: 36, floor: 'parquet', wall: 'paint', ceiling: 'flat'},
    {name: ['المطبخ', 'Kitchen'], area: 14, floor: 'ceramic', wall: 'tiles', ceiling: 'moisture'},
    {name: ['الحمامات', 'Bathrooms'], area: 12, floor: 'porcelain', wall: 'tiles', ceiling: 'moisture'}
  ],
  villa: [
    {name: ['الريسبشن الرئيسي والسفرة', 'Main living & dining'], area: 70, floor: 'marble', wall: 'cladding', ceiling: 'gypsum'},
    {name: ['مجلس الضيوف', 'Guest majlis'], area: 30, floor: 'marble', wall: 'cladding', ceiling: 'magnetic'},
    {name: ['جناح الماستر', 'Master suite'], area: 38, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['غرف النوم', 'Bedrooms'], area: 52, floor: 'parquet', wall: 'paint', ceiling: 'flat'},
    {name: ['المطبخ الرئيسي', 'Main kitchen'], area: 20, floor: 'ceramic', wall: 'tiles', ceiling: 'moisture'},
    {name: ['الحمامات والتراس', 'Bathrooms & terrace'], area: 26, floor: 'porcelain', wall: 'tiles', ceiling: 'moisture'}
  ],
  office: [
    {name: ['الاستقبال والانتظار', 'Reception & waiting'], area: 30, floor: 'porcelain', wall: 'cladding', ceiling: 'magnetic'},
    {name: ['مساحة العمل المفتوحة', 'Open workspace'], area: 80, floor: 'porcelain', wall: 'acoustic', ceiling: 'flat'},
    {name: ['غرفة الإدارة', 'Management office'], area: 20, floor: 'parquet', wall: 'acoustic', ceiling: 'gypsum'},
    {name: ['غرفة الاجتماعات', 'Meeting room'], area: 20, floor: 'parquet', wall: 'acoustic', ceiling: 'gypsum'},
    {name: ['البانتري ودورات المياه', 'Pantry & bathrooms'], area: 15, floor: 'ceramic', wall: 'tiles', ceiling: 'moisture'}
  ],
  clinic: [
    {name: ['الاستقبال والانتظار', 'Reception & waiting'], area: 24, floor: 'porcelain', wall: 'paint', ceiling: 'gypsum'},
    {name: ['غرفة الكشف', 'Examination room'], area: 16, floor: 'porcelain', wall: 'tiles', ceiling: 'moisture'},
    {name: ['غرفة العلاج', 'Treatment room'], area: 20, floor: 'porcelain', wall: 'tiles', ceiling: 'moisture'},
    {name: ['مكتب الطبيب', 'Doctor office'], area: 15, floor: 'parquet', wall: 'paint', ceiling: 'gypsum'},
    {name: ['المعمل والتعقيم', 'Lab & sterilization'], area: 12, floor: 'ceramic', wall: 'tiles', ceiling: 'moisture'}
  ],
  retail: [
    {name: ['صالة العرض', 'Display area'], area: 60, floor: 'porcelain', wall: 'cladding', ceiling: 'magnetic'},
    {name: ['الكاشير', 'Cashier'], area: 8, floor: 'porcelain', wall: 'paint', ceiling: 'flat'},
    {name: ['المخزن', 'Stock room'], area: 15, floor: 'ceramic', wall: 'paint', ceiling: 'flat'},
    {name: ['غرفة القياس', 'Fitting room'], area: 10, floor: 'parquet', wall: 'cladding', ceiling: 'gypsum'}
  ],
  cafe: [
    {name: ['صالة الجلوس', 'Seating area'], area: 70, floor: 'porcelain', wall: 'cladding', ceiling: 'magnetic'},
    {name: ['الكاونتر', 'Counter'], area: 15, floor: 'porcelain', wall: 'tiles', ceiling: 'flat'},
    {name: ['المطبخ', 'Kitchen'], area: 25, floor: 'ceramic', wall: 'tiles', ceiling: 'moisture'},
    {name: ['المخزن', 'Storage'], area: 10, floor: 'ceramic', wall: 'paint', ceiling: 'flat'},
    {name: ['دورات المياه', 'Bathrooms'], area: 10, floor: 'porcelain', wall: 'tiles', ceiling: 'moisture'}
  ]
};

const STEPS = [
  {id: 1, name: ['الموقع والوحدة', 'Location & unit']},
  {id: 2, name: ['الباقة و BIM', 'Package & BIM']},
  {id: 3, name: ['تفاصيل الفراغات', 'Spaces']},
  {id: 4, name: ['المطبخ والرخام', 'Kitchen & marble']},
  {id: 5, name: ['الأبواب والفرش', 'Doors & FF&E']},
  {id: 6, name: ['احسب التكلفة', 'Get estimate']}
];

let spaceSeed = 100;

function clonePreset(kind) {
  return (SPACE_PRESETS[kind] || SPACE_PRESETS.apartment).map((space) => ({
    ...space,
    id: ++spaceSeed,
    name: [...space.name]
  }));
}

function OptionSelect({label, value, onChange, options, ar, hint}) {
  return (
    <label className="calc-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={String(option.value)} value={option.value}>{option.name[ar ? 0 : 1]}</option>
        ))}
      </select>
      {hint && <small>{hint}</small>}
    </label>
  );
}

function RangeField({label, value, min, max, step = 1, unit, onChange}) {
  return (
    <label className="calc-field">
      <span>{label}</span>
      <div className="calc-range">
        <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
        <input type="number" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
        <b>{unit}</b>
      </div>
    </label>
  );
}

// --- Lead validation: the estimate is only calculated and sent when both pass.
function normalizePhone(raw) {
  let digits = String(raw || '').replace(/[\s().-]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  else if (digits.startsWith('00')) digits = digits.slice(2);
  return digits;
}

function isValidName(raw) {
  const value = String(raw || '').trim().replace(/\s+/g, ' ');
  return value.length >= 3 && value.length <= 80 && !/\d/.test(value) && /[\p{L}]/u.test(value);
}

function isValidPhone(raw) {
  const digits = normalizePhone(raw);
  if (!/^\d{8,15}$/.test(digits)) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  if (/^01[0125]\d{8}$/.test(digits)) return true;   // Egyptian mobile: 010/011/012/015 + 8 digits
  if (/^201[0125]\d{8}$/.test(digits)) return true;  // +20 Egyptian mobile
  if (/^0[2-9]\d{7,8}$/.test(digits)) return true;   // Egyptian landline
  if (/^[1-9]\d{7,14}$/.test(digits)) return true;   // international number
  return false;
}

export function CalculatorPage({ar}) {
  const i = ar ? 0 : 1;
  const [step, setStep] = useState(1);
  const [govId, setGovId] = useState('delta');
  const [cityIndex, setCityIndex] = useState(0);
  const [unitId, setUnitId] = useState('apartment');
  const [conditionId, setConditionId] = useState('semi');
  const [floorId, setFloorId] = useState('typical');
  const [area, setArea] = useState(160);
  const [tierId, setTierId] = useState('balanced');
  const [bimValue, setBimValue] = useState(22000);
  const [spaces, setSpaces] = useState(() => clonePreset('apartment'));
  const [kitchenMaterial, setKitchenMaterial] = useState(10800);
  const [kitchenMeters, setKitchenMeters] = useState(5);
  const [counterMaterial, setCounterMaterial] = useState(5300);
  const [builtIn, setBuiltIn] = useState(false);
  const [windowSystem, setWindowSystem] = useState(62000);
  const [shutterSystem, setShutterSystem] = useState(0);
  const [interiorDoors, setInteriorDoors] = useState(0);
  const [furniturePackage, setFurniturePackage] = useState(0);
  const [curtainsPackage, setCurtainsPackage] = useState(0);
  const [decorPackage, setDecorPackage] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fieldErrors, setFieldErrors] = useState({name: '', phone: ''});
  const [status, setStatus] = useState({state: 'idle', message: ''});
  const [report, setReport] = useState(null);
  const [savedUrl, setSavedUrl] = useState('');
  const reportRef = useRef(null);
  const leadIdRef = useRef('');

  const gov = GOVERNORATES.find((item) => item.id === govId) || GOVERNORATES[0];
  const unit = UNITS.find((item) => item.id === unitId) || UNITS[0];
  const condition = CONDITIONS.find((item) => item.id === conditionId) || CONDITIONS[1];
  const floor = FLOORS.find((item) => item.id === floorId) || FLOORS[1];
  const tier = TIERS.find((item) => item.id === tierId) || TIERS[1];

  useEffect(() => {
    setCityIndex(0);
  }, [govId]);

  useEffect(() => {
    if (step === 6) setStatus((current) => current.state === 'error' ? current : {state: 'idle', message: ''});
  }, [step]);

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
      ceiling: 'gypsum'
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

  const totals = useMemo(() => {
    const marbleArea = spaces.filter((space) => space.floor === 'marble').reduce((sum, space) => sum + (Number(space.area) || 0), 0);
    const finishing = area * tier.rate * condition.mult * floor.mult + marbleArea * 2450;
    const bim = bimValue;
    const kitchen = (kitchenMaterial + counterMaterial) * kitchenMeters + (builtIn ? 28000 : 0);
    const openings = windowSystem + shutterSystem + interiorDoors;
    const ffe = area * furniturePackage + curtainsPackage + (decorPackage ? 22000 : 0);
    const grand = finishing + bim + kitchen + openings + ffe;
    return {
      marbleArea,
      finishing,
      bim,
      kitchen,
      openings,
      ffe,
      grand,
      min: Math.round((grand * 0.92) / 1000) * 1000,
      max: Math.round((grand * 1.08) / 1000) * 1000
    };
  }, [area, tier, condition, floor, spaces, bimValue, kitchenMaterial, counterMaterial, kitchenMeters, builtIn, windowSystem, shutterSystem, interiorDoors, furniturePackage, curtainsPackage, decorPackage]);

  const spacesTotal = spaces.reduce((sum, space) => sum + (Number(space.area) || 0), 0);

  function buildText() {
    const place = `${gov.cities[cityIndex]?.[i] || ''} — ${gov.name[i]}`;
    const lines = [
      ar ? 'طلب حاسبة تشطيب — JEDAR' : 'JEDAR finishing estimate request',
      `${ar ? 'الاسم' : 'Name'}: ${name}`,
      `${ar ? 'الهاتف' : 'Phone'}: ${phone}`,
      `${ar ? 'الموقع' : 'Location'}: ${place}`,
      `${ar ? 'الوحدة' : 'Unit'}: ${unit.name[i]} — ${area} ${ar ? 'م²' : 'm²'}`,
      `${ar ? 'حالة التسليم' : 'Condition'}: ${condition.name[i]}`,
      `${ar ? 'الدور' : 'Floor'}: ${floor.name[i]}`,
      `${ar ? 'الباقة' : 'Package'}: ${tier.name[i]}`,
      `${ar ? 'BIM / LOD' : 'BIM / LOD'}: ${BIM_LEVELS.find((item) => item.value === bimValue)?.name[i] || '—'}`,
      `${ar ? 'المطبخ' : 'Kitchen'}: ${KITCHEN_MATERIALS.find((item) => item.value === kitchenMaterial)?.name[i] || '—'} — ${kitchenMeters} ${ar ? 'م.ط' : 'lm'}`,
      `${ar ? 'الكونترتوب' : 'Countertop'}: ${COUNTER_MATERIALS.find((item) => item.value === counterMaterial)?.name[i] || '—'}${builtIn ? (ar ? ' + تجهيز أجهزة Built-in' : ' + built-in appliances') : ''}`,
      `${ar ? 'الشبابيك' : 'Windows'}: ${WINDOWS.find((item) => item.value === windowSystem)?.name[i] || '—'}`,
      `${ar ? 'الشاتر' : 'Shutters'}: ${SHUTTERS.find((item) => item.value === shutterSystem)?.name[i] || '—'}`,
      `${ar ? 'الأبواب' : 'Doors'}: ${DOORS.find((item) => item.value === interiorDoors)?.name[i] || '—'}`,
      `${ar ? 'الفرش' : 'Furniture'}: ${FURNITURE.find((item) => item.value === furniturePackage)?.name[i] || '—'}`,
      `${ar ? 'الستائر' : 'Curtains'}: ${CURTAINS.find((item) => item.value === curtainsPackage)?.name[i] || '—'}${decorPackage ? (ar ? ' + ديكور وإكسسوارات' : ' + decor accessories') : ''}`,
      `${ar ? 'الفراغات' : 'Spaces'}: ${spaces.map((space) => `${space.name[i]} (${space.area}${ar ? 'م²' : 'm²'}: ${FLOOR_FINISHES.find((item) => item.id === space.floor)?.name[i]}, ${WALL_FINISHES.find((item) => item.id === space.wall)?.name[i]}, ${CEILING_FINISHES.find((item) => item.id === space.ceiling)?.name[i]})`).join(' | ')}`,
      `${ar ? 'التقدير' : 'Estimate'}: ${money(totals.min, ar)} – ${money(totals.max, ar)} ${ar ? 'ج.م' : 'EGP'}`
    ];
    return lines.join('\n');
  }

  async function saveLead() {
    const id = leadIdRef.current || crypto.randomUUID();
    leadIdRef.current = id;
    const text = buildText();
    setStatus({state: 'saving', message: ar ? 'جارٍ تسجيل الطلب في Google Sheets…' : 'Saving your request to Google Sheets…'});
    try {
      const response = await fetch('/api/requests', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id, type: 'client', text}),
        signal: AbortSignal.timeout(15000)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.id !== id) throw new Error('save failed');
      setStatus({state: 'saved', message: ar ? 'تم تسجيل طلبك. التقدير ظاهر أدناه ويمكنك إرساله على واتساب أو طباعته.' : 'Your request is saved. Your estimate is below — send it on WhatsApp or print it.'});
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
      phone: isValidPhone(phone) ? '' : (ar ? 'أدخل رقم موبايل صحيح مثل 01012345678 أو +201012345678.' : 'Enter a valid mobile number, e.g. 01012345678 or +201012345678.')
    };
    setFieldErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) {
      setStatus({state: 'error', message: ar ? 'راجع الاسم ورقم الهاتف قبل حساب التكلفة — لن يُسجَّل الطلب قبل صحتهما.' : 'Check your name and phone number before calculating — the request is not saved until both are valid.'});
      const input = document.querySelector(`.calc-lead input[name="${nextErrors.name ? 'name' : 'phone'}"]`);
      input?.focus();
      return;
    }
    setStatus({state: 'idle', message: ''});
    leadIdRef.current = crypto.randomUUID();
    setReport({...totals, name: name.trim(), phone: phone.trim()});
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
    const target = Math.min(6, Math.max(1, next));
    setStep(target);
    document.getElementById('calculator-wizard')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  function next() {
    if (step === 1 && (!area || area < 20)) {
      setStatus({state: 'error', message: ar ? 'أدخل مساحة صحيحة للوحدة.' : 'Enter a valid unit area.'});
      return;
    }
    setStatus({state: 'idle', message: ''});
    goTo(step + 1);
  }

  const progress = Math.round((step / 6) * 100);
  const activeBim = BIM_LEVELS.find((item) => item.value === bimValue) || BIM_LEVELS[0];

  return (
    <>
      <section className="calc-hero">
        <img src={heroPhoto} alt="" className="calc-hero-img" />
        <div className="wrap calc-hero-inner">
          <div className="calc-hero-copy">
            <span className="kicker kicker-light">{ar ? 'أداة جدار التفاعلية' : 'Jedar interactive tool'}</span>
            <h1>{ar ? <>احسب تكلفة التشطيب <em>بنفسك</em></> : <>Estimate your finishing cost <em>yourself</em></>}</h1>
            <p>{ar ? 'ستة خطوات سريعة تحوّل اختياراتك في الخامات والفراغات والمطبخ إلى مقايسة تقديرية واضحة — بدون التزام وبدون أسعار مخفية.' : 'Six quick steps turn your choices for finishes, spaces and kitchen into a clear indicative estimate — no obligation, no hidden pricing.'}</p>
            <ul className="calc-hero-points">
              <li><FiCheck aria-hidden="true" />{ar ? 'تقدير فوري بعد إدخال الاسم والهاتف' : 'Instant estimate after your name and phone'}</li>
              <li><FiCheck aria-hidden="true" />{ar ? 'مقايسة قابلة للطباعة أو الإرسال' : 'Printable and shareable breakdown'}</li>
              <li><FiCheck aria-hidden="true" />{ar ? 'فريق جدار يراجع التفاصيل معك' : 'A Jedar engineer reviews it with you'}</li>
            </ul>
          </div>
          <div className="calc-hero-badge" aria-hidden="true">
            <span>6</span>
            <strong>{ar ? 'خطوات' : 'steps'}</strong>
            <small>{ar ? 'تقدير تشطيب' : 'finishing estimate'}</small>
          </div>
        </div>
      </section>

      <section className="wrap calc-shell" id="calculator-wizard">
        <div className="calc-progress">
          <div className="calc-progress-meta">
            <span>{ar ? 'إنجاز الخطوات' : 'Progress'} <strong>{progress}%</strong></span>
            <span>{ar ? 'الخطوة الحالية' : 'Current step'} <strong>{step} / 6 — {STEPS[step - 1].name[i]}</strong></span>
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
                <span>{ar ? 'الخطوة 1 من 6' : 'Step 1 of 6'}</span>
                <h2>{ar ? 'بيانات الموقع والوحدة والمساحة' : 'Location, unit and area'}</h2>
                <p>{ar ? 'حدد المحافظة والمدينة ونوع الوحدة وحالة التسليم والدور والمساحة التقريبية.' : 'Choose the governorate, city, unit type, handover condition, floor and approximate area.'}</p>
              </header>
              <div className="calc-grid-3">
                <label className="calc-field">
                  <span>{ar ? 'المحافظة / الإقليم' : 'Governorate / region'}</span>
                  <select value={govId} onChange={(event) => setGovId(event.target.value)}>
                    {GOVERNORATES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}
                  </select>
                </label>
                <label className="calc-field">
                  <span>{ar ? 'المدينة / المنطقة' : 'City / area'}</span>
                  <select value={cityIndex} onChange={(event) => setCityIndex(Number(event.target.value))}>
                    {gov.cities.map((city, index) => <option key={city[1]} value={index}>{city[i]}</option>)}
                  </select>
                </label>
                <label className="calc-field">
                  <span>{ar ? 'تصنيف الوحدة' : 'Unit type'}</span>
                  <select value={unitId} onChange={(event) => chooseUnit(event.target.value)}>
                    {UNITS.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}
                  </select>
                </label>
              </div>
              <div className="calc-grid-3">
                <OptionSelect ar={ar} label={ar ? 'حالة التسليم' : 'Handover condition'} value={conditionId} onChange={setConditionId}
                  options={CONDITIONS.map((item) => ({value: item.id, name: item.name, hint: item.hint}))} hint={condition.hint[i]} />
                <OptionSelect ar={ar} label={ar ? 'الدور / طبيعة المبنى' : 'Floor / building type'} value={floorId} onChange={setFloorId}
                  options={FLOORS.map((item) => ({value: item.id, name: item.name}))} hint={floor.hint[i]} />
                <RangeField label={ar ? 'إجمالي المساحة التقريبية' : 'Approximate total area'} value={area} min={30} max={1500} step={5} unit={ar ? 'م²' : 'm²'} onChange={(value) => {setArea(Math.max(30, value)); setReport(null);}} />
              </div>
              <div className="calc-note"><FiInfo aria-hidden="true" />{ar ? 'المساحة تُستخدم لتقدير التشطيب والفرش؛ يمكنك توزيعها على الفراغات في الخطوة الثالثة.' : 'The area is used for finishes and furniture; you can distribute it across rooms in step three.'}</div>
            </div>
          )}

          {step === 2 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? 'الخطوة 2 من 6' : 'Step 2 of 6'}</span>
                <h2>{ar ? 'مستوى الباقة وخدمات التصميم و BIM' : 'Package level and BIM scope'}</h2>
                <p>{ar ? 'اختر مستوى الخامات والتنفيذ، ثم نطاق التصميم والنمذجة الهندسية.' : 'Choose the materials and execution level, then the design and BIM scope.'}</p>
              </header>
              <div className="calc-tier-grid">
                {TIERS.map((item) => (
                  <button key={item.id} type="button" className={`calc-choice${tierId === item.id ? ' is-active' : ''}`} onClick={() => {setTierId(item.id); setReport(null);}}>
                    <span className="calc-choice-top"><b>{item.name[i]}</b><em>{item.tag[i]}</em></span>
                    <span>{item.desc[i]}</span>
                    <i className="calc-choice-check" aria-hidden="true">{tierId === item.id && <FiCheck />}</i>
                  </button>
                ))}
              </div>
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
                <span>{ar ? 'الخطوة 3 من 6' : 'Step 3 of 6'}</span>
                <h2>{ar ? 'تخصيص الفراغات والتشطيبات' : 'Customize rooms and finishes'}</h2>
                <p>{ar ? 'عدّل مساحات الفراغات واختر الأرضيات والحوائط والسقف لكل فراغ.' : 'Adjust each room area and choose its floor, walls and ceiling.'}</p>
              </header>
              <div className="calc-spaces-bar">
                <div><span>{ar ? 'مجموع مساحات الفراغات' : 'Total room area'}</span><strong>{money(spacesTotal, ar)} {ar ? 'م²' : 'm²'}</strong><small>{ar ? `من أصل ${area} م² للوحدة` : `of ${area} m² unit area`}</small></div>
                <div className="calc-spaces-actions">
                  <button type="button" className="calc-btn ghost" onClick={addSpace}><FiPlus aria-hidden="true" />{ar ? 'إضافة فراغ' : 'Add room'}</button>
                  <button type="button" className="calc-btn ghost" onClick={resetSpaces}><FiRefreshCw aria-hidden="true" />{ar ? 'استعادة الافتراضي' : 'Reset'}</button>
                </div>
              </div>
              {spacesTotal > area * 1.15 && <div className="calc-warn"><FiInfo aria-hidden="true" />{ar ? 'مجموع الفراغات أكبر من مساحة الوحدة. راجع المساحات أو عدّل مساحة الوحدة في الخطوة الأولى.' : 'Room areas exceed the unit area. Review the rooms or adjust the unit area in step one.'}</div>}
              <div className="calc-spaces">
                {spaces.map((space) => (
                  <article className="calc-space" key={space.id}>
                    <div className="calc-space-head">
                      <input type="text" value={space.name[i]} aria-label={ar ? 'اسم الفراغ' : 'Room name'} onChange={(event) => updateSpace(space.id, 'name', {...space.name, [i]: event.target.value})} />
                      <button type="button" className="calc-icon-btn" aria-label={ar ? 'حذف الفراغ' : 'Remove room'} onClick={() => removeSpace(space.id)} disabled={spaces.length <= 1}><FiTrash2 aria-hidden="true" /></button>
                    </div>
                    <div className="calc-space-grid">
                      <label className="calc-field"><span>{ar ? 'المساحة (م²)' : 'Area (m²)'}</span><input type="number" min="1" max="2000" value={space.area} onChange={(event) => updateSpace(space.id, 'area', event.target.value)} /></label>
                      <label className="calc-field"><span>{ar ? 'الأرضيات' : 'Floor'}</span><select value={space.floor} onChange={(event) => updateSpace(space.id, 'floor', event.target.value)}>{FLOOR_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'الحوائط' : 'Walls'}</span><select value={space.wall} onChange={(event) => updateSpace(space.id, 'wall', event.target.value)}>{WALL_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                      <label className="calc-field"><span>{ar ? 'السقف والإضاءة' : 'Ceiling & lighting'}</span><select value={space.ceiling} onChange={(event) => updateSpace(space.id, 'ceiling', event.target.value)}>{CEILING_FINISHES.map((item) => <option key={item.id} value={item.id}>{item.name[i]}</option>)}</select></label>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? 'الخطوة 4 من 6' : 'Step 4 of 6'}</span>
                <h2>{ar ? 'المطبخ والرخام والكونترتوب' : 'Kitchen, marble and countertops'}</h2>
                <p>{ar ? 'حساب وحدات المطبخ والكونترتوب بالمتر الطولي بخامات مقاومة للرطوبة والحرارة.' : 'Price kitchen units and countertops by linear metre with moisture- and heat-resistant materials.'}</p>
              </header>
              <div className="calc-grid-2">
                <div className="calc-subcard">
                  <h3>{ar ? 'وحدات المطبخ' : 'Kitchen units'}</h3>
                  <label className="calc-field"><span>{ar ? 'خامة الوحدات' : 'Unit material'}</span><select value={kitchenMaterial} onChange={(event) => {setKitchenMaterial(Number(event.target.value)); setReport(null);}}>{KITCHEN_MATERIALS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}</option>)}</select></label>
                  <RangeField label={ar ? 'عدد الأمتار الطولية' : 'Linear metres'} value={kitchenMeters} min={0} max={20} step={0.5} unit={ar ? 'م.ط' : 'lm'} onChange={(value) => {setKitchenMeters(Math.max(0, value)); setReport(null);}} />
                </div>
                <div className="calc-subcard">
                  <h3>{ar ? 'الرخام والجرانيت' : 'Marble & granite'}</h3>
                  <label className="calc-field"><span>{ar ? 'سطح العمل (Countertop)' : 'Countertop material'}</span><select value={counterMaterial} onChange={(event) => {setCounterMaterial(Number(event.target.value)); setReport(null);}}>{COUNTER_MATERIALS.map((item) => <option key={item.value} value={item.value}>{item.name[i]}</option>)}</select></label>
                  <label className="calc-check"><input type="checkbox" checked={builtIn} onChange={(event) => {setBuiltIn(event.target.checked); setReport(null);}} /><span>{ar ? 'تجهيز أجهزة Built-in (فرن، مسطح، شفاط، ميكروويف، غسالة أطباق)' : 'Built-in appliance preparation (oven, hob, hood, microwave, dishwasher)'}</span></label>
                </div>
              </div>
              <div className="calc-note"><FiInfo aria-hidden="true" />{ar ? 'المطبخ يُحسب بالمتر الطولي، والكونترتوب يُضاف بنفس عدد الأمتار. بدون مطابخ خشبية تقليدية.' : 'Kitchen units are priced per linear metre; the countertop uses the same length. No traditional timber carcasses.'}</div>
            </div>
          )}

          {step === 5 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? 'الخطوة 5 من 6' : 'Step 5 of 6'}</span>
                <h2>{ar ? 'الأبواب والشبابيك والشاتر والفرش' : 'Doors, windows, shutters and FF&E'}</h2>
                <p>{ar ? 'اختر أنظمة الألوميتال أو UPVC والشاتر والأبواب الداخلية وباقة الفرش والستائر.' : 'Choose aluminium or UPVC systems, shutters, interior doors, furniture and curtains.'}</p>
              </header>
              <div className="calc-grid-2">
                <div className="calc-subcard">
                  <h3>{ar ? 'الأبواب والشبابيك' : 'Doors & windows'}</h3>
                  <OptionSelect ar={ar} label={ar ? 'قطاعات الشبابيك' : 'Window systems'} value={windowSystem} onChange={(value) => {setWindowSystem(Number(value)); setReport(null);}} options={WINDOWS} />
                  <OptionSelect ar={ar} label={ar ? 'نظام الشاتر' : 'Shutter system'} value={shutterSystem} onChange={(value) => {setShutterSystem(Number(value)); setReport(null);}} options={SHUTTERS} />
                  <OptionSelect ar={ar} label={ar ? 'الأبواب الداخلية' : 'Interior doors'} value={interiorDoors} onChange={(value) => {setInteriorDoors(Number(value)); setReport(null);}} options={DOORS} />
                </div>
                <div className="calc-subcard">
                  <h3>{ar ? 'الفرش والستائر' : 'Furniture & curtains'}</h3>
                  <OptionSelect ar={ar} label={ar ? 'باقة الفرش' : 'Furniture package'} value={furniturePackage} onChange={(value) => {setFurniturePackage(Number(value)); setReport(null);}} options={FURNITURE} />
                  <OptionSelect ar={ar} label={ar ? 'الستائر' : 'Curtains'} value={curtainsPackage} onChange={(value) => {setCurtainsPackage(Number(value)); setReport(null);}} options={CURTAINS} />
                  <label className="calc-check"><input type="checkbox" checked={decorPackage} onChange={(event) => {setDecorPackage(event.target.checked); setReport(null);}} /><span>{ar ? 'إضافة إكسسوارات ديكور ولوحات فنية وسجاد' : 'Add decor accessories, artwork and rugs'}</span></label>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="calc-section">
              <header className="calc-head">
                <span>{ar ? 'الخطوة 6 من 6' : 'Step 6 of 6'}</span>
                <h2>{ar ? 'احصل على تقديرك الآن' : 'Get your estimate now'}</h2>
                <p>{ar ? 'أدخل اسمك ورقم الهاتف / واتساب، ثم اضغط «احسب التكلفة» لعرض المقايسة وتسجيل الطلب.' : 'Enter your name and phone / WhatsApp, then press “Calculate” to reveal the breakdown and save the request.'}</p>
              </header>
              <div className="calc-summary">
                <div><span>{ar ? 'الموقع' : 'Location'}</span><strong>{gov.cities[cityIndex]?.[i]}</strong></div>
                <div><span>{ar ? 'الوحدة' : 'Unit'}</span><strong>{unit.name[i]} · {area} {ar ? 'م²' : 'm²'}</strong></div>
                <div><span>{ar ? 'الباقة' : 'Package'}</span><strong>{tier.name[i]}</strong></div>
                <div><span>{ar ? 'BIM' : 'BIM'}</span><strong>{activeBim.tag[i]}</strong></div>
              </div>
              <form className="calc-lead" onSubmit={calculate} noValidate>
                <label className={`calc-field${fieldErrors.name ? ' is-invalid' : ''}`}>
                  <span>{ar ? 'الاسم بالكامل *' : 'Full name *'}</span>
                  <input
                    type="text" name="name" id="calc-name" autoComplete="name" maxLength={80} minLength={3}
                    value={name} placeholder={ar ? 'مثال: م. أحمد محمود' : 'e.g. Ahmed Mahmoud'} required
                    aria-invalid={fieldErrors.name ? 'true' : 'false'}
                    aria-describedby={fieldErrors.name ? 'calc-name-error' : undefined}
                    onChange={(event) => {setName(event.target.value); if (fieldErrors.name) setFieldErrors((current) => ({...current, name: ''}));}}
                  />
                  {fieldErrors.name && <small className="calc-field-error" id="calc-name-error" role="alert">{fieldErrors.name}</small>}
                </label>
                <label className={`calc-field${fieldErrors.phone ? ' is-invalid' : ''}`}>
                  <span>{ar ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}</span>
                  <input
                    type="tel" name="phone" id="calc-phone" autoComplete="tel" inputMode="tel" dir="ltr" maxLength={20}
                    value={phone} placeholder="01012345678" required
                    aria-invalid={fieldErrors.phone ? 'true' : 'false'}
                    aria-describedby={fieldErrors.phone ? 'calc-phone-error' : undefined}
                    onChange={(event) => {setPhone(event.target.value); if (fieldErrors.phone) setFieldErrors((current) => ({...current, phone: ''}));}}
                  />
                  {fieldErrors.phone && <small className="calc-field-error" id="calc-phone-error" role="alert">{fieldErrors.phone}</small>}
                </label>
                <button type="submit" className="calc-btn primary" disabled={status.state === 'saving'}>
                  {status.state === 'saving' ? <FiRefreshCw className="calc-spin" aria-hidden="true" /> : <FiSend aria-hidden="true" />}
                  {status.state === 'saving' ? (ar ? 'جارٍ الحساب…' : 'Calculating…') : (ar ? 'احسب التكلفة الآن' : 'Calculate my estimate')}
                </button>
              </form>
              <p className="calc-privacy"><FiShield aria-hidden="true" />{ar ? 'بياناتك تُسجّل لدى جدار فقط لعرض المقايسة ومتابعة طلبك. لا نشاركها مع أي طرف ثالث.' : 'Your details are saved by Jedar only to prepare the estimate and follow up. We never share them with third parties.'}</p>
              {status.message && <div className={`calc-status ${status.state}`} role="status">{status.message}</div>}
            </div>
          )}
        </div>

        <div className="calc-dock">
          <div className="calc-dock-meta">
            <span>{ar ? 'الخطوة' : 'Step'} <strong>{step} / 6</strong></span>
            <span><FiMapPin aria-hidden="true" />{gov.cities[cityIndex]?.[i]}</span>
            <span>{area} {ar ? 'م²' : 'm²'}</span>
          </div>
          <div className="calc-dock-actions">
            <button type="button" className="calc-btn ghost" onClick={() => goTo(step - 1)} disabled={step === 1}><FiArrowLeft className="flip-rtl" aria-hidden="true" />{ar ? 'السابق' : 'Back'}</button>
            {step < 6 ? <button type="button" className="calc-btn primary" onClick={next}>{ar ? 'التالي' : 'Next'}<FiArrowRight className="flip-rtl" aria-hidden="true" /></button> : <button type="button" className="calc-btn primary" onClick={() => document.querySelector('.calc-lead')?.requestSubmit()}><FiCheck aria-hidden="true" />{ar ? 'احسب التكلفة' : 'Calculate'}</button>}
          </div>
        </div>
      </section>

      {report && (
        <section className="wrap calc-report" ref={reportRef} id="calculator-report">
          <div className="calc-report-hero">
            <div>
              <span>{ar ? 'المقايسة التقديرية — JEDAR' : 'Indicative estimate — JEDAR'}</span>
              <h2>{money(report.min, ar)} – {money(report.max, ar)} <small>{ar ? 'ج.م' : 'EGP'}</small></h2>
              <p>{report.name} · {report.phone} · {gov.cities[cityIndex]?.[i]} · {unit.name[i]} {area} {ar ? 'م²' : 'm²'}</p>
            </div>
            <div className="calc-report-actions">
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
                <tr><td><strong>{ar ? 'المطبخ والكونترتوب' : 'Kitchen & countertop'}</strong></td><td>{KITCHEN_MATERIALS.find((item) => item.value === kitchenMaterial)?.name[i]} · {kitchenMeters} {ar ? 'م.ط' : 'lm'} · {COUNTER_MATERIALS.find((item) => item.value === counterMaterial)?.name[i]}</td><td>{report.kitchen ? money(report.kitchen, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
                <tr><td><strong>{ar ? 'الأبواب والشاتر' : 'Doors & shutters'}</strong></td><td>{WINDOWS.find((item) => item.value === windowSystem)?.name[i]} · {SHUTTERS.find((item) => item.value === shutterSystem)?.name[i]}</td><td>{report.openings ? money(report.openings, ar) : (ar ? 'ضمن الباقة' : 'Included')}</td></tr>
                <tr><td><strong>{ar ? 'الفرش والستائر' : 'Furniture & curtains'}</strong></td><td>{FURNITURE.find((item) => item.value === furniturePackage)?.name[i]} · {CURTAINS.find((item) => item.value === curtainsPackage)?.name[i]}</td><td>{report.ffe ? money(report.ffe, ar) : (ar ? 'غير مضاف' : 'Not included')}</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="calc-report-title">{ar ? 'تفصيل الفراغات' : 'Room-by-room breakdown'}</h3>
          <div className="calc-table-wrap">
            <table>
              <thead><tr><th>{ar ? 'الفراغ' : 'Room'}</th><th>{ar ? 'المساحة' : 'Area'}</th><th>{ar ? 'الأرضيات' : 'Floor'}</th><th>{ar ? 'الحوائط' : 'Walls'}</th><th>{ar ? 'السقف' : 'Ceiling'}</th></tr></thead>
              <tbody>{spaces.map((space) => <tr key={space.id}><td><strong>{space.name[i]}</strong></td><td>{space.area} {ar ? 'م²' : 'm²'}</td><td>{FLOOR_FINISHES.find((item) => item.id === space.floor)?.name[i]}</td><td>{WALL_FINISHES.find((item) => item.id === space.wall)?.name[i]}</td><td>{CEILING_FINISHES.find((item) => item.id === space.ceiling)?.name[i]}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="calc-disclaimer">{ar ? '* الأسعار استرشادية وفق السوق المصري، وتُعتمد المقايسة النهائية بعد المعاينة الهندسية وحصر الكميات. لا تشمل رسوم التراخيص أو أعمال البنية التحتية خارج الوحدة.' : '* Indicative Egyptian-market pricing. The final estimate is confirmed after a site survey and quantity take-off. It excludes permits and infrastructure works outside the unit.'}</p>
        </section>
      )}
    </>
  );
}
