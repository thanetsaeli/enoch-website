import { useState } from "react";

const competitors = [
  {
    id: 1,
    name: "Double Floor",
    fullName: "บริษัท ดับเบิลฟลอร์ จำกัด",
    tier: "คู่แข่งหลัก",
    tierColor: "#e63946",
    website: "doublefloor.co.th",
    priceRange: "350–850 บ./ตร.ม.",
    position: "Premium Installation Expert",
    logo: "DF",
    color: "#1d3557",
    strengths: [
      "ทีมช่างติดตั้งบริษัทเอง — คุณภาพงานสม่ำเสมอ",
      "พอร์ตสินค้าครบ: SPC + Laminate + Engineered Wood + Solid Wood",
      "Content Marketing แข็งแกร่ง — Blog SEO ติดอันดับ Google ดีมาก",
      "ประสบการณ์โครงการ High-end เช่น Gaysorn Plaza, ห้างหรู",
      "บริการ Skimming พื้นก่อนติดตั้ง — แก้ปัญหาพื้นไม่เรียบได้",
      "IXPE Foam Built-in เป็น USP ที่สื่อสารชัดเจน",
    ],
    weaknesses: [
      "ราคาสูงกว่าคู่แข่งเกือบทุกราย — ไม่เหมาะลูกค้างบจำกัด",
      "ไม่มีโรงงานเอง — พึ่ง Supplier จีน ควบคุม Spec ได้น้อยกว่า",
      "Focus พื้นที่กรุงเทพฯ เป็นหลัก — Coverage ต่างจังหวัดจำกัด",
      "ไม่เด่นในตลาด B2B โครงการ — เน้น Retail/End User",
    ],
    strategy: [
      "SEO Content Marketing — สร้าง Blog ตอบทุกคำถามเรื่องพื้น",
      "Upsell จากพื้น SPC Entry ไปสู่ Engineered Wood Premium",
      "Showcase โปรเจค High-end เป็น Social Proof",
      "Package ครบ: วัสดุ + ช่าง + รับประกัน ในราคาเดียว",
    ],
    contentTrends: [
      "Blog เปรียบเทียบ SPC vs Laminate ติด Top 3 Google",
      "รีวิวโครงการจริงพร้อมภาพ Before/After",
      "คู่มือราคาพื้น SPC อัปเดตรายปี — ดึง Traffic สูงมาก",
      "Video ช่างติดตั้งแบบ Step-by-step บน YouTube",
    ],
    enochAdvantage: "Enoch มีโรงงานเอง — ควบคุมคุณภาพได้ดีกว่า และราคาต่ำกว่า 30–40% ในระดับ Spec เดียวกัน สามารถเจาะตลาด B2B/โครงการที่ Double Floor เข้าไม่ถึง",
  },
  {
    id: 2,
    name: "LEOWOOD",
    fullName: "บริษัท ลีโอวู้ด จำกัด",
    tier: "คู่แข่งหลัก",
    tierColor: "#e63946",
    website: "leowood.com",
    priceRange: "220–450 บ./ตร.ม.",
    position: "Volume Leader / Multi-product",
    logo: "LW",
    color: "#2d6a4f",
    strengths: [
      "สินค้าครบมากที่สุดในตลาด: SPC + Laminate + Engineered + Solid Wood + ประตู",
      "มีหน้าร้านที่บางนา — ลูกค้า Walk-in ได้",
      "เข้าร่วมงานแสดงสินค้า (บ้านและสวน, BITEC) สม่ำเสมอ — Brand Awareness สูง",
      "มี Shopee + Lazada Store — ครอบคลุม E-commerce",
      "ราคาแข่งขันได้ — นำเข้าเอง ไม่ผ่านคนกลาง",
      "รับประกันงานช่าง 1 ปี + จัดส่งฟรีทั่วประเทศ",
    ],
    weaknesses: [
      "ไม่มีโรงงานเอง — ควบคุม Spec ได้จำกัด",
      "Portfolio กว้างเกินไป — ไม่มี Focus ชัดเจน แต่ละ Product Line ไม่ได้ดีที่สุด",
      "Brand Story ไม่แข็งแกร่ง — ลูกค้าจำ Leowood ไม่ค่อยชัด",
      "บริการหลังการขายได้รับ Complaint บ้างจากลูกค้า Online",
    ],
    strategy: [
      "ขยาย SKU ให้ครบที่สุด — One-Stop-Shop Strategy",
      "ออกบูธงานแสดงสินค้าใหญ่ๆ สร้าง Physical Presence",
      "โปรโมชั่นลด 80% ในงาน Fair — สร้าง Traffic และ Trial",
      "Multi-channel: Web + Shopee + Lazada + หน้าร้าน",
    ],
    contentTrends: [
      "รีวิวผู้ใช้จริงบน Lemon8 และ Pantip ได้รับการพูดถึงมาก",
      "โปรโมชั่นงาน Fair เป็น Hook หลัก ดึงลูกค้าตัดสินใจ",
      "Content เน้น Before/After ห้องนั่งเล่น + ห้องนอน",
      "ไม่ค่อยทำ Educational Content — จุดอ่อนที่ Enoch ใช้ประโยชน์ได้",
    ],
    enochAdvantage: "Enoch ชนะด้านคุณภาพ Virgin 100% ที่ยืนยันได้จากโรงงานตัวเอง ควรสร้าง Brand Story 'ตรงจากโรงงาน' ที่ชัดกว่า Leowood และเจาะ Niche ด้าน Design (Vintage/Herringbone) ที่ Leowood ทำได้น้อย",
  },
  {
    id: 3,
    name: "CCTFLOORING",
    fullName: "CCTFLOORING / CCTGROUP",
    tier: "คู่แข่งหลัก",
    tierColor: "#e63946",
    website: "cctflooring.com",
    priceRange: "270–500 บ./ตร.ม.",
    position: "Content King / Volume",
    logo: "CC",
    color: "#6a0572",
    strengths: [
      "Content Marketing แข็งแกร่งมากที่สุดในตลาด — Blog ติด SEO Google ระดับสูง",
      "สินค้าหลากหลายมาก: SPC + ยางฟิตเนส + สนามเด็กเล่น + หญ้าเทียม + ประตู",
      "มีโปรแกรมรับตัวแทนจำหน่ายอย่างเป็นทางการ",
      "ราคาเริ่มต้น 270 บ./ตร.ม. — แข่งขันได้สูง",
      "ขายทั้ง Retail + ขายส่ง + ตัวแทน — Coverage กว้าง",
      "ใช้ Keyword 'ถูกที่สุด' เป็น SEO Magnet ได้ดีมาก",
    ],
    weaknesses: [
      "Brand ดูถูก/ราคาต่ำ — ดึงลูกค้า Premium ไม่ได้",
      "ไม่มีโรงงานเอง — พึ่ง OEM จากจีน",
      "Portfolio กว้างเกินไปจนดูไม่เชี่ยวชาญ",
      "บริการหลังการขายมีรีวิวเชิงลบบ้าง",
      "ไม่มีจุดยืนด้านคุณภาพที่ชัดเจน — ลูกค้าอาจสงสัยเรื่อง Spec",
    ],
    strategy: [
      "Content Domination — สร้าง Blog ที่ Rank ทุก Keyword ในวงการพื้น",
      "ราคาต่ำ + หลากหลาย เป็น Positioning หลัก",
      "Dealer Network Program ขยาย Coverage ทั่วประเทศ",
      "Upsell จาก SPC ไปยัง Category อื่น (ฟิตเนส, สนามเด็กเล่น)",
    ],
    contentTrends: [
      "เขียน Blog เปรียบเทียบแบรนด์ทั้งหมดในตลาด — ตัวเองเป็น Top Pick",
      "Educational Content 'พื้น SPC vs Laminate ต่างกันอย่างไร'",
      "FAQ Content ตอบทุกคำถามที่ลูกค้า Google หา",
      "รับสมัครตัวแทน Content — ดึง B2B Lead อย่างต่อเนื่อง",
    ],
    enochAdvantage: "Enoch ต้องสร้าง Premium Positioning ที่ CCT ทำไม่ได้ เน้น Virgin 100% จากโรงงานตัวเอง + Design Series ที่สวยกว่า เพื่อดึงลูกค้าที่ต้องการคุณภาพและไม่ใช่แค่ราคาถูก",
  },
  {
    id: 4,
    name: "Colosio",
    fullName: "Colosio Thailand",
    tier: "คู่แข่งรอง",
    tierColor: "#f4a261",
    website: "colosiothailand.com",
    priceRange: "450–1,200 บ./ตร.ม.",
    position: "International Premium Brand",
    logo: "CO",
    color: "#8b5e3c",
    strengths: [
      "Brand ระดับสากล — Positioning Premium ชัดเจน",
      "สินค้าครอบคลุม: SPC + Engineered Wood + Solid Wood + Decking",
      "เจาะตลาด Architect/Interior Designer ได้ดี",
      "Design Collection ที่สวยและ Curated อย่างมืออาชีพ",
      "ราคาสูง = Margin สูง ลูกค้า High Value",
    ],
    weaknesses: [
      "ราคาสูงมาก — เข้าถึงลูกค้า Mass Market ไม่ได้",
      "Marketing Digital ยังค่อนข้างน้อย",
      "ไม่มีโรงงานเอง — พึ่ง Supplier ต่างประเทศ",
      "Stock จำกัด — บางรุ่นต้อง Lead Time นาน",
      "บริการติดตั้งอาจไม่ครอบคลุมทุกพื้นที่",
    ],
    strategy: [
      "Premium Positioning + Architect Partnership",
      "Showroom Experience สำคัญกว่าออนไลน์",
      "เจาะโครงการ Luxury Residential + Hospitality",
      "Portfolio ที่ Curated สวย — ขายด้วย Lifestyle",
    ],
    contentTrends: [
      "รูปโปรเจค Interior สวย บน Instagram และ Facebook",
      "Partnership กับ Architect/ID ให้มารีวิว",
      "Showroom Tour Content",
      "ยังไม่ค่อยทำ TikTok หรือ Short-form Video",
    ],
    enochAdvantage: "Enoch เจาะ Middle Market ที่ Colosio ไม่ลง แต่ควรยกระดับ Design/Vintage Series ให้ดูพรีเมียมพอที่จะดึงลูกค้า Colosio บางส่วนที่งบ 400–600 บาทได้",
  },
  {
    id: 5,
    name: "SANLIN WOOD",
    fullName: "ซันหลินค้าไม้",
    tier: "คู่แข่งหลัก",
    tierColor: "#e63946",
    website: "sanlinwoodstore.com",
    priceRange: "270–400 บ./ตร.ม.",
    position: "30-Year Veteran / Trustworthy",
    logo: "SW",
    color: "#386641",
    strengths: [
      "ประสบการณ์กว่า 30 ปี — ความน่าเชื่อถือสูงมาก",
      "ทำ TikTok Content ดีมาก — Sanlinwood.official มียอด Engagement สูง",
      "มีทั้งไม้จริง + SPC + อุปกรณ์ครบชุด รวมทั้งรับทำ Custom",
      "Cert ครบ: ISO 9001/14001/45001, SGS, CE",
      "ราคาเริ่มต้นแข่งขันได้: 270 บ./ตร.ม.",
      "รับทำสินค้า Custom ตามแบบ — B2B Friendly",
    ],
    weaknesses: [
      "ไม่มีโรงงาน SPC เอง — นำเข้าจากจีน",
      "ไม่มีหน้าร้าน Walk-in ที่ชัดเจน",
      "Brand Visual ไม่ค่อย Modern — ดูเป็น Traditional ร้านค้าไม้",
      "Focus ไม่ชัด ระหว่าง ไม้จริง vs SPC vs วัสดุอื่นๆ",
    ],
    strategy: [
      "TikTok Showcase งานติดตั้งจริง — ดูมืออาชีพมาก",
      "Trust Signal ด้านประสบการณ์ 30 ปี",
      "Custom Manufacturing เป็น Differentiator",
      "ราคาส่งต่ำ + ส่งทั่วประเทศ เป็น Hook",
    ],
    contentTrends: [
      "TikTok Video งานติดตั้งสำนักงาน 1,200 ตร.ม. — ดู Impressive",
      "Timelapse งานใหญ่ๆ — สร้าง Wow Factor",
      "Showcase สินค้า Virgin Grade อธิบายชัดเจน",
      "Hashtag #กระเบื้องยาง #แต่งบ้าน — ติด Trending ได้บ่อย",
    ],
    enochAdvantage: "Enoch มีโรงงานจริง — เหนือกว่าการพึ่ง Supplier เหมือน Sanlin ควรสร้าง Content 'เยี่ยมชมโรงงาน' และ 'Factory Tour' เพื่อยืนยัน Trust ที่แตกต่าง",
  },
  {
    id: 6,
    name: "B.P. Floor",
    fullName: "B.P. Floor",
    tier: "คู่แข่งรอง",
    tierColor: "#f4a261",
    website: "bpfloor.com",
    priceRange: "330–600 บ./ตร.ม.",
    position: "Design-Forward Specialist",
    logo: "BP",
    color: "#023e8a",
    strengths: [
      "เน้น Design ที่สวย — ลายไม้ดูสมจริงมาก",
      "มีทั้งปูตรงและลายก้างปลา — Design Versatility",
      "Website ดูสะอาดและ Modern",
      "เน้น Commercial Grade ที่ Wear Layer ดี",
    ],
    weaknesses: [
      "Brand Awareness ต่ำกว่าคู่แข่งหลัก",
      "Content Marketing น้อยมาก",
      "Social Media ไม่ค่อย Active",
      "Coverage การติดตั้งอาจจำกัด",
    ],
    strategy: [
      "Win ด้วย Design Collection ที่สวยกว่า",
      "เจาะตลาดที่ต้องการ Herringbone และ Pattern พิเศษ",
      "Website เป็น Showcase Portfolio หลัก",
    ],
    contentTrends: [
      "รูป Product สวยบน Website",
      "ยังไม่ได้ทำ Short-form Content อย่างจริงจัง",
      "โอกาส: ถ้า Enoch ทำ TikTok Design Content ได้ดีกว่า จะชนะ BP ได้ง่าย",
    ],
    enochAdvantage: "Enoch มี Vintage Series และ Herringbone ที่แข่งกับ BP ได้โดยตรง แต่มีโรงงานเอง ต้นทุนต่ำกว่า และควรทำ Design Content บน TikTok/Instagram ให้สวยกว่าอย่างชัดเจน",
  },
  {
    id: 7,
    name: "German Standard",
    fullName: "German Standard Flooring",
    tier: "คู่แข่งรอง",
    tierColor: "#f4a261",
    website: "facebook.com/spcgermanstandard",
    priceRange: "400–900 บ./ตร.ม.",
    position: "Premium European Claim",
    logo: "GS",
    color: "#343a40",
    strengths: [
      "ชื่อ 'German Standard' สื่อคุณภาพยุโรปได้ดีมาก — แม้ไม่ใช่แบรนด์เยอรมันจริงๆ",
      "Facebook Page มี 22,500+ Likes — Base ลูกค้าเดิมแข็งแกร่ง",
      "Positioning Premium ชัดเจน",
      "ครอบคลุม SPC + Engineered Wood + Laminate",
    ],
    weaknesses: [
      "Digital Presence จำกัดอยู่แค่ Facebook — ไม่มี TikTok, ไม่ค่อยมี SEO",
      "ชื่ออาจสร้างความสับสน — ดูเหมือนยุโรปแต่ไม่ใช่",
      "ไม่มีโรงงานเอง",
      "Price Premium อาจไม่สมเหตุสมผลถ้าลูกค้าเปรียบเทียบ Spec",
    ],
    strategy: [
      "ใช้ชื่อ 'German Standard' เป็น Brand Equity หลัก",
      "Facebook-first Strategy ดูแลชุมชนผู้ซื้อเดิม",
      "เจาะลูกค้าที่ต้องการ 'Premium แต่ไม่แพงสุด'",
    ],
    contentTrends: [
      "Facebook Post รูป Project สวยๆ",
      "Review จากลูกค้าเก่าเป็น Social Proof",
      "ยังไม่ได้ทำ TikTok อย่างจริงจัง — ช่องว่างที่ Enoch ใช้ได้",
    ],
    enochAdvantage: "Enoch ควรเปิดตัว 'Factory Story' ที่แสดงให้เห็นว่ามีโรงงานจริง ซึ่งน่าเชื่อถือกว่า 'German Standard' ที่เป็นแค่ Brand Name และทำ TikTok ให้แข็งกว่า Facebook ของ GS",
  },
  {
    id: 8,
    name: "SCG / COTTO",
    fullName: "SCG Building Material & COTTO LiFE",
    tier: "คู่แข่งใหญ่",
    tierColor: "#9d4edd",
    website: "cotto.co.th",
    priceRange: "510–2,000 บ./ตร.ม.",
    position: "Corporate Giant / Distribution King",
    logo: "SCG",
    color: "#c1121f",
    strengths: [
      "แบรนด์ที่คนไทยเชื่อถือมากที่สุดในวัสดุก่อสร้าง",
      "Distribution Network กว้างขวางที่สุด — HomePro, DOHOME, ร้านวัสดุทั่วประเทศ",
      "R&D และ Innovation Budget มหาศาล",
      "บริการหลังการขายผ่านระบบ SCG ทั่วประเทศ",
      "Branding ระดับ Corporate — ลูกค้าโครงการเชื่อถือสูง",
    ],
    weaknesses: [
      "ราคาสูงมาก — ไม่แข่งกับ SME ในตลาด Budget",
      "ไม่ Flexible — ไม่ทำ Custom หรือ OEM ให้รายย่อย",
      "ขั้นตอนซื้อซับซ้อน — ลูกค้า Online ชอบแบรนด์ที่ตอบเร็วกว่า",
      "ไม่มี Direct-to-Consumer Digital ที่แข็งแกร่ง",
      "Innovation ใหม่ๆ ช้า เพราะองค์กรใหญ่",
    ],
    strategy: [
      "Distribution ผ่านร้านค้า Partner ทั่วประเทศ",
      "B2B Corporate และโครงการรัฐ",
      "Brand Trust เป็นตัวปิดการขาย",
      "Bundle กับสินค้าอื่น SCG (ปูน, กระเบื้อง, หลังคา)",
    ],
    contentTrends: [
      "TV Commercial + Digital Ads ขนาดใหญ่",
      "Influencer Marketing กับ Lifestyle Creator",
      "Content ผ่าน COTTO LiFE Platform",
      "ยังไม่ได้ทำ TikTok Organic ที่แข็งแกร่ง",
    ],
    enochAdvantage: "Enoch ไม่ควรแข่งกับ SCG โดยตรง แต่ใช้ 'Agility' ที่ SCG ทำไม่ได้ เช่น ตอบ LINE ภายใน 1 ชั่วโมง, Custom Order, ส่งตัวอย่างฟรีถึงบ้าน, ราคา 1/3 ของ SCG ที่ Spec ใกล้เคียงกัน",
  },
  {
    id: 9,
    name: "I.D. Decoration",
    fullName: "บริษัท ไอ.ดี. เดคอร์เรชั่น จำกัด",
    tier: "คู่แข่งรอง",
    tierColor: "#f4a261",
    website: "iddecoration.com",
    priceRange: "280–600 บ./ตร.ม.",
    position: "Full Renovation Service",
    logo: "ID",
    color: "#4a4e69",
    strengths: [
      "บริการครบวงจรงานรีโนเวท — ไม่ใช่แค่พื้น",
      "ทีมช่างประสบการณ์สูง",
      "รับงานโครงการขนาดกลาง-ใหญ่ได้ดี",
      "ทำเลดี: หนองแขม — เจาะลูกค้าฝั่งตะวันตกของ กทม.",
    ],
    weaknesses: [
      "Digital Presence อ่อน — Website ไม่ค่อย Update",
      "Social Media ไม่แข็งแกร่ง",
      "Coverage จำกัดอยู่ในเมือง",
      "ไม่มี E-commerce Channel",
      "Brand ไม่เป็นที่รู้จักในระดับประเทศ",
    ],
    strategy: [
      "บริการ Full Renovation เป็น Entry Point หาลูกค้า",
      "Word-of-mouth จากลูกค้าที่พอใจ",
      "รับงานผ่าน Referral และ Local Search",
    ],
    contentTrends: [
      "บทความให้ข้อมูลราคา SPC — ดึง Traffic จาก Google Local",
      "ยังทำ Social Content ได้น้อยมาก",
      "โอกาส: Enoch ทำ Digital ได้ดีกว่ามาก",
    ],
    enochAdvantage: "Enoch ทำ Digital Marketing ได้ดีกว่ามาก ควรเจาะลูกค้ากลุ่มเดียวกัน (รีโนเวท) แต่ผ่าน Online Channel ที่ I.D. ทำได้น้อย และเสนอ Package ราคาชัดเจนที่ I.D. ไม่มี",
  },
  {
    id: 10,
    name: "S.J. Sourcing",
    fullName: "S.J. Sourcing Co., Ltd.",
    tier: "คู่แข่งรอง",
    tierColor: "#f4a261",
    website: "sjsourcing.co.th",
    priceRange: "300–700 บ./ตร.ม.",
    position: "Multi-brand Distributor",
    logo: "SJ",
    color: "#540b0e",
    strengths: [
      "จำหน่ายหลายแบรนด์: SCG, UNIX, COTTO — ลูกค้าเลือกได้หลาย Option",
      "บริการครบวงจร: ให้คำปรึกษา + วัดพื้นที่ + จัดส่ง + ติดตั้ง",
      "ก่อตั้ง 2558 — ประสบการณ์ 10 ปี",
      "บันไดสำเร็จรูป + ราวบันได + ประตู — ครบกว่าคู่แข่ง",
    ],
    weaknesses: [
      "ไม่มีแบรนด์สินค้าเป็นของตัวเอง — Margin ต่ำกว่า",
      "พึ่งพา Brand อื่น — ไม่สามารถกำหนดราคาหรือ Spec ได้",
      "Digital Presence ต่ำมาก",
      "Brand Recognition เกือบไม่มี",
    ],
    strategy: [
      "Multi-brand Strategy — มีให้ลูกค้าเลือกครบ",
      "Local Coverage เป็น Advantage",
      "บริการหลังการขายเป็นตัวรักษาลูกค้า",
    ],
    contentTrends: [
      "ยังไม่ทำ Digital Content อย่างจริงจัง",
      "พึ่ง Referral และ Local Search เป็นหลัก",
      "ช่องว่างใหญ่มาก — Enoch ทำ Digital ได้ชนะทันที",
    ],
    enochAdvantage: "Enoch มีแบรนด์ตัวเองและโรงงานเอง ซึ่งดีกว่า SJ ที่ต้องพึ่งแบรนด์อื่นอย่างมาก ควรเจาะกลุ่มลูกค้าเดียวกันด้วย Package 'ครบจบ' แต่ราคาถูกกว่าเพราะต้นทุนต่ำกว่า",
  },
];

