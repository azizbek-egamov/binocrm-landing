"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "uz" | "uz-cyrl" | "ru"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  uz: {
    // Header
    blog: "Blog",
    contact: "Aloqa qoldiring",
    submit_application: "Ariza qoldiring", // Added submit application button text

    // Hero
    housing_sales_process: "Uy-joy sotuv jarayoni",
    more_sales: "Ko'proq sotuv",
    easier_management: "Qulay boshqaruv",
    bino_crm_description:
      "BINO CRM – Yangi qurilayotgan uylar sotuvini avtomatlashtirishga tizimi, bu turar-joy majmualarini haqidagi barcha o'ziga xos xususiyatlar va ma'lumotlarni o'z ichiga oladi.",
    explore_system: "Dastur bilan tanishish",
    view_demo: "Demo ko'rish",

    // Application Page
    application_description:
      "Biznesingizni avtomatlashtirishga vaqti keldi. Raqobatchilaringizdan qirda qolmaslik uchun hoziroq biz bilan bog'laning va sizga dastur texnik yordam beradi. Ismingiz va telefon raqamingizni yozib qoldiring.", // Added application page description
    fill_form: "Formani to'ldiring", // Added form title
    full_name: "FIO", // Added full name label
    full_name_placeholder: "Anvar", // Added full name placeholder
    phone_number: "Telefon raqamingiz", // Added phone number label

    // Stats
    customers: "Mijozlar",
    projects: "Loyihalar",
    satisfaction: "Mamnunlik",

    // Features
    bino_capabilities: "BINO CRM imkoniyatlari",
    sales: "SOTUV",
    sales_description:
      "Sotuv bo'limini avtomatlashtirishga, qo'shimcha sotuv qo'llanmalar va xaridorlar qo'llab-quvvatlash xizmatlari va sotuvda sotuv qo'llanmalar yaratish va sotuvda sotuv qo'llanmalar",
    customer_database: "MIJOZLAR BAZASI",
    customer_database_description: "Mijozlarning haqidagi barcha ma'lumotlarini saqlash va qayta ishlash",
    debt_management: "QARZDORLIK",
    debt_management_description:
      "Barcha qarzdorliklar to'lov summalarini ko'rish va qarzlarni kechiktirish nazoratligi qiling. Ularga qo'shimcha qo'llab-quvvatlash xizmatlari va xabarlar jo'natish",
    contracts: "SHARTNOMALAR",
    contracts_description:
      "Mijoz bilan shartnomalarni ixtisoslashtirilgan tilda, doqiqda ichida yaratish va qo'shimcha va qo'llanmalar yaratish taqsim",
    payments: "TO'LOVLAR",
    payments_description:
      "To'lov tizimlari bilan integratsiya qilinib, to'lov qo'shimcha mijozlarni avtomatik shakllantirishga va to'lov kvitansiyalarini avtomatik shakllantirishga",
    reports: "HISOBOTLAR",
    reports_description:
      "Kundalik, oylik yoki yillik moliyaviy hisobotlarni nazoratligi qiling va sotilmalarni nazoratligi qiling (KPI) hisoblash boring",

    // Features
    detailed_features_title: "BINO CRM qanday qulayliklar beradi?",
    detailed_features_subtitle: "Uchta asosiy modul orqali biznesingizni to'liq nazorat qiling",

    // Sales Module
    sales_module_title: "Sotuv bo'limi uchun",
    sales_module_description:
      "BINO CRM smart tizimi orqali sotuvlarni amalga oshirish juda oson va samarali. Mijozlar uchun sonadorli loyihalar, o'rchams, vizual ko'rinishli barchasi kartalar namoyoni. Atiga 2 daqiqada shartnomalar rasmiylashtiring, 80 foizgacha vaqtni tejang va sato kamchiliklarni 0 foizgacha qacha qisqartiring!",
    sales_feature_1: "Mijozlar ma'lumotlarini to'liq boshqarish va kuzatish",
    sales_feature_2: "Avtomatik shartnoma yaratish va rasmiylashtirish",
    sales_feature_3: "Real vaqtda sotuv statistikasi va hisobotlar",

    // Debt Management Module
    debt_module_title: "Qarzdorlikni qisqartirish",
    debt_module_description:
      "Barcha qarzdor mijozlarga SMS xabar yubormoqchimisiz? Bir tugma bosish bilan barcha qarzdorlarga avtomatik xabarlar jo'nating va to'lovlarni tezlashtiring.",
    debt_feature_1: "Avtomatik SMS xabarlar yuborish tizimi",
    debt_feature_2: "Qarzdorlik miqdorini real vaqtda kuzatish",
    debt_feature_3: "To'lov jadvallarini boshqarish va eslatmalar",

    // Analytics Module
    analytics_module_title: "Biznes egasi uchun",
    analytics_module_description:
      "To'liq statistika va analitika orqali biznesingizni har tomonlama nazorat qiling. Daromad, xarajat, sotuv ko'rsatkichlari va boshqa muhim ma'lumotlarni bir joyda ko'ring.",
    analytics_feature_1: "Moliyaviy hisobotlar va daromad tahlili",
    analytics_feature_2: "Sotuv dinamikasi va trend tahlili",
    analytics_feature_3: "Umumiy biznes ko'rsatkichlari (KPI) monitoring",

    // Contact Section
    contact_questions: "Savollaringiz bormi?",
    free_consultation: "Bepul maslahat olish",
    phone_placeholder: "Telefon raqamingizni qoldiring",
    submit: "Yuborish",
  },

  "uz-cyrl": {
    // Header
    blog: "Блог",
    contact: "Алоқа қолдиринг",
    submit_application: "Ариза қолдиринг", // Added submit application button text

    // Hero
    housing_sales_process: "Уй-жой сотув жараёни",
    more_sales: "Кўпроқ сотув",
    easier_management: "Қулай бошқарув",
    bino_crm_description:
      "BINO CRM – Янги қурилаётган уйлар сотувини автоматлаштиришга тизими, бу турар-жой мажмуаларини ҳақидаги барча ўзига хос хусусиятлар ва маълумотларни ўз ичига олади.",
    explore_system: "Дастур билан танишиш",
    view_demo: "Демо кўриш",

    // Application Page
    application_description:
      "Бизнесингизни автоматлаштиришга вақти келди. Рақобатчиларингиздан қирда қолмаслик учун ҳозироқ биз билан боғланинг ва сизга дастур техник ёрдам беради. Исмингиз ва телефон рақамингизни ёзиб қолдиринг.", // Added application page description
    fill_form: "Формани тўлдиринг", // Added form title
    full_name: "ФИО", // Added full name label
    full_name_placeholder: "Анвар", // Added full name placeholder
    phone_number: "Телефон рақамингиз", // Added phone number label

    // Stats
    customers: "Мижозлар",
    projects: "Лойиҳалар",
    satisfaction: "Мамнунлик",

    // Features
    bino_capabilities: "BINO CRM имкониятлари",
    sales: "СОТУВ",
    sales_description:
      "Сотув бўлимини автоматлаштиришга, қўшимча сотув қўлланмалар ва харидорлар қўллаб-қувватлаш хизматлари ва сотувда сотув қўлланмалар яратиш ва сотувда сотув қўлланмалар",
    customer_database: "МИЖОЗЛАР БАЗАСИ",
    customer_database_description: "Мижозларнинг ҳақидаги барча маълумотларини сақлаш ва қайта ишлаш",
    debt_management: "ҚАРЗДОРЛИК",
    debt_management_description:
      "Барча қарздорликлар тўлов сумаларини кўриш ва қарзларни кечиктириш назоратлиги қилинг. Уларга қўшимча қўллаб-қувватлаш хизматлари ва хабарлар жўнатиш",
    contracts: "ШАРТНОМАЛАР",
    contracts_description:
      "Мижоз билан шартномаларни ихтисослаштирилган тилда, доқиқда ичида яратиш ва қўшимча ва қўлланмалар яратиш тақсим",
    payments: "ТЎЛОВЛАР",
    payments_description:
      "Тўлов тизимлари билан интеграция қилиниб, тўлов қўшимча мижозларни автоматик шакллантиришга ва тўлов квитансияларини автоматик шакллантиришга",
    reports: "ҲИСОБОТЛАР",
    reports_description:
      "Кундалик, ойлик ёки йиллик молиявий ҳисоботларни назоратлиги қилинг ва сотилмаларни назоратлиги қилинг (KPI) ҳисоблаш боринг",

    // Features
    detailed_features_title: "BINO CRM қандай қулайликлар беради?",
    detailed_features_subtitle: "Учта асосий модул орқали бизнесингизни тўлиқ назорат қилинг",

    // Sales Module
    sales_module_title: "Сотув бўлими учун",
    sales_module_description:
      "BINO CRM smart тизими орқали сотувларни амалга ошириш жуда осон ва самарали. Мижозлар учун сонадорли лойиҳалар, ўрчамс, визуал кўринишли барчаси карталар намойони. Атига 2 дақиқада шартномалар расмийлаштиринг, 80 фоизгача вақтни тежанг ва сато камчиликларни 0 фоизгача қача қисқартиринг!",
    sales_feature_1: "Мижозлар маълумотларини тўлиқ бошқариш ва кузатиш",
    sales_feature_2: "Автоматик шартнома яратиш ва расмийлаштириш",
    sales_feature_3: "Реал вақтда сотув статистикаси ва ҳисоботлар",

    // Debt Management Module
    debt_module_title: "Қарздорликни қисқартириш",
    debt_module_description:
      "Барча қарздор мижозларга SMS хабар юборомоқчимисиз? Бир тугма босиш билан барча қарздорларга автоматик хабарлар жўнатинг ва тўловларни тезлаштиринг.",
    debt_feature_1: "Автоматик SMS хабарлар юбориш тизими",
    debt_feature_2: "Қарздорлик миқдорини реал вақтда кузатиш",
    debt_feature_3: "Тўlov жадвалларини бошқариш ва эслатмалар",

    // Analytics Module
    analytics_module_title: "Бизнес эгаси учун",
    analytics_module_description:
      "Тўлиқ статистика ва аналитика орқали бизнесингизни ҳар томонлама назорат қилинг. Даромад, харажат, сотув кўрсаткичлари ва бошқа муҳим маълумотларни бир жойда кўринг.",
    analytics_feature_1: "Молиявий ҳисоботлар ва даромад таҳлили",
    analytics_feature_2: "Сотув динамикаси ва тренд таҳлили",
    analytics_feature_3: "Умумий бизнес кўрсаткичлари (KPI) мониторинг",

    // Contact Section
    contact_questions: "Саволларингиз борми?",
    free_consultation: "Бепул маслаҳат олиш",
    phone_placeholder: "Телефон рақамингизни қолдиринг",
    submit: "Юбориш",
  },

  ru: {
    // Header
    blog: "Блог",
    contact: "Связаться с нами",
    submit_application: "Подать заявку", // Added submit application button text

    // Hero
    housing_sales_process: "Процесс продажи жилья",
    more_sales: "Больше продаж",
    easier_management: "Удобное управление",
    bino_crm_description:
      "BINO CRM – Система автоматизации продаж новостроек, которая включает в себя все особенности и информацию о жилых комплексах.",
    explore_system: "Познакомиться с программой",
    view_demo: "Смотреть демо",

    // Application Page
    application_description:
      "Пришло время автоматизировать ваш бизнес. Чтобы не отставать от конкурентов, свяжитесь с нами прямо сейчас, и программа окажет вам техническую поддержку. Оставьте ваше имя и номер телефона.", // Added application page description
    fill_form: "Заполните форму", // Added form title
    full_name: "ФИО", // Added full name label
    full_name_placeholder: "Анвар", // Added full name placeholder
    phone_number: "Ваш номер телефона", // Added phone number label

    // Stats
    customers: "Клиенты",
    projects: "Проекты",
    satisfaction: "Удовлетворенность",

    // Features
    bino_capabilities: "Возможности BINO CRM",
    sales: "ПРОДАЖИ",
    sales_description:
      "Автоматизация отдела продаж, дополнительные руководства по продажам и службы поддержки покупателей, создание руководств по продажам",
    customer_database: "БАЗА КЛИЕНТОВ",
    customer_database_description: "Хранение и обработка всей информации о клиентах",
    debt_management: "УПРАВЛЕНИЕ ДОЛГАМИ",
    debt_management_description:
      "Просмотр всех сумм задолженности и контроль просрочек. Отправка дополнительных служб поддержки и уведомлений",
    contracts: "ДОГОВОРЫ",
    contracts_description:
      "Создание договоров с клиентами на специализированном языке, точно в срок, создание дополнительных руководств и распределение",
    payments: "ПЛАТЕЖИ",
    payments_description:
      "Интеграция с платежными системами, автоматическое формирование платежей клиентов и автоматическое формирование квитанций об оплате",
    reports: "ОТЧЕТЫ",
    reports_description: "Контроль ежедневных, месячных или годовых финансовых отчетов и контроль продаж, расчет KPI",

    // Features
    detailed_features_title: "Какие удобства предоставляет BINO CRM?",
    detailed_features_subtitle: "Полный контроль над вашим бизнесом через три основных модуля",

    // Sales Module
    sales_module_title: "Для отдела продаж",
    sales_module_description:
      "Осуществление продаж через smart систему BINO CRM очень просто и эффективно. Качественные проекты для клиентов, привлекательные, визуальные карточки всех объектов. Оформляйте договоры всего за 2 минуты, экономьте до 80% времени и сокращайте недостатки продаж до 0%!",
    sales_feature_1: "Полное управление и отслеживание данных клиентов",
    sales_feature_2: "Автоматическое создание и оформление договоров",
    sales_feature_3: "Статистика продаж и отчеты в реальном времени",

    // Debt Management Module
    debt_module_title: "Сокращение задолженности",
    debt_module_description:
      "Хотите отправить SMS всем должникам? Одним нажатием кнопки отправляйте автоматические сообщения всем должникам и ускоряйте платежи.",
    debt_feature_1: "Система автоматической отправки SMS сообщений",
    debt_feature_2: "Отслеживание суммы задолженности в реальном времени",
    debt_feature_3: "Управление графиками платежей и напоминания",

    // Analytics Module
    analytics_module_title: "Для владельца бизнеса",
    analytics_module_description:
      "Полный контроль над вашим бизнесом через комплексную статистику и аналитику. Просматривайте доходы, расходы, показатели продаж и другую важную информацию в одном месте.",
    analytics_feature_1: "Финансовые отчеты и анализ доходов",
    analytics_feature_2: "Динамика продаж и трендовый анализ",
    analytics_feature_3: "Мониторинг общих показателей бизнеса (KPI)",

    // Contact Section
    contact_questions: "У вас есть вопросы?",
    free_consultation: "Получить бесплатную консультацию",
    phone_placeholder: "Оставьте ваш номер телефона",
    submit: "Отправить",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("uz")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("bino-crm-language") as Language
    if (savedLanguage && ["uz", "uz-cyrl", "ru"].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("bino-crm-language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
