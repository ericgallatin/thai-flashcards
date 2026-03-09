import { useState, useEffect, useCallback } from "react";

// ── Palette ───────────────────────────────────────────────────────────────────
const C = {
  bg:         "#0D1117",
  surface:    "#161B22",
  card:       "#1C2333",
  border:     "#30363D",
  accent:     "#F0A500",
  accentDim:  "#F0A50020",
  red:        "#FF6B6B",
  redDim:     "#FF6B6B20",
  green:      "#4CAF82",
  greenDim:   "#4CAF8220",
  blue:       "#58A6FF",
  blueDim:    "#58A6FF20",
  muted:      "#8B949E",
  text:       "#E6EDF3",
  soft:       "#C9D1D9",
};

// ── Full DLI Thai Basic Course Vocabulary ─────────────────────────────────────
const VOCAB = [
  // ILR 1 · Ch 1–8
  { thai:"สวัสดี", rom:"sawatdee", en:"Hi / Hello", level:1, pos:"Interjection", ch:1 },
  { thai:"ค่ะ", rom:"kha", en:"Polite particle (female)", level:1, pos:"Particle", ch:1 },
  { thai:"ครับ", rom:"khrap", en:"Polite particle (male)", level:1, pos:"Particle", ch:1 },
  { thai:"สบายดีหรือ", rom:"sabaydee reu", en:"How are you?", level:1, pos:"Phrase", ch:1 },
  { thai:"ผม", rom:"phom", en:"I (male speaker)", level:1, pos:"Pronoun", ch:1 },
  { thai:"สบายดี", rom:"sabaydee", en:"I am fine", level:1, pos:"Phrase", ch:1 },
  { thai:"ขอบคุณ", rom:"khob khun", en:"Thank you", level:1, pos:"Verb", ch:1 },
  { thai:"คุณ", rom:"khun", en:"You", level:1, pos:"Pronoun", ch:1 },
  { thai:"ดิฉัน", rom:"di chan", en:"I (female speaker)", level:1, pos:"Pronoun", ch:1 },
  { thai:"ไม่เป็นไร", rom:"mai pen rai", en:"You're welcome / No problem", level:1, pos:"Phrase", ch:1 },
  { thai:"เรา", rom:"rao", en:"I (informal) / We", level:1, pos:"Pronoun", ch:1 },
  { thai:"ฉัน", rom:"chan", en:"I (male and female)", level:1, pos:"Pronoun", ch:1 },
  { thai:"เขา", rom:"khao", en:"He / She / They", level:1, pos:"Pronoun", ch:1 },
  { thai:"ไป", rom:"pai", en:"Go", level:1, pos:"Verb", ch:1 },
  { thai:"จะ", rom:"ja", en:"Will / Shall / Going to", level:1, pos:"Aux. Verb", ch:1 },
  { thai:"ธุระ", rom:"thura", en:"Errands / Personal engagement", level:1, pos:"Noun", ch:1 },
  { thai:"ชื่อ", rom:"chue", en:"Name / To be named", level:1, pos:"Noun/Verb", ch:2 },
  { thai:"อะไร", rom:"a rai", en:"What", level:1, pos:"Pronoun", ch:2 },
  { thai:"ขอโทษ", rom:"kho thot", en:"Excuse me / Sorry", level:1, pos:"Verb", ch:2 },
  { thai:"นามสกุล", rom:"nam sakun", en:"Last name", level:1, pos:"Noun", ch:2 },
  { thai:"ว่า", rom:"wa", en:"That (conjunction)", level:1, pos:"Conjunction", ch:2 },
  { thai:"ประเทศ", rom:"prathet", en:"Country", level:1, pos:"Noun", ch:3 },
  { thai:"คน", rom:"khon", en:"Person", level:1, pos:"Noun", ch:3 },
  { thai:"รัฐ", rom:"rat", en:"State", level:1, pos:"Noun", ch:3 },
  { thai:"เมือง", rom:"mueang", en:"City", level:1, pos:"Noun", ch:3 },
  { thai:"เมืองหลวง", rom:"mueang luang", en:"Capital city", level:1, pos:"Noun", ch:3 },
  { thai:"สัญชาติ", rom:"sanchat", en:"Nationality", level:1, pos:"Noun", ch:3 },
  { thai:"ภาษาไทย", rom:"phasa thai", en:"Thai language", level:1, pos:"Noun", ch:4 },
  { thai:"อ่าน", rom:"an", en:"Read", level:1, pos:"Verb", ch:4 },
  { thai:"เปิด", rom:"poet", en:"Open", level:1, pos:"Verb", ch:4 },
  { thai:"ปิด", rom:"pit", en:"Close", level:1, pos:"Verb", ch:4 },
  { thai:"วัน", rom:"wan", en:"Day", level:1, pos:"Noun", ch:4 },
  { thai:"ได้", rom:"dai", en:"Can / To be able to", level:1, pos:"Aux. Verb", ch:5 },
  { thai:"เขียน", rom:"khian", en:"To write", level:1, pos:"Verb", ch:5 },
  { thai:"พูด", rom:"phut", en:"To speak", level:1, pos:"Verb", ch:5 },
  { thai:"เพื่อน", rom:"pheuan", en:"Friend", level:1, pos:"Noun", ch:5 },
  { thai:"แม่", rom:"mae", en:"Mother", level:1, pos:"Noun", ch:5 },
  { thai:"พ่อ", rom:"pho", en:"Father", level:1, pos:"Noun", ch:5 },
  { thai:"อยู่", rom:"yu", en:"To be / To live / To reside", level:1, pos:"Verb", ch:5 },
  { thai:"แต่งงาน", rom:"taeng ngan", en:"To marry", level:1, pos:"Verb", ch:5 },
  { thai:"ปี", rom:"pi", en:"Year", level:1, pos:"Noun", ch:5 },
  { thai:"ภรรยา", rom:"phan raya", en:"Wife", level:1, pos:"Noun", ch:5 },
  { thai:"สามี", rom:"sami", en:"Husband", level:1, pos:"Noun", ch:5 },
  { thai:"ลูก", rom:"luk", en:"Child / Children", level:1, pos:"Noun", ch:5 },
  { thai:"ลูกสาว", rom:"luk sao", en:"Daughter", level:1, pos:"Noun", ch:5 },
  { thai:"ลูกชาย", rom:"luk chai", en:"Son", level:1, pos:"Noun", ch:5 },
  { thai:"อายุ", rom:"ayu", en:"Age", level:1, pos:"Noun", ch:5 },
  { thai:"ครอบครัว", rom:"khrob khruia", en:"Family", level:1, pos:"Noun", ch:5 },
  { thai:"ปู่", rom:"pu", en:"Grandfather (paternal)", level:1, pos:"Noun", ch:5 },
  { thai:"ย่า", rom:"ya", en:"Grandmother (paternal)", level:1, pos:"Noun", ch:5 },
  { thai:"พี่น้อง", rom:"phi nong", en:"Sibling", level:1, pos:"Noun", ch:6 },
  { thai:"พี่ชาย", rom:"phi chai", en:"Older brother", level:1, pos:"Noun", ch:6 },
  { thai:"น้องสาว", rom:"nong sao", en:"Younger sister", level:1, pos:"Noun", ch:6 },
  { thai:"แฟน", rom:"faen", en:"Boyfriend / Girlfriend", level:1, pos:"Noun", ch:6 },
  { thai:"หย่า", rom:"ya", en:"To divorce", level:1, pos:"Verb", ch:6 },
  { thai:"บ้าน", rom:"ban", en:"House / Home", level:1, pos:"Noun", ch:6 },
  { thai:"งานวันเกิด", rom:"ngan wan koet", en:"Birthday party", level:1, pos:"Noun", ch:6 },
  { thai:"งานแต่งงาน", rom:"ngan taeng ngan", en:"Wedding", level:1, pos:"Noun", ch:6 },
  { thai:"ทำงาน", rom:"tham ngan", en:"To work", level:1, pos:"Verb", ch:7 },
  { thai:"ทหาร", rom:"thahan", en:"Military / Service person", level:1, pos:"Noun", ch:7 },
  { thai:"ทหารบก", rom:"thahan bok", en:"Soldier", level:1, pos:"Noun", ch:7 },
  { thai:"นาน", rom:"nan", en:"Long (time)", level:1, pos:"Adverb", ch:7 },
  { thai:"เดือน", rom:"duean", en:"Month", level:1, pos:"Noun", ch:7 },
  { thai:"นายสิบ", rom:"nai sip", en:"NCO (non-commissioned officer)", level:1, pos:"Noun", ch:7 },
  { thai:"นายทหาร", rom:"nai thahan", en:"Officer (military)", level:1, pos:"Noun", ch:7 },
  { thai:"ยศ", rom:"yot", en:"Rank", level:1, pos:"Noun", ch:7 },
  { thai:"บริษัท", rom:"borrisat", en:"Company / Firm", level:1, pos:"Noun", ch:7 },
  { thai:"พยาบาล", rom:"phayaban", en:"Nurse", level:1, pos:"Noun", ch:7 },
  { thai:"โรงพยาบาล", rom:"rong phayaban", en:"Hospital", level:1, pos:"Noun", ch:7 },
  { thai:"หมอ", rom:"mo", en:"Doctor", level:1, pos:"Noun", ch:7 },
  { thai:"ครู", rom:"khru", en:"Teacher / Instructor", level:1, pos:"Noun", ch:7 },
  { thai:"โรงเรียน", rom:"rong rian", en:"School", level:1, pos:"Noun", ch:7 },
  { thai:"ถนน", rom:"thanon", en:"Road / Street", level:1, pos:"Noun", ch:8 },
  { thai:"โทรศัพท์", rom:"thorasat", en:"Phone / To phone", level:1, pos:"Noun/Verb", ch:8 },
  { thai:"มือถือ", rom:"mue thue", en:"Cell phone", level:1, pos:"Noun", ch:8 },
  { thai:"ธนาคาร", rom:"thanakhan", en:"Bank", level:1, pos:"Noun", ch:8 },
  { thai:"โรงแรม", rom:"rong raem", en:"Hotel", level:1, pos:"Noun", ch:8 },
  { thai:"พรุ่งนี้", rom:"phrung ni", en:"Tomorrow", level:1, pos:"Adverb", ch:8 },
  { thai:"เมื่อวานนี้", rom:"muea wan ni", en:"Yesterday", level:1, pos:"Adverb", ch:8 },
  { thai:"วันนี้", rom:"wan ni", en:"Today", level:1, pos:"Adverb", ch:8 },
  // ILR 2 · Ch 9–16
  { thai:"รถไฟ", rom:"rot fai", en:"Train", level:2, pos:"Noun", ch:9 },
  { thai:"เครื่องบิน", rom:"khrueang bin", en:"Airplane", level:2, pos:"Noun", ch:9 },
  { thai:"รถยนต์", rom:"rot yon", en:"Car / Automobile", level:2, pos:"Noun", ch:9 },
  { thai:"สถานี", rom:"sathani", en:"Station", level:2, pos:"Noun", ch:9 },
  { thai:"สนามบิน", rom:"sanam bin", en:"Airport", level:2, pos:"Noun", ch:9 },
  { thai:"ตั๋ว", rom:"tua", en:"Ticket", level:2, pos:"Noun", ch:9 },
  { thai:"ซื้อ", rom:"sue", en:"To buy", level:2, pos:"Verb", ch:9 },
  { thai:"ชั่วโมง", rom:"chua mong", en:"Hour", level:2, pos:"Noun", ch:9 },
  { thai:"ราคา", rom:"rakha", en:"Price", level:2, pos:"Noun", ch:9 },
  { thai:"บัตรเครดิต", rom:"bat credit", en:"Credit card", level:2, pos:"Noun", ch:9 },
  { thai:"เงินสด", rom:"ngoen sot", en:"Cash", level:2, pos:"Noun", ch:9 },
  { thai:"จ่าย", rom:"jai", en:"To pay", level:2, pos:"Verb", ch:9 },
  { thai:"ข่าว", rom:"khao", en:"News", level:2, pos:"Noun", ch:9 },
  { thai:"บัญชี", rom:"banchi", en:"Account", level:2, pos:"Noun", ch:10 },
  { thai:"ดอกเบี้ย", rom:"dok bia", en:"Interest (money)", level:2, pos:"Noun", ch:10 },
  { thai:"ฝาก", rom:"fak", en:"To deposit", level:2, pos:"Verb", ch:10 },
  { thai:"ถอน", rom:"thon", en:"To withdraw", level:2, pos:"Verb", ch:10 },
  { thai:"โอน", rom:"on", en:"To transfer", level:2, pos:"Verb", ch:10 },
  { thai:"สาขา", rom:"sakha", en:"Branch", level:2, pos:"Noun", ch:10 },
  { thai:"หนังสือเดินทาง", rom:"nangsu doen thang", en:"Passport", level:2, pos:"Noun", ch:10 },
  { thai:"ร้านอาหาร", rom:"ran ahan", en:"Restaurant", level:2, pos:"Noun", ch:11 },
  { thai:"สั่ง", rom:"sang", en:"To order", level:2, pos:"Verb", ch:11 },
  { thai:"อร่อย", rom:"aroy", en:"Delicious", level:2, pos:"Adj.", ch:11 },
  { thai:"เผ็ด", rom:"phet", en:"Spicy / Hot", level:2, pos:"Adj.", ch:11 },
  { thai:"ต้มยำกุ้ง", rom:"tom yam kung", en:"Sour shrimp soup", level:2, pos:"Noun", ch:11 },
  { thai:"แกงเขียวหวาน", rom:"kaeng khiao wan", en:"Green curry", level:2, pos:"Noun", ch:11 },
  { thai:"ข้าวเหนียว", rom:"khao niao", en:"Sticky rice", level:2, pos:"Noun", ch:11 },
  { thai:"ตลาด", rom:"talat", en:"Market", level:2, pos:"Noun", ch:11 },
  { thai:"แพง", rom:"phaeng", en:"Expensive", level:2, pos:"Adj.", ch:11 },
  { thai:"ถูก", rom:"thuk", en:"Cheap / Correct", level:2, pos:"Adj.", ch:11 },
  { thai:"ลด", rom:"lot", en:"To reduce / Discount", level:2, pos:"Verb", ch:11 },
  { thai:"ส่ง", rom:"song", en:"To send", level:2, pos:"Verb", ch:11 },
  { thai:"จดหมาย", rom:"chotmai", en:"Mail / Letter", level:2, pos:"Noun", ch:11 },
  { thai:"แสตมป์", rom:"sa taem", en:"Stamp", level:2, pos:"Noun", ch:11 },
  { thai:"ไม่สบาย", rom:"mai sabai", en:"Sick / Not well", level:2, pos:"Adj.", ch:12 },
  { thai:"เป็นหวัด", rom:"pen wat", en:"To have a cold", level:2, pos:"Verb", ch:12 },
  { thai:"ปวดหัว", rom:"puat hua", en:"Headache", level:2, pos:"Verb", ch:12 },
  { thai:"ไข้", rom:"khai", en:"Fever", level:2, pos:"Noun", ch:12 },
  { thai:"ยา", rom:"ya", en:"Medicine / Drug", level:2, pos:"Noun", ch:12 },
  { thai:"หมอฟัน", rom:"mo fan", en:"Dentist", level:2, pos:"Noun", ch:12 },
  { thai:"ออกกำลัง", rom:"ok kamlang", en:"To exercise", level:2, pos:"Verb", ch:12 },
  { thai:"ความดันโลหิต", rom:"khwam dan lohit", en:"Blood pressure", level:2, pos:"Noun", ch:12 },
  { thai:"กองกำลัง", rom:"kong kamlang", en:"Forces", level:2, pos:"Noun", ch:13 },
  { thai:"ชายแดน", rom:"chai daen", en:"Border", level:2, pos:"Noun", ch:13 },
  { thai:"ศูนย์บัญชาการ", rom:"sun banchakar", en:"Command center", level:2, pos:"Noun", ch:13 },
  { thai:"ภารกิจ", rom:"pharakit", en:"Mission", level:2, pos:"Noun", ch:13 },
  { thai:"สงคราม", rom:"songkhram", en:"War", level:2, pos:"Noun", ch:13 },
  { thai:"ลาดตระเวน", rom:"lat trawan", en:"To patrol", level:2, pos:"Verb", ch:13 },
  { thai:"อาวุธ", rom:"awut", en:"Weapon", level:2, pos:"Noun", ch:13 },
  { thai:"กระสุน", rom:"krasun", en:"Ammunition / Bullet", level:2, pos:"Noun", ch:13 },
  { thai:"แผนที่", rom:"phaenthi", en:"Map", level:2, pos:"Noun", ch:13 },
  { thai:"ระเบิด", rom:"raboet", en:"Bomb / Explosive", level:2, pos:"Noun", ch:13 },
  { thai:"เรือดำน้ำ", rom:"ruea dam nam", en:"Submarine", level:2, pos:"Noun", ch:13 },
  { thai:"เครื่องบินรบ", rom:"khrueang bin rob", en:"Fighter aircraft", level:2, pos:"Noun", ch:13 },
  { thai:"ทะเลทราย", rom:"thale sai", en:"Desert", level:2, pos:"Noun", ch:14 },
  { thai:"ฝน", rom:"fon", en:"Rain", level:2, pos:"Noun", ch:14 },
  { thai:"ภูเขา", rom:"phu khao", en:"Mountain", level:2, pos:"Noun", ch:14 },
  { thai:"มรสุม", rom:"morasum", en:"Monsoon", level:2, pos:"Noun", ch:14 },
  { thai:"น้ำท่วม", rom:"nam thuam", en:"Flood", level:2, pos:"Noun/Verb", ch:14 },
  { thai:"พายุ", rom:"phayu", en:"Storm", level:2, pos:"Noun", ch:14 },
  { thai:"แผ่นดินไหว", rom:"phaendin wai", en:"Earthquake", level:2, pos:"Noun", ch:14 },
  { thai:"อุณหภูมิ", rom:"un haphumii", en:"Temperature", level:2, pos:"Noun", ch:14 },
  { thai:"รัฐบาล", rom:"ratthaban", en:"Government", level:2, pos:"Noun", ch:15 },
  { thai:"ความปลอดภัย", rom:"khwam plotphai", en:"Safety / Security", level:2, pos:"Noun", ch:15 },
  { thai:"สัญญา", rom:"sanya", en:"Contract / Agreement", level:2, pos:"Noun/Verb", ch:15 },
  { thai:"ระยะทาง", rom:"raya thang", en:"Distance", level:2, pos:"Noun", ch:15 },
  { thai:"การจราจร", rom:"kan chara chon", en:"Traffic", level:2, pos:"Noun", ch:15 },
  { thai:"ไข้เลือดออก", rom:"khai lueat ok", en:"Dengue fever", level:2, pos:"Noun", ch:16 },
  { thai:"โรคติดต่อ", rom:"rok tittho", en:"Communicable disease", level:2, pos:"Noun", ch:16 },
  { thai:"ระบาด", rom:"rabat", en:"To spread (disease)", level:2, pos:"Verb", ch:16 },
  { thai:"วัคซีน", rom:"wak sin", en:"Vaccine", level:2, pos:"Noun", ch:16 },
  { thai:"สุขภาพ", rom:"sukhaphap", en:"Health", level:2, pos:"Noun", ch:16 },
  { thai:"กายภาพบำบัด", rom:"kayaphap bambat", en:"Physical therapy", level:2, pos:"Noun", ch:16 },
  // ILR 3 · Ch 17–24
  { thai:"ศุลกากร", rom:"sunlakakhon", en:"Customs", level:3, pos:"Noun", ch:17 },
  { thai:"ยาเสพติด", rom:"ya sep tit", en:"Narcotic drugs", level:3, pos:"Noun", ch:17 },
  { thai:"กฎหมาย", rom:"kotmai", en:"Law", level:3, pos:"Noun", ch:17 },
  { thai:"ผิดกฎหมาย", rom:"phit kotmai", en:"Illegal", level:3, pos:"Adj.", ch:17 },
  { thai:"ถูกกฎหมาย", rom:"thuk kotmai", en:"Legal", level:3, pos:"Adj.", ch:17 },
  { thai:"จับ", rom:"chap", en:"To arrest / To catch", level:3, pos:"Verb", ch:17 },
  { thai:"ความมั่นคงปลอดภัย", rom:"khwam mankhong plotphai", en:"Security", level:3, pos:"Noun", ch:17 },
  { thai:"อุบัติเหตุ", rom:"ubattihet", en:"Accident", level:3, pos:"Noun", ch:17 },
  { thai:"ประวัติศาสตร์", rom:"prawattisat", en:"History", level:3, pos:"Noun", ch:18 },
  { thai:"พระมหากษัตริย์", rom:"phra maha kasat", en:"King", level:3, pos:"Noun", ch:18 },
  { thai:"การปกครอง", rom:"kan pokkhrong", en:"Governing / Form of government", level:3, pos:"Noun", ch:18 },
  { thai:"ประชาธิปไตย", rom:"prachathipatai", en:"Democracy", level:3, pos:"Noun", ch:18 },
  { thai:"รัฐธรรมนูญ", rom:"rattha thamma nun", en:"Constitution", level:3, pos:"Noun", ch:18 },
  { thai:"ราชาธิปไตย", rom:"racha thipatai", en:"Absolute monarchy", level:3, pos:"Noun", ch:18 },
  { thai:"รัฐประหาร", rom:"rat pra han", en:"Coup d'état", level:3, pos:"Noun", ch:18 },
  { thai:"เผด็จการ", rom:"phadet kan", en:"Dictatorship", level:3, pos:"Noun", ch:18 },
  { thai:"อำนาจ", rom:"amnat", en:"Power", level:3, pos:"Noun", ch:18 },
  { thai:"วัฒนธรรม", rom:"watthanatham", en:"Culture", level:3, pos:"Noun", ch:18 },
  { thai:"ศาสนา", rom:"satsana", en:"Religion", level:3, pos:"Noun", ch:18 },
  { thai:"ศิลปะ", rom:"sinlapa", en:"Art", level:3, pos:"Noun", ch:18 },
  { thai:"สถานการณ์", rom:"sathankarn", en:"Situation / Condition", level:3, pos:"Noun", ch:19 },
  { thai:"ผู้ก่อการร้าย", rom:"phu ko kan rai", en:"Terrorist", level:3, pos:"Noun", ch:19 },
  { thai:"ต่อต้านการก่อการร้าย", rom:"tothan kan ko kan rai", en:"Anti-terrorism", level:3, pos:"Verb", ch:19 },
  { thai:"สอบสวน", rom:"sop suan", en:"To investigate", level:3, pos:"Verb", ch:19 },
  { thai:"ระเบิดพลีชีพ", rom:"raboet phli chip", en:"Suicide bomb", level:3, pos:"Noun", ch:19 },
  { thai:"สังคม", rom:"sangkhom", en:"Society", level:3, pos:"Noun", ch:19 },
  { thai:"เศรษฐกิจ", rom:"setthakit", en:"Economy", level:3, pos:"Noun", ch:19 },
  { thai:"ค่าครองชีพ", rom:"kha khrong chip", en:"Cost of living", level:3, pos:"Noun", ch:19 },
  { thai:"ลงทุน", rom:"long thun", en:"To invest", level:3, pos:"Verb", ch:22 },
  { thai:"ตลาดหุ้น", rom:"talat hun", en:"Stock market", level:3, pos:"Noun", ch:22 },
  { thai:"เงินเฟ้อ", rom:"ngoen foe", en:"Inflation", level:3, pos:"Noun", ch:22 },
  { thai:"การศึกษา", rom:"kan sueksa", en:"Education", level:3, pos:"Noun", ch:22 },
  { thai:"นักการเมือง", rom:"nak kanmueang", en:"Politician", level:3, pos:"Noun", ch:24 },
  { thai:"นายกรัฐมนตรี", rom:"nayok rattha montri", en:"Prime minister", level:3, pos:"Noun", ch:24 },
  { thai:"การเลือกตั้ง", rom:"kan lueaktang", en:"Election", level:3, pos:"Noun", ch:24 },
  { thai:"ประธานาธิบดี", rom:"prathanathiobodi", en:"President", level:3, pos:"Noun", ch:24 },
  { thai:"สันติภาพ", rom:"santiphap", en:"Peace", level:3, pos:"Noun", ch:24 },
  { thai:"เจรจา", rom:"choracha", en:"To negotiate", level:3, pos:"Verb", ch:24 },
  { thai:"ทุจริต", rom:"thutchrit", en:"Corruption / Dishonesty", level:3, pos:"Noun/Verb", ch:24 },
  { thai:"วินัย", rom:"winai", en:"Discipline", level:3, pos:"Noun", ch:24 },
  { thai:"ผู้บังคับบัญชา", rom:"phu bangkhap banchakar", en:"Commander", level:3, pos:"Noun", ch:24 },
  { thai:"ฆาตกรรม", rom:"khatakam", en:"Murder", level:3, pos:"Noun", ch:24 },
  { thai:"อาชญากรรม", rom:"atchayakam", en:"Crime", level:3, pos:"Noun", ch:24 },
  { thai:"การข่าว", rom:"kan khao", en:"Intelligence", level:3, pos:"Noun", ch:24 },
  { thai:"ปฏิบัติการจิตวิทยา", rom:"patibat kan chitwitthaya", en:"Psychological operation (PSYOP)", level:3, pos:"Noun", ch:24 },
  { thai:"กองร้อย", rom:"kong roi", en:"Company (military unit)", level:3, pos:"Noun", ch:13 },
  { thai:"หมวด", rom:"muat", en:"Platoon", level:3, pos:"Noun", ch:13 },
  { thai:"หมู่", rom:"mu", en:"Squad", level:3, pos:"Noun", ch:13 },
  { thai:"เรือบรรทุกเครื่องบิน", rom:"ruea bantuk khrueang bin", en:"Aircraft carrier", level:3, pos:"Noun", ch:13 },
  { thai:"กระทรวงกลาโหม", rom:"krasuang kla hom", en:"Department of Defense", level:3, pos:"Noun", ch:13 },
  { thai:"แผนการปฏิบัติการ", rom:"phaen kan patibat kan", en:"Operation plan", level:2, pos:"Noun", ch:13 },
  { thai:"ทหารบก", rom:"thahan bok", en:"Soldier (army)", level:2, pos:"Noun", ch:13 },
];