const globalContentTrends = [
  {
    icon: "📱",
    title: "TikTok Renovation Journey",
    desc: "Content ที่ Follow การรีโนเวทบ้านตั้งแต่ต้นจนจบ — มียอด View สูงมากทั่วโลก ลูกค้าดูแล้วอยากทำตาม",
    opportunity: "Enoch: สร้าง Series 'รีโนเวทบ้าน 50 ตร.ม. ใน 1 วัน' พร้อมราคา All-in",
  },
  {
    icon: "⏱️",
    title: "Timelapse Installation Video",
    desc: "วิดีโอ Timelapse ช่างปูพื้นได้รับ Engagement สูงมาก เพราะดูน่าพอใจและสร้าง Trust ว่างานเร็วจริง",
    opportunity: "Enoch: ถ่าย Timelapse ทุก Job ใหญ่ ใช้เป็น Content Library ได้นานหลายเดือน",
  },
  {
    icon: "🏠",
    title: "Before & After Room Transformation",
    desc: "Before/After รูปเดียวกันในพื้นที่เดียวกัน — Viral Format ที่ได้ผลทุก Platform",
    opportunity: "Enoch: ขอถ่าย Before/After จากทุกงานติดตั้ง สะสม Content เป็น Portfolio",
  },
  {
    icon: "🎓",
    title: "Educational 'ไม่รู้ไม่ได้' Content",
    desc: "Content ที่สอนผู้บริโภคเรื่องพื้น SPC ก่อนซื้อ — สร้าง Trust และ SEO ไปพร้อมกัน",
    opportunity: "Enoch: สร้าง Blog + TikTok ตอบทุกคำถามที่ลูกค้าถามบ่อย เช่น 'พื้น SPC โก่งเพราะอะไร'",
  },
  {
    icon: "💰",
    title: "Transparent Pricing Content",
    desc: "Content ที่บอกราคา All-in ชัดเจน ไม่มีบวกเพิ่ม — ลูกค้ายุคนี้ต้องการความโปร่งใส",
    opportunity: "Enoch: ทำ 'คำนวณราคาพื้น' บน Website + TikTok Content 'งบ X บาท ปูพื้นได้กี่ตร.ม.'",
  },
  {
    icon: "🏭",
    title: "Factory Tour / Behind the Scenes",
    desc: "Content พา Follow ดูโรงงาน กระบวนการผลิต — สร้าง Trust ได้ดีมาก โดยเฉพาะในตลาด B2B",
    opportunity: "Enoch: ถ่าย Factory Tour โรงงานจีน — จุดแข็งที่ไม่มีคู่แข่งไทยคนไหนทำได้",
  },
];

