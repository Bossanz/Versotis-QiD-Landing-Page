export type Language = "en" | "th";

export type LocalizedText = Record<Language, string>;

export type Product = {
  id: string;
  number: string;
  name: string;
  accent: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  bullets: Record<Language, string[]>;
  visual: "connect" | "orbit" | "reason" | "vaulta" | "act";
};

export const navItems = [
  "Home",
  "About",
  "Services",
  "QiD",
  "Projects",
  "Blog",
  "Life@Versotis",
];

export const hero = {
  eyebrow: {
    en: "QiD Platform · AI Ecosystem",
    th: "QiD Platform · ระบบนิเวศ AI",
  },
  title: {
    en: "An AI ecosystem not a product.",
    th: "ระบบนิเวศ AI ไม่ใช่แค่ผลิตภัณฑ์",
  },
  lead: {
    en: "QiD is five products built on one fabric - Connect, Orbit, Reason, Vaulta, and Act. Mix what you need today, scale into the rest when you're ready. AI Governance and Security aren't add-ons; they're the foundation everything else sits on.",
    th: "QiD คือชุดผลิตภัณฑ์ 5 รายการที่ทำงานร่วมกันบนโครงสร้างเดียวกัน ได้แก่ Connect, Orbit, Reason, Vaulta และ Act โดยคุณสามารถเลือกผสมผสานเฉพาะผลิตภัณฑ์ที่จำเป็นต้องใช้ในปัจจุบัน และขยายขีดความสามารถไปยังส่วนอื่นๆ เมื่อพร้อม",
  },
};

export const foundations = [
  {
    label: "AI Governance",
    text: {
      en: "Model registry, policy enforcement, audit trail.",
      th: "การลงทะเบียนโมเดล การบังคับใช้นโยบาย และการบันทึกประวัติการตรวจสอบ",
    },
  },
  {
    label: "Security",
    text: {
      en: "Encryption at rest & in flight, RBAC, sovereignty.",
      th: "การเข้ารหัสข้อมูล การควบคุมการเข้าถึงตามบทบาท และอธิปไตยของข้อมูล",
    },
  },
  {
    label: "Sovereignty",
    text: {
      en: "Data stays where the law requires.",
      th: "ข้อมูลจะได้รับการจัดเก็บและประมวลผลตามที่กฎหมายกำหนด",
    },
  },
];