const LEVEL_COLORS = { 1: C.green, 2: C.blue, 3: C.accent };
const LEVEL_LABELS = { 1:"ILR 1", 2:"ILR 2", 3:"ILR 3" };

// ── Tiny components ───────────────────────────────────────────────────────────
const Pill = ({ children, color = C.muted, active, onClick }) => (
  <button onClick={onClick} style={{
    background: active ? color + "25" : "transparent",
    border: `1.5px solid ${active ? color : C.border}`,
    color: active ? color : C.muted,
    borderRadius: 999, padding: "5px 14px",
    fontSize: 13, fontWeight: 600, cursor: "pointer",
    fontFamily: "inherit", transition: "all .15s",
    WebkitTapHighlightColor: "transparent",
  }}>{children}</button>
);

const IconBtn = ({ children, onClick, color = C.muted, bg = C.surface }) => (
  <button onClick={onClick} style={{
    background: bg, border: `1.5px solid ${C.border}`,
    borderRadius: 12, width: 52, height: 52,
    fontSize: 20, color, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "inherit", flexShrink: 0,
    WebkitTapHighlightColor: "transparent",
  }}>{children}</button>
);

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [levelFilter, setLevelFilter] = useState(0);      // 0 = all
  const [idx, setIdx]       = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showRom, setShowRom] = useState(true);
  const [known, setKnown]   = useState(() => {
    try { return JSON.parse(localStorage.getItem("dlpt_known") || "[]"); } catch { return []; }
  });
  const [mode, setMode]     = useState("study");           // "study" | "review"
  const [done, setDone]     = useState(false);
  const [swipeX, setSwipeX] = useState(null);
  const [dragDx, setDragDx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Persist known
  useEffect(() => {
    try { localStorage.setItem("dlpt_known", JSON.stringify(known)); } catch {}
  }, [known]);

  const base   = levelFilter === 0 ? VOCAB : VOCAB.filter(v => v.level === levelFilter);
  const deck   = mode === "review" ? base.filter(v => !known.includes(v.thai)) : base;
  const card   = deck[idx];
  const isKnown = card && known.includes(card.thai);

  function reset(newMode, newLevel) {
    setIdx(0); setFlipped(false); setDone(false);
    if (newMode !== undefined) setMode(newMode);
    if (newLevel !== undefined) setLevelFilter(newLevel);
  }

  function markKnown() {
    if (!card) return;
    setKnown(k => [...new Set([...k, card.thai])]);
    advance();
  }
  function markLearning() {
    if (!card) return;
    setKnown(k => k.filter(t => t !== card.thai));
    advance();
  }
  function advance() {
    setFlipped(false);
    setDragDx(0);
    if (idx + 1 >= deck.length) { setDone(true); return; }
    setTimeout(() => setIdx(i => i + 1), 120);
  }
  function prev() {
    if (idx === 0) return;
    setFlipped(false); setIdx(i => i - 1);
  }

  // Touch swipe
  function onTouchStart(e) { setSwipeX(e.touches[0].clientX); setDragDx(0); setIsDragging(false); }
  function onTouchMove(e) {
    if (swipeX === null) return;
    const dx = e.touches[0].clientX - swipeX;
    if (Math.abs(dx) > 8) { setIsDragging(true); setDragDx(dx); }
  }
  function onTouchEnd() {
    if (isDragging) {
      if (dragDx < -60) { markLearning(); }
      else if (dragDx > 60) { markKnown(); }
      else { setDragDx(0); }
    }
    setSwipeX(null); setIsDragging(false);
  }

  const pct = Math.round((known.length / VOCAB.length) * 100);
  const reviewCount = VOCAB.filter(v => !known.includes(v.thai)).length;

  // ── Done screen ──
  if (done) return (
    <div style={{ minHeight:"100dvh", background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:32, gap:20 }}>
      <div style={{ fontSize:64 }}>🎉</div>
      <div style={{ color:C.accent, fontSize:24, fontWeight:800, textAlign:"center" }}>Deck Complete!</div>
      <div style={{ color:C.muted, fontSize:14, textAlign:"center" }}>
        You reviewed all {deck.length} cards.
      </div>
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", justifyContent:"center", marginTop:8 }}>
        <button onClick={() => reset("study")} style={bigBtn(C.accent, "#000")}>Study Again</button>
        {reviewCount > 0 && (
          <button onClick={() => reset("review")} style={bigBtn(C.surface, C.soft, C.border)}>Review {reviewCount} Unknown</button>
        )}
      </div>
    </div>
  );

  // ── Main ──
  return (
    <div style={{ minHeight:"100dvh", background:C.bg, fontFamily:"-apple-system, 'SF Pro Display', sans-serif", display:"flex", flexDirection:"column", userSelect:"none" }}>

      {/* Header */}
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, paddingTop:`calc(env(safe-area-inset-top) + 14px)`, paddingBottom:"10px", paddingLeft:16, paddingRight:16, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div>
          <div style={{ color:C.accent, fontWeight:800, fontSize:18, letterSpacing:"-.3px" }}>🇹🇭 Thai Flashcards</div>
          <div style={{ color:C.muted, fontSize:11, marginTop:1 }}>DLI Basic Course · {VOCAB.length} words</div>
        </div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <button onClick={() => setShowRom(r => !r)} style={{ background: showRom ? C.accentDim : "transparent", border:`1.5px solid ${showRom ? C.accent : C.border}`, color: showRom ? C.accent : C.muted, borderRadius:8, padding:"5px 10px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit", WebkitTapHighlightColor:"transparent" }}>
            ก→ABC
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height:3, background:C.border, flexShrink:0 }}>
        <div style={{ height:"100%", width:`${pct}%`, background:C.accent, transition:"width .4s" }} />
      </div>

      {/* Filters */}
      <div style={{ padding:"10px 16px", display:"flex", gap:8, overflowX:"auto", flexShrink:0, WebkitOverflowScrolling:"touch" }}>
        <Pill active={levelFilter===0} color={C.accent} onClick={() => reset(undefined, 0)}>All ({VOCAB.length})</Pill>
        {[1,2,3].map(l => (
          <Pill key={l} active={levelFilter===l} color={LEVEL_COLORS[l]} onClick={() => reset(undefined, l)}>
            {LEVEL_LABELS[l]} ({VOCAB.filter(v=>v.level===l).length})
          </Pill>
        ))}
      </div>

      {/* Mode + counter row */}
      <div style={{ padding:"0 16px 10px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div style={{ display:"flex", gap:8 }}>
          <Pill active={mode==="study"} color={C.blue} onClick={() => reset("study")}>All Cards</Pill>
          <Pill active={mode==="review"} color={C.red} onClick={() => reset("review")}>
            Review Only {reviewCount > 0 ? `(${reviewCount})` : ""}
          </Pill>
        </div>
        <div style={{ color:C.muted, fontSize:12, fontWeight:600 }}>
          {deck.length > 0 ? `${idx+1} / ${deck.length}` : "0 / 0"}
        </div>
      </div>

      {/* Card area */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", padding:"0 16px 16px", gap:12, minHeight:0 }}>
        {deck.length === 0 ? (
          <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12 }}>
            <div style={{ fontSize:48 }}>✓</div>
            <div style={{ color:C.green, fontWeight:700, fontSize:18 }}>All caught up!</div>
            <div style={{ color:C.muted, fontSize:13 }}>No cards left to review.</div>
            <button onClick={() => reset("study")} style={bigBtn(C.surface, C.soft, C.border)}>Back to All Cards</button>
          </div>
        ) : (
          <>
            {/* Card */}
            <div
              onClick={() => !isDragging && setFlipped(f => !f)}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              style={{
                flex:1, background: flipped ? C.accent : C.card,
                border:`2px solid ${flipped ? C.accent : (isKnown ? C.green : C.border)}`,
                borderRadius:20,
                transform:`translateX(${dragDx}px) rotate(${dragDx * 0.03}deg)`,
                transition: isDragging ? "none" : "transform .2s, background .25s, border-color .25s",
                display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                padding:"32px 24px", cursor:"pointer", position:"relative", overflow:"hidden",
                WebkitTapHighlightColor:"transparent", minHeight:240,
              }}
            >
              {/* Swipe hint overlay */}
              {isDragging && (
                <div style={{ position:"absolute", inset:0, borderRadius:18, display:"flex", alignItems:"center", justifyContent:"center",
                  background: dragDx > 30 ? C.green+"33" : dragDx < -30 ? C.red+"33" : "transparent",
                  transition:"background .1s", pointerEvents:"none",
                }}>
                  {dragDx > 30 && <span style={{ fontSize:48, opacity:.8 }}>✓</span>}
                  {dragDx < -30 && <span style={{ fontSize:48, opacity:.8 }}>✗</span>}
                </div>
              )}

              {!flipped ? (
                <>
                  {isKnown && (
                    <div style={{ position:"absolute", top:14, right:14 }}>
                      <span style={{ background:C.greenDim, color:C.green, border:`1px solid ${C.green}44`, borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700 }}>KNOWN</span>
                    </div>
                  )}
                  <div style={{ color:C.muted, fontSize:11, fontWeight:600, letterSpacing:2, textTransform:"uppercase", marginBottom:16 }}>
                    Ch.{card.ch} · {LEVEL_LABELS[card.level]}
                  </div>
                  <div style={{ fontSize: card.thai.length > 8 ? 44 : 58, fontWeight:800, color:C.text, letterSpacing:2, textAlign:"center", lineHeight:1.2 }}>
                    {card.thai}
                  </div>
                  {showRom && (
                    <div style={{ color:C.muted, fontSize:14, marginTop:12, letterSpacing:.5 }}>{card.rom}</div>
                  )}
                  <div style={{ marginTop:16 }}>
                    <span style={{ background:C.blueDim, color:C.blue, border:`1px solid ${C.blue}44`, borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700, letterSpacing:.5 }}>{card.pos}</span>
                  </div>
                  <div style={{ color:C.muted+"66", fontSize:11, marginTop:20 }}>Tap to reveal · Swipe to mark</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize:32, fontWeight:800, color:"#000", textAlign:"center", lineHeight:1.3, marginBottom:10 }}>
                    {card.en}
                  </div>
                  <div style={{ color:"#00000077", fontSize:15, marginBottom:4 }}>{card.thai}</div>
                  {showRom && <div style={{ color:"#00000055", fontSize:13 }}>{card.rom}</div>}
                  <div style={{ marginTop:16 }}>
                    <span style={{ background:"#00000022", color:"#000", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700 }}>{LEVEL_LABELS[card.level]}</span>
                  </div>
                </>
              )}
            </div>

            {/* Action buttons */}
            {flipped ? (
              <div style={{ display:"flex", gap:12 }}>
                <button onClick={markLearning} style={{ flex:1, ...actionBtn(C.red, C.redDim) }}>
                  <span style={{ fontSize:18 }}>✗</span> Still Learning
                </button>
                <button onClick={markKnown} style={{ flex:1, ...actionBtn(C.green, C.greenDim) }}>
                  <span style={{ fontSize:18 }}>✓</span> Got It
                </button>
              </div>
            ) : (
              <div style={{ display:"flex", gap:12, justifyContent:"space-between" }}>
                <IconBtn onClick={prev} color={C.muted}>←</IconBtn>
                <button onClick={() => setFlipped(true)} style={{ flex:1, background:C.accent, border:"none", borderRadius:12, color:"#000", fontWeight:700, fontSize:15, cursor:"pointer", fontFamily:"inherit", height:52, WebkitTapHighlightColor:"transparent" }}>
                  Reveal
                </button>
                <IconBtn onClick={advance} color={C.muted}>→</IconBtn>
              </div>
            )}

            {/* Swipe hint text */}
            <div style={{ textAlign:"center", color:C.muted+"55", fontSize:11 }}>
              ← swipe left = still learning · swipe right = got it →
            </div>
          </>
        )}
      </div>

      {/* Footer stats */}
      <div style={{ background:C.surface, borderTop:`1px solid ${C.border}`, paddingTop:10, paddingBottom:`calc(env(safe-area-inset-bottom) + 10px)`, paddingLeft:16, paddingRight:16, display:"flex", justifyContent:"space-around", flexShrink:0 }}>
        {[
          { label:"Mastered", value:known.length, color:C.green },
          { label:"To Learn", value:VOCAB.length - known.length, color:C.red },
          { label:"Progress", value:`${pct}%`, color:C.accent },
        ].map(s => (
          <div key={s.label} style={{ textAlign:"center" }}>
            <div style={{ color:s.color, fontWeight:800, fontSize:18 }}>{s.value}</div>
            <div style={{ color:C.muted, fontSize:10, fontWeight:600, letterSpacing:.5, textTransform:"uppercase" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Style helpers ─────────────────────────────────────────────────────────────
function actionBtn(color, bg) {
  return {
    background: bg, border:`2px solid ${color}55`, color,
    borderRadius:12, padding:"14px 0", fontWeight:700, fontSize:15,
    cursor:"pointer", fontFamily:"inherit", display:"flex",
    alignItems:"center", justifyContent:"center", gap:8, height:52,
    WebkitTapHighlightColor:"transparent",
  };
}
function bigBtn(bg, color, border = "transparent") {
  return {
    background:bg, color, border:`1.5px solid ${border}`,
    borderRadius:12, padding:"14px 28px", fontWeight:700,
    fontSize:15, cursor:"pointer", fontFamily:"inherit",
    WebkitTapHighlightColor:"transparent",
  };
}