const enochStrategies = [
  { color: "#e63946", num: "01", title: "Factory Story — 'ตรงจากโรงงาน'", desc: "สร้าง Content แสดงโรงงานที่จีน 180 ล้านหยวน — ไม่มีคู่แข่งไทยรายไหนทำได้ ใช้เป็น Trust Signal หลัก" },
  { color: "#2a9d8f", num: "02", title: "Design Premium — Vintage & Herringbone", desc: "เจาะ Niche ที่คู่แข่งส่วนใหญ่ไม่ได้ทำ เน้น Design-Conscious Customer ที่ยินดีจ่ายแพงขึ้น 20–30%" },
  { color: "#457b9d", num: "03", title: "TikTok Content First Strategy", desc: "เป็นเจ้าแรกในตลาด SPC ไทยที่ทำ TikTok Seriously — Timelapse, Before/After, Factory Tour" },
  { color: "#f4a261", num: "04", title: "Renovation Package 'ราคาเดียวจบ'", desc: "Package ออกแบบมาสำหรับ Renovator โดยเฉพาะ — วัสดุ+ช่าง+อุปกรณ์ ราคา All-in ไม่บวกเพิ่ม" },
  { color: "#9d4edd", num: "05", title: "B2B Dealer Program อย่างเป็นทางการ", desc: "เปิด Official Dealer Program ให้ช่าง, ผู้รับเหมา, ร้านค้า — สร้าง Network ที่คู่แข่งเล็กทำไม่ได้" },
  { color: "#22d3ee", num: "06", title: "DOMOTEX SEA Bangkok พ.ย. 2026", desc: "เข้าร่วมงานแสดงสินค้าระดับโลกที่ BITEC กทม. — เปิดตัว New Line และ Meet ลูกค้า B2B ระดับภูมิภาค" },
];