export const products: Product[] = [
  {
    id: "connect",
    number: "01",
    name: "QiD Connect",
    accent: "#ff4fa3",
    subtitle: {
      en: "Provider & Tool Gateway",
      th: "เกตเวย์สำหรับการเชื่อมต่อ Model Provider และเครื่องมือพัฒนา",
    },
    description: {
      en: "Connect multiple AI providers, enterprise tools, and project-scoped context through one governed gateway. Teams can route work across models, equip the right tools, and keep every project boundary visible.",
      th: "เชื่อมต่อและบริหารจัดการ Model Provider ที่หลากหลาย เครื่องมือระดับองค์กร และบริบทเฉพาะของโปรเจกต์ผ่านเกตเวย์เดียวที่มีระบบกำกับดูแล",
    },
    bullets: {
      en: [
        "Multi-provider model routing",
        "Tool / API connector hub",
        "Project-scoped AI workspace",
        "Context preview and run events",
        "Usage and estimated cost tracking",
      ],
      th: [
        "ระบบจัดเส้นทางการประมวลผลข้ามโมเดล",
        "ศูนย์กลางการเชื่อมต่อเครื่องมือและ API",
        "พื้นที่ทำงาน AI แยกตามรายโปรเจกต์",
        "การพรีวิวบริบทของข้อมูลและบันทึกการทำงาน",
        "ระบบติดตามการใช้งานและประเมินต้นทุน",
      ],
    },
    visual: "connect",
  },
  {
    id: "orbit",
    number: "02",
    name: "QiD Orbit",
    accent: "#16b6ff",
    subtitle: {
      en: "Conversational AI",
      th: "ระบบสนทนา AI สำหรับองค์กร",
    },
    description: {
      en: "Orbit is the conversational layer for teams that need grounded answers, task-aware assistance, and a consistent enterprise assistant experience across departments.",
      th: "Orbit คือชั้นการสนทนาสำหรับทีมที่ต้องการคำตอบจากข้อมูลจริง ผู้ช่วยที่เข้าใจงาน และประสบการณ์ผู้ช่วยองค์กรที่สอดคล้องกัน",
    },
    bullets: {
      en: [
        "Enterprise chat assistant",
        "Role-aware conversation",
        "Knowledge-grounded responses",
        "Prompt and context controls",
        "Cross-team assistant experience",
      ],
      th: [
        "ผู้ช่วยสนทนาสำหรับองค์กร",
        "การสนทนาตามบทบาทของผู้ใช้",
        "คำตอบที่อ้างอิงคลังความรู้",
        "การควบคุมพรอมป์และบริบท",
        "ประสบการณ์ผู้ช่วยร่วมกันข้ามทีม",
      ],
    },
    visual: "orbit",
  },
  {
    id: "reason",
    number: "03",
    name: "QiD Reason",
    accent: "#ffb020",
    subtitle: {
      en: "Decision Intelligence",
      th: "ระบบวิเคราะห์และสนับสนุนการตัดสินใจ",
    },
    description: {
      en: "Reason combines business rules, model outputs, and explainable recommendations so teams can move from signal to decision with confidence.",
      th: "Reason ผสานกฎธุรกิจ ผลลัพธ์จากโมเดล และคำแนะนำที่อธิบายได้ เพื่อให้ทีมเปลี่ยนสัญญาณข้อมูลเป็นการตัดสินใจได้อย่างมั่นใจ",
    },
    bullets: {
      en: [
        "Decision recommendation",
        "Risk scoring and simulation",
        "Explainable AI output",
        "Business rule orchestration",
        "Decision audit history",
      ],
      th: [
        "ระบบคำแนะนำเพื่อการตัดสินใจ",
        "การให้คะแนนความเสี่ยงและการจำลองสถานการณ์",
        "ผลลัพธ์ AI ที่อธิบายได้",
        "การประสานกฎธุรกิจ",
        "ประวัติการตรวจสอบการตัดสินใจ",
      ],
    },
    visual: "reason",
  },
  {
    id: "vaulta",
    number: "04",
    name: "QiD Vaulta",
    accent: "#22c55e",
    subtitle: {
      en: "Secure Knowledge",
      th: "คลังความรู้องค์กรที่ปลอดภัย",
    },
    description: {
      en: "Vaulta gives AI a governed memory: secure document stores, RAG-ready knowledge, policy search, and controls for sensitive data.",
      th: "Vaulta มอบหน่วยความจำที่มีการกำกับดูแลให้ AI ผ่านคลังเอกสารที่ปลอดภัย คลังความรู้สำหรับ RAG การค้นหานโยบาย และการควบคุมข้อมูลอ่อนไหว",
    },
    bullets: {
      en: [
        "Secure Knowledge Base",
        "RAG Knowledge Repository",
        "Policy & Document Search",
        "Sensitive Data Control",
        "Enterprise Knowledge Governance",
      ],
      th: [
        "ฐานข้อมูลคลังความรู้ที่ปลอดภัย",
        "คลังข้อมูลองค์ความรู้สำหรับ RAG",
        "ระบบสืบค้นเอกสารและนโยบาย",
        "ระบบควบคุมข้อมูลอ่อนไหว",
        "ธรรมาภิบาลความรู้ระดับองค์กร",
      ],
    },
    visual: "vaulta",
  },
  {
    id: "act",
    number: "05",
    name: "QiD Act",
    accent: "#7b2cbf",
    subtitle: {
      en: "Workflow & Automation",
      th: "ระบบบริหารจัดการเวิร์กโฟลว์และการปฏิบัติงานอัตโนมัติ",
    },
    description: {
      en: "Where intelligence becomes outcome. Act is the workflow layer that turns a recommendation into a ticket, an approval, an API call. With audit-grade tracking on every step.",
      th: "เปลี่ยนความฉลาดของข้อมูลให้เป็นผลลัพธ์ในการปฏิบัติงานจริง โดย QiD Act แปลงคำแนะนำจาก AI ให้เป็นตั๋วงาน ขั้นตอนอนุมัติ หรือการเรียกใช้ API อัตโนมัติ",
    },
    bullets: {
      en: [
        "Workflow Assistant",
        "Task Automation",
        "Process Recommendation",
        "Action Tracking",
        "Operational Copilot",
      ],
      th: [
        "ผู้ช่วยบริหารจัดการกระบวนการทำงาน",
        "ระบบการทำงานและกระบวนการอัตโนมัติ",
        "ระบบวิเคราะห์และให้คำแนะนำเพื่อปรับปรุงกระบวนการ",
        "การติดตามสถานะการดำเนินงานทุกขั้นตอน",
        "ผู้ช่วยปฏิบัติงานสำหรับส่วนงานปฏิบัติการ",
      ],
    },
    visual: "act",
  },
];

export const cta = {
  title: {
    en: "See QiD running on your data.",
    th: "ดู QiD ทำงานกับข้อมูลของคุณ",
  },
  text: {
    en: "Two-week proof of value engagement - your docs, your use case, working in a Versotis-managed environment.",
    th: "โปรเจกต์พิสูจน์มูลค่าทางธุรกิจระยะเวลา 2 สัปดาห์ ด้วยเอกสารและกรณีการใช้งานจริงของคุณ บนสภาพแวดล้อมที่บริหารจัดการโดย Versotis",
  },
};
