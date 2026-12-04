// Facts of Dental Spa clinic — only from veon/client.json (ids in comments) and the clinic's own pages.
// Nothing here is invented: prices, doctors, contacts and reviews are copied as published.

export const SOON = "Розділ у розробці";

export const phones = [
  { href: "tel:+380991095908", label: "+38 099 109 59 08" }, // company.contacts.phones[0]
  { href: "tel:+380991805156", label: "+38 099 180 51 56" }, // company.contacts.phones[1]
] as const;
export const mainPhone = phones[0];

export const email = "info@dentalspa.if.ua"; // company.contacts.emails[0]
export const address = { street: "пл. Ринок, 5", city: "Івано-Франківськ" }; // company.contacts.addresses[0]
export const mapUrl = "https://maps.app.goo.gl/SvPnH6jyPSAi9kEeA"; // C-013
export const hours = { days: "Пн–Пт", time: "10:00–19:00" }; // C-017
export const licence = "ліцензія МОЗ України №285 від 02.03.2016"; // company.legal_name
export const legalName = "Приватний стоматологічний кабінет «Dental Spa clinic»";

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/dentalspa.clinic/" },
  { name: "TikTok", href: "https://www.tiktok.com/@dental.spa.clinic" },
  { name: "Facebook", href: "https://www.facebook.com/people/Dental_spaclinic/100090396505250/" },
  { name: "YouTube", href: "https://www.youtube.com/@DentalSPAclinic" },
] as const;

export const nav = [
  { href: "#napriamky", label: "Послуги та ціни" },
  { href: "#diahnostyka", label: "Діагностика" },
  { href: "#likari", label: "Лікарі" },
  { href: "#vidhuky", label: "Відгуки" },
  { href: "#kontakty", label: "Контакти" },
] as const;

// company.business_lines — 12 directions, footer order as on the clinic site
export const directions = [
  "Естетичне відновлення", "Ортопедія", "Ендодонтія", "Імплантація", "Ортодонтія", "Відбілювання зубів",
  "Дитяча стоматологія", "Пародонтологія", "Терапія", "Хірургія", "Професійна гігієна", "Гнатологія",
] as const;

export interface Price { value: string; unit: "грн" | "€"; what: string; }
export interface Group { id: string; title: string; from: string; lines: string[]; prices: Price[]; key?: boolean; }

// company.products_services, grouped by the patient's task (concept §8, block napriamky)
export const groups: Group[] = [
  {
    id: "estetyka", title: "Естетика усмішки", from: "від 6000 грн", key: true,
    lines: ["Естетичне відновлення", "Відбілювання зубів"],
    prices: [
      { value: "6500", unit: "грн", what: "Художня реставрація фронтальної групи зубів" },
      { value: "300", unit: "€", what: "Фіксація керамічного вініру" },
      { value: "6000", unit: "грн", what: "Професійне відбілювання MAGIC SMILE" },
    ],
  },
  {
    id: "vidnovlennia", title: "Відновити втрачений зуб", from: "від 200 €", key: true,
    lines: ["Імплантація", "Ортопедія", "Хірургія"],
    prices: [
      { value: "550", unit: "€", what: "Встановлення імпланту Neodent" },
      { value: "200", unit: "€", what: "Фіксація коронки з діоксиду цирконію" },
      { value: "300", unit: "€", what: "Фіксація цільної безметалевої коронки E-Max" },
    ],
  },
  {
    id: "likuvannia", title: "Лікування і біль", from: "3700 грн",
    lines: ["Ендодонтія", "Терапія", "Пародонтологія"],
    prices: [{ value: "3700", unit: "грн", what: "Первинне лікування 1-канального зуба" }],
  },
  {
    id: "vyrivniuvannia", title: "Вирівнювання і прикус", from: "від 3500 грн",
    lines: ["Ортодонтія", "Гнатологія"],
    prices: [
      { value: "3500", unit: "грн", what: "Цифрове планування ортодонтичного лікування елайнерами" },
      { value: "8000", unit: "грн", what: "Сплінт (фрезерований)" },
    ],
  },
  {
    id: "hihiiena", title: "Гігієна", from: "2500 грн",
    lines: ["Професійна гігієна"],
    prices: [{ value: "2500", unit: "грн", what: "Професійна гігієна AIR FLOW (I ст.)" }],
  },
  {
    id: "dity", title: "Дітям", from: "400 грн",
    lines: ["Дитяча стоматологія"],
    prices: [{ value: "400", unit: "грн", what: "Первинна консультація дитячого стоматолога з планом лікування" }],
  },
];

// company.doctors (https://dentalspa.if.ua/doctors/)
export const founder = { name: "Людмила Сухоребра", role: "головний лікар, засновниця", years: "21", unit: "рік досвіду" };
export const doctors = [
  { name: "Геннадій Лящук", role: "хірург-імплантолог", years: "35", unit: "років досвіду" },
  { name: "Андрій Довженко", role: "ортодонт", years: "13", unit: "років досвіду" },
  { name: "Романія Кулик", role: "терапевт-ортопед", years: "8", unit: "років досвіду" },
  { name: "Владислав Ферманюк", role: "лікар-стоматолог", years: "5", unit: "років досвіду" },
  { name: "Неля Балацко", role: "лікар-стоматолог", years: "4", unit: "роки досвіду" },
] as const;

// C-014
export const equipment = [
  "Мікроскоп", "КТ і сегментна КТ", "Сканер 3Shape", "AIR FLOW", "Piezotome CUBE", "Імпланти Neodent і формувачі Straumann",
] as const;

// C-012: 3 of the reviews published on the clinic site, verbatim (emoji left out)
export const reviews = [
  {
    name: "Катерина Татаринова",
    text: ["Найкраща клініка", "Мені зробили вініри+коронки+лікування зубів (усього 17 зубів) за 10 днів. Дуже якісна робота, чуйний персонал, дружнє ставлення). Надзвичайно задоволена і щиро рекомендую"],
  },
  {
    name: "Emine Tadzhyieva",
    text: ["Дуже подобається ця стоматологічна клініка, приємно спілкуватися з усіма співробітниками. Терапевт Людмила Сухоребра відповідальна, все добре пояснює, завжди знайде час, щоб прийняти, і якісно обслуговувати мене та мого чутливого сина. Також с з нами працює ортодонт Андрій Довженко, з яким я наважилась поставити собі та синові брекети. У клініці працюють спеціалісти своєї справи."],
  },
  {
    name: "Віта Курило",
    text: ["Хочу висловити подяку цій стоматологічній клініці за професіоналізм і уважне ставлення до пацієнтів. Весь процес лікування пройшов на найвищому рівні. Особливо хочу відзначити роботу лікарів, які уважно вислухали мої побажання і детально пояснили всі етапи лікування. Обладнання в клініці сучасне, а атмосфера дуже приємна і комфортна. Щиро рекомендую всім, хто шукає якісну стоматологічну допомогу!"],
  },
] as const;

// C-003 (https://dentalspa.if.ua/articles/)
export const articles = [
  { topic: "Естетика", title: "Ідеальна усмішка за короткий час: усе, що варто знати про вініри", author: "Людмила Сухоребра", role: "головний лікар, засновниця" },
  { topic: "Ендодонтія", title: "Лікування зубів під мікроскопом — точність, яка зберігає ваші зуби", author: "Владислав Ферманюк", role: "лікар-стоматолог" },
  { topic: "Естетика", title: "Брекети чи елайнери: що краще для вирівнювання зубів?", author: "Андрій Довженко", role: "ортодонт" },
] as const;