export default function App() {
  const [selectedComp, setSelectedComp] = useState(0);
  const [tab, setTab] = useState("overview");
  const comp = competitors[selectedComp];

  return (
    <div style={{ minHeight: "100vh", background: "#04080f", color: "#f1f5f9", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #04080f 0%, #0a0f1e 100%)", borderBottom: "1px solid #1e293b", padding: "28px 24px 20px" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#e63946", boxShadow: "0 0 10px #e63946" }} />
          <span style={{ color: "#e63946", fontSize: 9, fontWeight: 700, letterSpacing: 3 }}>COMPETITIVE INTELLIGENCE · ENOCH FLOORING THAILAND · 2026</span>
        </div>
        <h1 style={{ margin: 0, fontSize: "clamp(18px, 4vw, 28px)", fontWeight: 900 }}>
          <span style={{ color: "#f1f5f9" }}>วิเคราะห์คู่แข่ง 10 ราย </span>
          <span style={{ color: "#e63946" }}>เชิงลึก</span>
        </h1>
        <p style={{ color: "#475569", fontSize: 12, margin: "4px 0 16px" }}>จุดแข็ง · จุดอ่อน · กลยุทธ์ · Content Trends · และความได้เปรียบของ Enoch</p>

        {/* Tab Nav */}
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {[["overview","📊 ภาพรวม"],["detail","🔍 เจาะลึกรายบริษัท"],["content","📱 Content Trends"],["advantage","🏆 ความได้เปรียบ Enoch"]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              padding: "7px 14px", borderRadius: 6, border: "none", cursor: "pointer",
              fontSize: 11, fontWeight: tab === key ? 700 : 400, fontFamily: "inherit",
              background: tab === key ? "#e63946" : "#1e293b",
              color: tab === key ? "#fff" : "#64748b", transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 24px" }}>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
              {competitors.map((c, i) => (
                <div key={c.id} onClick={() => { setSelectedComp(i); setTab("detail"); }}
                  style={{ background: "#0a0f1e", border: `1px solid ${c.color}40`, borderRadius: 10, padding: 16, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = c.color}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${c.color}40`}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff" }}>{c.logo}</div>
                      <div>
                        <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14 }}>{c.name}</div>
                        <div style={{ color: "#475569", fontSize: 10 }}>{c.priceRange}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: 9, fontWeight: 700, color: c.tierColor, background: `${c.tierColor}20`, padding: "2px 7px", borderRadius: 4 }}>{c.tier}</span>
                  </div>
                  <div style={{ color: "#64748b", fontSize: 11, marginBottom: 8 }}>{c.position}</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <div style={{ flex: 1, background: "#1e293b", borderRadius: 6, padding: "6px 8px" }}>
                      <div style={{ color: "#22d3ee", fontSize: 9, fontWeight: 700, marginBottom: 2 }}>จุดแข็งหลัก</div>
                      <div style={{ color: "#94a3b8", fontSize: 10, lineHeight: 1.4 }}>{c.strengths[0]}</div>
                    </div>
                    <div style={{ flex: 1, background: "#1e293b", borderRadius: 6, padding: "6px 8px" }}>
                      <div style={{ color: "#f87171", fontSize: 9, fontWeight: 700, marginBottom: 2 }}>จุดอ่อนหลัก</div>
                      <div style={{ color: "#94a3b8", fontSize: 10, lineHeight: 1.4 }}>{c.weaknesses[0]}</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 8, textAlign: "right", color: "#475569", fontSize: 10 }}>คลิกเพื่อดูเพิ่มเติม →</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DETAIL TAB */}
        {tab === "detail" && (
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "220px 1fr" }}>
            {/* Sidebar */}
            <div>
              <div style={{ color: "#475569", fontSize: 10, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>เลือกบริษัท</div>
              {competitors.map((c, i) => (
                <div key={c.id} onClick={() => setSelectedComp(i)}
                  style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 10px", borderRadius: 8, marginBottom: 4, cursor: "pointer",
                    background: selectedComp === i ? `${c.color}25` : "transparent",
                    border: selectedComp === i ? `1px solid ${c.color}` : "1px solid transparent",
                  }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: "#fff", flexShrink: 0 }}>{c.logo}</div>
                  <div>
                    <div style={{ color: selectedComp === i ? "#f1f5f9" : "#94a3b8", fontSize: 12, fontWeight: selectedComp === i ? 700 : 400 }}>{c.name}</div>
                    <div style={{ color: c.tierColor, fontSize: 9 }}>{c.tier}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Content */}
            <div>
              {/* Header */}
              <div style={{ background: `linear-gradient(135deg, ${comp.color}30, #0a0f1e)`, border: `1px solid ${comp.color}50`, borderRadius: 12, padding: 20, marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: comp.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#fff", flexShrink: 0 }}>{comp.logo}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                      <span style={{ color: "#f1f5f9", fontSize: 20, fontWeight: 900 }}>{comp.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: comp.tierColor, background: `${comp.tierColor}20`, padding: "2px 8px", borderRadius: 4 }}>{comp.tier}</span>
                    </div>
                    <div style={{ color: "#64748b", fontSize: 12, marginBottom: 6 }}>{comp.fullName}</div>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      <span style={{ color: "#94a3b8", fontSize: 11 }}>💰 {comp.priceRange}</span>
                      <span style={{ color: "#94a3b8", fontSize: 11 }}>🎯 {comp.position}</span>
                      <span style={{ color: "#94a3b8", fontSize: 11 }}>🌐 {comp.website}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
                {/* Strengths */}
                <div style={{ background: "#0a0f1e", border: "1px solid #22d3ee30", borderRadius: 10, padding: 16 }}>
                  <div style={{ color: "#22d3ee", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>✅ จุดแข็ง</div>
                  {comp.strengths.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: "#22d3ee", fontSize: 12, flexShrink: 0 }}>›</span>
                      <span style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>

                {/* Weaknesses */}
                <div style={{ background: "#0a0f1e", border: "1px solid #f8717130", borderRadius: 10, padding: 16 }}>
                  <div style={{ color: "#f87171", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>❌ จุดอ่อน</div>
                  {comp.weaknesses.map((w, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: "#f87171", fontSize: 12, flexShrink: 0 }}>›</span>
                      <span style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{w}</span>
                    </div>
                  ))}
                </div>

                {/* Strategy */}
                <div style={{ background: "#0a0f1e", border: "1px solid #fbbf2430", borderRadius: 10, padding: 16 }}>
                  <div style={{ color: "#fbbf24", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>🎯 กลยุทธ์ที่ใช้</div>
                  {comp.strategy.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: "#fbbf24", fontSize: 12, flexShrink: 0 }}>›</span>
                      <span style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>

                {/* Content Trends */}
                <div style={{ background: "#0a0f1e", border: "1px solid #a78bfa30", borderRadius: 10, padding: 16 }}>
                  <div style={{ color: "#a78bfa", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 12 }}>📱 Content ที่ใช้ขาย</div>
                  {comp.contentTrends.map((c, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: "#a78bfa", fontSize: 12, flexShrink: 0 }}>›</span>
                      <span style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enoch Advantage */}
              <div style={{ background: "linear-gradient(135deg, #e6394615, #0a0f1e)", border: "1px solid #e63946", borderRadius: 10, padding: 16, marginTop: 12 }}>
                <div style={{ color: "#e63946", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>🏆 Enoch ได้เปรียบอย่างไร?</div>
                <div style={{ color: "#fca5a5", fontSize: 13, lineHeight: 1.7 }}>{comp.enochAdvantage}</div>
              </div>
            </div>
          </div>
        )}

        {/* CONTENT TRENDS TAB */}
        {tab === "content" && (
          <div>
            <div style={{ color: "#64748b", fontSize: 13, marginBottom: 20, lineHeight: 1.6 }}>
              Content Trends ที่คู่แข่งใช้และที่ Enoch ควรทำให้ดีกว่า — เพื่อ Dominate ทุก Platform
            </div>
            <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", marginBottom: 30 }}>
              {globalContentTrends.map((t, i) => (
                <div key={i} style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{t.icon}</div>
                  <div style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{t.title}</div>
                  <div style={{ color: "#64748b", fontSize: 12, lineHeight: 1.6, marginBottom: 12 }}>{t.desc}</div>
                  <div style={{ background: "#e6394615", border: "1px solid #e6394640", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ color: "#e63946", fontSize: 10, fontWeight: 700, marginBottom: 4 }}>💡 Enoch ควรทำ</div>
                    <div style={{ color: "#fca5a5", fontSize: 11, lineHeight: 1.5 }}>{t.opportunity}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Content Calendar Suggestion */}
            <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, padding: 20 }}>
              <div style={{ color: "#22d3ee", fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16 }}>📅 Content Calendar ที่แนะนำสำหรับ Enoch (รายสัปดาห์)</div>
              <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
                {[
                  { day: "จันทร์", content: "TikTok: Timelapse งานติดตั้งสัปดาห์ที่แล้ว", color: "#e63946" },
                  { day: "อังคาร", content: "Facebook: Before/After รูปโปรเจคล่าสุด", color: "#457b9d" },
                  { day: "พุธ", content: "Blog: ตอบคำถาม SEO เช่น 'พื้น SPC ราคาเท่าไหร่'", color: "#2a9d8f" },
                  { day: "พฤหัส", content: "TikTok: Education 'ทำไมต้องเลือก Virgin SPC'", color: "#f4a261" },
                  { day: "ศุกร์", content: "LINE Broadcast: โปรโมชั่นสุดสัปดาห์", color: "#9d4edd" },
                  { day: "เสาร์", content: "TikTok: Factory Tour หรือ Behind the Scenes", color: "#22d3ee" },
                  { day: "อาทิตย์", content: "Instagram: Design Inspiration Vintage/Herringbone", color: "#f87171" },
                ].map((d, i) => (
                  <div key={i} style={{ background: "#1e293b", borderRadius: 8, padding: "10px 12px", borderLeft: `3px solid ${d.color}` }}>
                    <div style={{ color: d.color, fontSize: 11, fontWeight: 700, marginBottom: 4 }}>{d.day}</div>
                    <div style={{ color: "#94a3b8", fontSize: 11, lineHeight: 1.4 }}>{d.content}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ADVANTAGE TAB */}
        {tab === "advantage" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, #e6394610, #0a0f1e)", border: "1px solid #e6394640", borderRadius: 12, padding: 20, marginBottom: 20 }}>
              <div style={{ color: "#e63946", fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>🏆 ENOCH COMPETITIVE ADVANTAGE SUMMARY</div>
              <div style={{ color: "#f1f5f9", fontSize: 14, lineHeight: 1.8 }}>
                จากการวิเคราะห์คู่แข่ง 10 ราย Enoch มีจุดแข็งเฉพาะตัว 1 อย่างที่ไม่มีคู่แข่งไทยรายไหนมี —
                <span style={{ color: "#fbbf24", fontWeight: 700 }}> "เป็นเจ้าของโรงงาน 180 ล้านหยวนในจีน"</span> ซึ่งหมายถึงควบคุมต้นทุน คุณภาพ และ Spec ได้โดยตรง
              </div>
            </div>

            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", marginBottom: 20 }}>
              {enochStrategies.map((s, i) => (
                <div key={i} style={{ background: "#0a0f1e", border: `1px solid ${s.color}40`, borderRadius: 12, padding: 18 }}>
                  <div style={{ color: s.color, fontSize: 28, fontWeight: 900, opacity: 0.3, lineHeight: 1, marginBottom: 6 }}>{s.num}</div>
                  <div style={{ color: "#f1f5f9", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{s.title}</div>
                  <div style={{ color: "#64748b", fontSize: 12, lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              ))}
            </div>

            {/* Competitor Matrix */}
            <div style={{ background: "#0a0f1e", border: "1px solid #1e293b", borderRadius: 12, overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", borderBottom: "1px solid #1e293b", color: "#f1f5f9", fontSize: 12, fontWeight: 700 }}>
                📊 Competitive Matrix — เปรียบเทียบ Feature สำคัญ
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                  <thead>
                    <tr style={{ background: "#1e293b" }}>
                      <th style={{ padding: "10px 14px", color: "#94a3b8", textAlign: "left", whiteSpace: "nowrap" }}>บริษัท</th>
                      {["โรงงานเอง","ราคาแข่งขัน","Design Premium","TikTok Content","B2B Program","ส่งออก ASEAN"].map(h => (
                        <th key={h} style={{ padding: "10px 12px", color: "#94a3b8", textAlign: "center", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "🔴 Enoch", vals: [true,true,true,true,false,true], highlight: true },
                      { name: "Double Floor", vals: [false,false,false,false,false,false] },
                      { name: "LEOWOOD", vals: [false,true,false,false,false,false] },
                      { name: "CCTFLOORING", vals: [false,true,false,false,true,false] },
                      { name: "Colosio", vals: [false,false,true,false,false,false] },
                      { name: "SANLIN WOOD", vals: [false,true,false,true,false,false] },
                      { name: "B.P. Floor", vals: [false,false,true,false,false,false] },
                      { name: "German Standard", vals: [false,false,false,false,false,false] },
                      { name: "SCG/COTTO", vals: [true,false,false,false,false,false] },
                      { name: "I.D. Decoration", vals: [false,false,false,false,false,false] },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #1e293b", background: row.highlight ? "#e6394410" : i%2===0 ? "transparent" : "#050810" }}>
                        <td style={{ padding: "10px 14px", color: row.highlight ? "#fca5a5" : "#94a3b8", fontWeight: row.highlight ? 700 : 400 }}>{row.name}</td>
                        {row.vals.map((v, j) => (
                          <td key={j} style={{ padding: "10px 12px", textAlign: "center", fontSize: 14 }}>
                            {v ? <span style={{ color: "#22d3ee" }}>✅</span> : <span style={{ color: "#334155" }}>—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ marginTop: 16, padding: "14px 18px", background: "#fbbf2410", border: "1px solid #fbbf2440", borderRadius: 10 }}>
              <div style={{ color: "#fbbf24", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>💡 KEY INSIGHT</div>
              <div style={{ color: "#fde68a", fontSize: 12, lineHeight: 1.7 }}>
                Enoch เป็นบริษัทเดียวในตาราง 10 รายที่มีทั้ง <strong>โรงงานเอง + ราคาแข่งขัน + Design Premium + TikTok + ศักยภาพส่งออก ASEAN</strong> ในเวลาเดียวกัน
                นี่คือ Unfair Advantage ที่ต้องรีบสื่อสารให้ตลาดรู้ก่อนที่คู่แข่งจะพัฒนาตาม
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
