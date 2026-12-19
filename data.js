const PAN_STORAGE_KEY = "PAN_SHOP_SITE_DATA";

const DEFAULT_PAN_DATA = {
  profile: {
    name: "วรุณ พานทองเหลือง",
    tagline: "พานพิธีกรรม พานไหว้ครู และพานสั่งทำตามวาระ",
    subtitle: "โครงเว็บขายพานออนไลน์ทำไว้รอลงข้อมูลจริง โทนน้ำเงินหรู น้ำตาลไม้สัก และทองคำ",
    location: "จังหวัดหนองคาย",
    avatarImage: "",
    orderNote: "สอบถามไซซ์พาน ระยะเวลาจัดทำ หรือสั่งจองล่วงหน้าได้ผ่านช่องทางติดต่อและ QR Code ด้านล่าง"
  },
  categories: [
    "ทั้งหมด",
    "พานพิธีกรรม & ถวาย",
    "พานไหว้ครู & งานสำคัญ",
    "พานสั่งทำพิเศษ"
  ],
  products: [
    {
      id: "pan-1",
      category: "พานพิธีกรรม & ถวาย",
      status: "พร้อมจัดทำ",
      title: "พานถวายเครื่องสักการะ (ร่างรอข้อมูลจริง)",
      price: "รอระบุราคา",
      size: "รอระบุขนาด",
      stock: 5,
      detail: "รายละเอียดพานสำหรับพิธีกรรมและถวาย รอใส่ข้อมูลและรูปภาพจริง",
      image: ""
    },
    {
      id: "pan-2",
      category: "พานไหว้ครู & งานสำคัญ",
      status: "รับสั่งล่วงหน้า",
      title: "พานพิธีสำคัญ / พานรับไหว้ (ร่างรอข้อมูลจริง)",
      price: "รอระบุราคา",
      size: "รอระบุขนาด",
      stock: 3,
      detail: "รายละเอียดรูปแบบการจัดพาน รอใส่ข้อมูลและรูปภาพจริง",
      image: ""
    }
  ],
  admins: [
    {
      id: "adm-1",
      name: "แอดมินรับออเดอร์หลัก",
      phone: "รอระบุเบอร์โทร"
    }
  ],
  channels: [
    {
      id: "ch-line",
      type: "LINE",
      label: "LINE วรุณ พานทองเหลือง",
      handle: "@warunpan",
      url: "",
      qrImage: ""
    },
    {
      id: "ch-fb",
      type: "Facebook",
      label: "เพจวรุณ พานทองเหลือง",
      handle: "วรุณ พานทองเหลือง",
      url: "",
      qrImage: ""
    }
  ]
};

function normalizeStock(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.floor(n);
}

function loadPanData() {
  try {
    const raw = localStorage.getItem(PAN_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PAN_DATA);
    const parsed = JSON.parse(raw);
    const products = Array.isArray(parsed.products)
      ? parsed.products.map((p) => ({ ...p, stock: normalizeStock(p?.stock) }))
      : DEFAULT_PAN_DATA.products;

    return {
      ...DEFAULT_PAN_DATA,
      ...parsed,
      profile: { ...DEFAULT_PAN_DATA.profile, ...(parsed.profile || {}) },
      categories: Array.isArray(parsed.categories) && parsed.categories.length
        ? parsed.categories
        : DEFAULT_PAN_DATA.categories,
      products,
      admins: Array.isArray(parsed.admins) ? parsed.admins : DEFAULT_PAN_DATA.admins,
      channels: Array.isArray(parsed.channels) ? parsed.channels : DEFAULT_PAN_DATA.channels
    };
  } catch {
    return structuredClone(DEFAULT_PAN_DATA);
  }
}

function savePanDataLocal(data) {
  localStorage.setItem(PAN_STORAGE_KEY, JSON.stringify(data));
}