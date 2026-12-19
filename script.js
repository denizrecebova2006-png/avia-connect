const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const ui = {
  az: {
    home:"Ana səhifə", flights:"Uçuşlar", passengers:"Sərnişinlər", services:"Xidmətlər",
    airport:"Aeroport haqqında", transport:"Nəqliyyat", shopping:"Mağazalar və restoranlar",
    news:"Xəbərlər", contact:"Əlaqə", search:"Axtarış",
    heroEyebrow:"HEYDƏR ƏLİYEV BEYNƏLXALQ AEROPORTU",
    heroTitle:"Uçuşdan enişədək,<br><em>yanınızdayıq.</em>",
    heroText:"Uçuşlara hazırlıqdan terminal xidmətlərinə qədər bütün vacib məlumatları vahid, aydın və istifadə rahatlığına yönəlmiş platformada tapın.",
    flightSearch:"Uçuşları axtar", searchFlight:"Reys və ya istiqamət axtarın",
    departures:"Gedişlər", arrivals:"Gəlişlər", tracking:"Reysin izlənməsi",
    popularServices:"Ən çox istifadə edilən xidmətlər", viewAll:"Hamısına bax",
    passengerInfo:"Sərnişinlər üçün vacib məlumat", transportTitle:"Aeroporta və aeroportdan",
    shoppingTitle:"Mağazalar və qidalanma", newsTitle:"Xəbərlər və elanlar",
    airportTitle:"Heydər Əliyev Beynəlxalq Aeroportu", airportText:"Bakının əsas hava qapısı; təhlükəsiz, rahat və beynəlxalq standartlara uyğun sərnişin təcrübəsi.",
    contactTitle:"Əlaqə və yönləndirmə", demo:"NÜMAYİŞ MƏLUMATI",
    from:"Haradan", to:"Haraya", date:"Tarix", passenger:"Sərnişin", results:"Nəticələr"
  },
  en: {
    home:"Home", flights:"Flights", passengers:"Passengers", services:"Services",
    airport:"About the airport", transport:"Transport", shopping:"Shopping and dining",
    news:"News", contact:"Contact", search:"Search",
    heroEyebrow:"HEYDAR ALIYEV INTERNATIONAL AIRPORT",
    heroTitle:"From take-off to landing,<br><em>we are by your side.</em>",
    heroText:"Find essential information from flight preparation to terminal services in one clear, passenger-focused platform.",
    flightSearch:"Search flights", searchFlight:"Search by flight or destination",
    departures:"Departures", arrivals:"Arrivals", tracking:"Flight tracking",
    popularServices:"Most-used passenger services", viewAll:"View all",
    passengerInfo:"Important passenger information", transportTitle:"Getting to and from the airport",
    shoppingTitle:"Shopping and dining", newsTitle:"News and announcements",
    airportTitle:"Heydar Aliyev International Airport", airportText:"Baku's principal air gateway, with a passenger experience shaped around safety, comfort and international standards.",
    contactTitle:"Contact and guidance", demo:"DEMO INFORMATION",
    from:"From", to:"To", date:"Date", passenger:"Passengers", results:"Results"
  },
  ru: {
    home:"Главная", flights:"Рейсы", passengers:"Пассажирам", services:"Услуги",
    airport:"Об аэропорте", transport:"Транспорт", shopping:"Магазины и рестораны",
    news:"Новости", contact:"Контакты", search:"Поиск",
    heroEyebrow:"МЕЖДУНАРОДНЫЙ АЭРОПОРТ ГЕЙДАР АЛИЕВ",
    heroTitle:"От взлёта до посадки,<br><em>мы рядом.</em>",
    heroText:"Найдите всю необходимую информацию — от подготовки к рейсу до услуг терминала — в одном понятном сервисе.",
    flightSearch:"Найти рейсы", searchFlight:"Найти рейс или направление",
    departures:"Вылет", arrivals:"Прилёт", tracking:"Отслеживание рейса",
    popularServices:"Популярные услуги", viewAll:"Смотреть все",
    passengerInfo:"Важная информация пассажирам", transportTitle:"До аэропорта и обратно",
    shoppingTitle:"Магазины и питание", newsTitle:"Новости и объявления",
    airportTitle:"Международный аэропорт Гейдар Алиев", airportText:"Главные воздушные ворота Баку, созданные для комфортного и безопасного пассажирского опыта.",
    contactTitle:"Контакты и помощь", demo:"ДЕМОНСТРАЦИОННАЯ ИНФОРМАЦИЯ",
    from:"Откуда", to:"Куда", date:"Дата", passenger:"Пассажиры", results:"Результаты"
  }
};

let language = localStorage.getItem("avia-language") || "az";
document.documentElement.lang = language;

const airports = [
  ["GYD","Bakı","Baku","Баку"],["IST","İstanbul","Istanbul","Стамбул"],["SAW","İstanbul Sabiha Gökçen","Istanbul Sabiha Gökçen","Стамбул Сабиха Гёкчен"],
  ["LHR","London","London","Лондон"],["CDG","Paris","Paris","Париж"],["FRA","Frankfurt","Frankfurt","Франкфурт"],["DXB","Dubay","Dubai","Дубай"],
  ["DOH","Doha","Doha","Доха"],["TBS","Tbilisi","Tbilisi","Тбилиси"],["VIE","Vyana","Vienna","Вена"],["FCO","Roma","Rome","Рим"],
  ["AMS","Amsterdam","Amsterdam","Амстердам"],["JED","Ciddə","Jeddah","Джидда"],["TAS","Daşkənd","Tashkent","Ташкент"],["ALA","Almatı","Almaty","Алматы"],
  ["DEL","Dehli","Delhi","Дели"],["BEG","Belqrad","Belgrade","Белград"],["ATH","Afina","Athens","Афины"],["KWI","Küveyt","Kuwait","Эль-Кувейт"],["RMO","Kişinyov","Chisinau","Кишинёв"]
];

const mega = {
  flights:{
    az:{title:"Uçuşlar",text:"Gediş və gəliş məlumatları, uçuş axtarışı və reysin statusunu izləmə.",icon:"✈"},
    en:{title:"Flights",text:"Departures, arrivals, flight search and status tracking.",icon:"✈"},
    ru:{title:"Рейсы",text:"Вылеты, прилёты, поиск рейсов и отслеживание статуса.",icon:"✈"},
    items:[
      ["departures","Gedişlər","Çıxış uçuşları","Departures","Departing flights","Вылеты","Вылетающие рейсы","↗"],
      ["arrivals","Gəlişlər","Aeroporta gələn uçuşlar","Arrivals","Flights arriving","Прилёт","Прилетающие рейсы","↙"],
      ["search","Uçuş axtarışı","İstiqamət, reys və aviaşirkət","Flight search","Route, flight and airline","Поиск рейсов","Направление и авиакомпания","⌕"],
      ["tracking","Reysin izlənməsi","Planlaşdırılan və faktiki vaxt","Flight tracking","Scheduled and actual times","Отслеживание","Плановые и фактические времена","◉"]
    ]
  },
  passengers:{
    az:{title:"Sərnişinlər",text:"Səyahətin hər mərhələsi üçün praktiki bələdçi.",icon:"♙"},
    en:{title:"Passengers",text:"A practical guide for every stage of the journey.",icon:"♙"},
    ru:{title:"Пассажирам",text:"Практическое руководство на каждом этапе поездки.",icon:"♙"},
    items:[
      ["prepare","Səyahətə hazırlıq","Sənəd, bilet və vaxt","Preparation","Documents and tickets","Подготовка","Документы и билеты","✓"],
      ["check-in","Qeydiyyat","Onlayn və aeroporta gələn","Check-in","Online and airport process","Регистрация","Онлайн и в аэропорту","▣"],
      ["baggage","Baqaj qaydaları","Əl yükü və qeydiyyat","Baggage","Cabin and checked baggage","Багаж","Ручная кладь и багаж","▤"],
      ["security","Təhlükəsizlik","Yoxlama mərhələləri","Security","Screening stages","Безопасность","Этапы досмотра","◆"],
      ["documents","Pasport və sərhəd","Sənəd və viza məsələləri","Passport and border","Documents and visas","Паспорт и граница","Документы и визы","⊕"],
      ["transit","Tranzit sərnişinlər","Transfer və növbəti reys","Transit","Transfers and connections","Транзит","Пересадки и стыковки","⇄"],
      ["children","Uşaqlarla səyahət","Ailə və körpə xidmətləri","Travelling with children","Family and infant services","С детьми","Семейные услуги","♡"],
      ["special-needs","Xüsusi ehtiyaclar","Hərəkət və tibbi yardım","Special assistance","Mobility and medical help","Спецпомощь","Мобильность и медицина","＋"]
    ]
  },
  services:{
    az:{title:"Xidmətlər",text:"Səyahəti daha rahat, sürətli və rahat etməyə kömək edən xidmətlər.",icon:"✦"},
    en:{title:"Services",text:"Services for a more comfortable and efficient journey.",icon:"✦"},
    ru:{title:"Услуги",text:"Услуги для комфортного и эффективного путешествия.",icon:"✦"},
    items:[
      ["vip","VIP xidmətlər","Fərdi qarşılanma","VIP services","Personal assistance","VIP-услуги","Персональное сопровождение","✦"],
      ["fast-track","Fast Track","Sürətləndirilmiş yoxlama","Fast Track","Priority screening","Fast Track","Ускоренный досмотр","»"],
      ["lounges","Biznes zalı","İstirahət və iş imkanları","Lounges","Rest and work facilities","Бизнес-залы","Отдых и работа","⌂"],
      ["baggage","Baqaj xidməti","Saxlama, qablaşdırma","Baggage service","Storage and wrapping","Багаж","Упаковка и хранение","▤"],
      ["lost-found","İtirilmiş və tapılmış","Əşya axtarışı","Lost and found","Property search","Утеря и находка","Поиск вещей","?"],
      ["medical","Tibbi yardım","Fövqəladə və tibbi dəstək","Medical assistance","Emergency support","Медпомощь","Экстренная помощь","＋"],
      ["wifi","Wi-Fi və internet","Simsiz əlaqə","Wi-Fi","Wireless connection","Wi-Fi","Беспроводная связь","≋"],
      ["currency","Valyuta və bank","Mübadilə və ATM","Currency and banking","Exchange and ATMs","Валюта и банк","Обмен и банкоматы","₼"],
      ["information","İnformasiya xidməti","Terminaldən məlumat","Information","Passenger information","Информация","Помощь в терминале","i"],
      ["family","Ailə və uşaqlar","Uşaq və valideyn rahatlığı","Family services","Family facilities","Для семьи","Услуги для семьи","♡"]
    ]
  },
  airport:{
    az:{title:"Aeroport haqqında",text:"İnfrastruktur, tarix və beynəlxalq əlaqələr haqqında məlumat.",icon:"⌂"},
    en:{title:"About the airport",text:"Infrastructure, history and international links.",icon:"⌂"},
    ru:{title:"Об аэропорте",text:"Инфраструктура, история и международные связи.",icon:"⌂"},
    items:[
      ["history","Aeroportun tarixi","Əsas inkişaf mərhələləri","History","Major development stages","История","Основные этапы","◷"],
      ["location","Coğrafi mövqe","Bakı və region","Location","Baku and the region","Расположение","Баку и регион","⌖"],
      ["terminals","Terminal infrastrukturu","Sərnişin zonaları","Terminals","Passenger zones","Терминалы","Пассажирские зоны","▦"],
      ["runways","Uçuş-enmə zolaqları","Texniki və operativ məlumat","Runways","Technical operations","Взлётно-посадочные полосы","Эксплуатация","━━"],
      ["technology","Texniki imkanlar","Əməliyyat və avadanlıq","Technical capability","Operations and equipment","Технические возможности","Эксплуатация","⚙"],
      ["standards","Təhlükəsizlik","Beynəlxalq standartlar","Safety and standards","International standards","Безопасность","Международные стандарты","◆"],
      ["network","Beynəlxalq əlaqələr","Aviasiya və tranzit","International network","Aviation and transit links","Сеть","Авиационные связи","◎"],
      ["sustainability","Ekologiya","Ekoloji təşəbbüslər","Sustainability","Environmental initiatives","Экология","Экологические инициативы","♧"],
      ["innovation","Rəqəmsallaşma","İnnovativ xidmətlər","Digital innovation","Smart airport services","Цифровизация","Инновационные сервисы","⌁"]
    ]
  },
  transport:{
    az:{title:"Nəqliyyat",text:"Aeroporta gəlmək və ayrılmaq üçün əsas seçimlər.",icon:"⇄"},
    en:{title:"Transport",text:"Main options for reaching and leaving the airport.",icon:"⇄"},
    ru:{title:"Транспорт",text:"Основные способы добраться до аэропорта и уехать.",icon:"⇄"},
    items:[
      ["express","Ekspress avtobus","Şəhər və terminal əlaqəsi","Airport express","City and terminal link","Экспресс","Связь с центром","▬"],
      ["taxi","Taksi","Rəsmi dayanacaqlar","Taxi","Official ranks","Такси","Официальные стоянки","◉"],
      ["car","Şəxsi avtomobil","Gediş və eniş zonası","Private car","Arrival and departure","Личный авто","Зоны вылета и прилёта","▰"],
      ["rental","Avtomobil icarəsi","Təşkilatlar və məsləhətlər","Car rental","Providers and advice","Аренда","Компании и советы","↗"],
      ["short-parking","Qısamüddətli parking","Gəlmə və qarşılama","Short-term parking","Meet and greet","Краткая стоянка","Встреча пассажиров","P"],
      ["long-parking","Uzunmüddətli parking","Səfər zamanı","Long-term parking","Extended stays","Долгая стоянка","Длительные поездки","P"],
      ["public","İctimai nəqliyyat","Avtobus və şəhər marşrutları","Public transport","Bus and city routes","Общественный транспорт","Автобус и маршрут","≈"],
      ["city-center","Şəhər mərkəzinə","Marşrut və planlaşdırma","City centre","Route planning","Центр города","Планирование маршрута","⌖"]
    ]
  },
  shopping:{
    az:{title:"Mağazalar və restoranlar",text:"Duty Free, yemək, alış-veriş və təhsil üçün seçimlər.",icon:"◇"},
    en:{title:"Shopping and dining",text:"Duty Free, dining and travel shopping.",icon:"◇"},
    ru:{title:"Магазины и питание",text:"Duty Free, рестораны и покупки.",icon:"◇"},
    items:[
      ["duty-free","Duty Free","Sərnişinlərin gömrük mağazaları","Duty Free","Tax-free shopping","Duty Free","Беспошлинные магазины","◇"],
      ["restaurants","Restoranlar","Tam servisli seçimlər","Restaurants","Full-service dining","Рестораны","Полноценное питание","♨"],
      ["cafes","Kafelər","Qəhvə və yüngül təam","Cafés","Coffee and light meals","Кафе","Кофе и лёгкие блюда","☕"],
      ["fast-food","Fast food","Sürətli xidmət","Fast food","Quick service","Фастфуд","Быстрое обслуживание","⌁"],
      ["gifts","Hədiyyə mağazaları","Tərəf və suvenirlər","Gift shops","Souvenirs and gifts","Сувениры","Подарки и сувениры","▧"],
      ["perfume","Ətir və kosmetika","Beauty məhsulları","Perfume and cosmetics","Beauty products","Парфюмерия","Косметика","✦"],
      ["travel","Səyahət ləvazimatları","Çanta, adapter və aksesuar","Travel essentials","Bags and accessories","Для путешествий","Аксессуары","▣"],
      ["other","Digər ticarət","Təkər və praktiki məhsullar","Other retail","Convenience products","Другие магазины","Практичные товары","＋"]
    ]
  }
};

const routeData = {};

function localTitle(group, id) {
  const item = mega[group]?.items.find((entry) => entry[0] === id);
  if (!item) return null;
  const indexes = language === "en" ? [3,4] : language === "ru" ? [5,6] : [1,2];
  return {title:item[indexes[0]], subtitle:item[indexes[1]]};
}

function addRoute(group, id, az, en, ru, sections) {
  routeData[`${group}/${id}`] = {group,id, title:{az, en, ru}, sections};
}

// Passenger pages
addRoute("passengers","prepare","Səyahətə hazırlıq",
  "Preparing for travel","Подготовка к путешествию",[
  ["Səyahətdən əvvəl nə etməli","Bilet məlumatlarında ad və soyadın pasportla tam uyğunluğunu, uçuş tarixi və həqiqi daşıyıcının adını yoxlayın. Rezervasiya, uçuş nömrəsi, hava limanı kodları və check-in-müddəti məlumatı asanlıqla tapılmalı və yekun uçuşa qədər əlçatan qalmalıdır.","What to do before travel","Check that your name matches the travel document exactly, confirm the operating carrier and keep the booking reference, flight number and airport code together until departure.","Что сделать до поездки","Проверьте соответствие имени документу, перевозчика и сохраните бронирование, номер рейса и коды аэропортов до вылета."],
  ["Gəlmə və sərnişin vaxtı","Beynəlxalq uçuşlar üçün nəzarət və qeydiyyat proseslərini nəzərə alaraq hava limanına əvvəlcədən gəlin. Dəqiq gəlmə vaxtı tarifə, terminala, təyinat ölkəsinə və aviaşirkətin təlimatına görə dəyişir.","Arrival timing","Allow enough time for check-in, security and border control. The exact airport arrival time can vary by airline, fare and destination.","Время прибытия","Заложите время на регистрацию, досмотр и пограничный контроль. Точное время прилёта в аэропорт зависит от рейса и правил перевозчика."],
  ["Sənədlər və praktik plan","Rəqəmsal nüsxələrdən əlavə, lazım gəldikdə təqdim ediləcək sənədlərin fiziki surətini də özünüzlə götürün. Bu cür planlama səfər çantasını vaxtında hazırlamaq və gecikmənin qarşısını almaq üçün vacibdir.","Documents and planning","Keep digital copies and a physical set of documents that may be requested. A simple travel folder makes check-in and border procedures easier.","Документы и планирование","Носите цифровые копии и необходимые бумажные документы. Папка для поездки упрощает регистрацию и пограничные процедуры."]
]);

addRoute("passengers","check-in","Qeydiyyat (Check-in)",
  "Check-in","Регистрация",
  [
    ["Onlayn qeydiyyat","Bir çox aviaşirkət uçuşdan əvvəl onlayn qeydiyyat təqdim edir. Aviaşirkətin rəsmi rezervasiya bölməsi vasitəsilə giriş edin, sərnişin məlumatlarını təsdiqləyin və boarding pass-u əldə edin.","Online check-in","Use the airline's official booking service, confirm passenger details and download or print the boarding pass.","Онлайн-регистрация","Используйте официальный сервис перевозчика, проверьте данные и получите посадочный талон."],
    ["Aeroportda qeydiyyat","Bilet növü və baqaj ehtiyacından asılı olaraq qeydiyyat masasında və ya özünəxidmət kioskunda qeydiyyatdan keçə bilərsiniz. Bagajın yerləşdirilməsi və sənəd yoxlanışı aviaşirkətin hər mərhələdə təlimatına uyğun aparılır.","Airport check-in","Depending on the fare and baggage needs, use a staffed desk or self-service kiosk. Follow the airline's instructions for document and baggage checks.","Регистрация в аэропорту","В зависимости от тарифа используйте стойку или киоск и следуйте инструкциям перевозчика."],
    ["Boarding pass və qapı","Qapı nömrəsi uçuşdan əvvəl dəyişə bilər. Uçuş monitora və aviaşirkətin bildirişinə baxmaqla aktuallıq yoxlanılmalıdır.","Boarding pass and gate","Gate numbers can change. Confirm the current information on airport screens and official airline notifications.","Посадочный талон и выход","Номер выхода может меняться; сверяйтесь с табло аэропорта и официальными уведомлениями."]
  ]);

addRoute("passengers","baggage","Baqaj qaydaları",
  "Baggage rules","Правила провоза багажа",
  [
    ["Əl yükü","Əl yükünün ölçüsü, çəkisi və icazə verilən əşyaların sayı aviaşirkət və tarifdən asılıdır. Maye, kəskin və təhlükəli əşyalar üçün təhlükəsizlik qaydalarını reysdən əvvəl aviaşirkətdən və hava limanından yoxlayın.","Cabin baggage","Cabin baggage limits depend on the carrier and fare. Liquids, sharp items and dangerous goods require specific rules.","Ручная кладь","Размеры и вес зависят от перевозчика и тарифа. Для жидкостей и опасных предметов действуют отдельные правила."],
    ["Qeydiyyata verilən baqaj","Biletin tarifində qanuni və faktiki çəki norması, ölçü və əlavə baqaj dəyəri ayrıca göstərilməlidir. Universal rəqəm vermədən aviaşirkətin cari qaydasını yoxlayın.","Checked baggage","Check the carrier's current allowance and dimensions shown for the ticket. Limits vary between airlines and fares.","Сдаваемый багаж","Проверяйте актуальную норму у перевозчика. Ограничения различаются в зависимости от тарифа."],
    ["İtmiş və zədələnmiş baqaj","İtmə və zədələnmədən şübhələnirsə, hava limanından çıxmazdan əvvəl aviaşirkət və ya yerüstü xidmət masasına müraciət edin. Baqaj etiketini, biletini və aktın nömrəsini saxlayın.","Lost or damaged baggage","Report a problem before leaving the airport and keep baggage tags, ticket documents and any incident report number.","Утеря и повреждение","Сообщите об этом до выхода из аэропорта и сохраните бирку, билет и номер акта."]
  ]);

addRoute("passengers","security","Təhlükəsizlik yoxlanışı",
  "Security screening","Досмотр безопасности",
  [
    ["Yoxlama mərhələləri","Cib, çanta və geyimdəki metal əşyaları hazırlayın; sənədləri asanlıqla çıxara biləcəyiniz yerə qoyun. Təhlükəsizlik əməkdaşının göstərişinə əməl edin və şəxsi əşyalarınızı gözünüzdən uzaq qoymayın.","Screening stages","Prepare metal items and keep documents ready. Follow staff instructions and remain close to your belongings.","Этапы досмотра","Подготовьте металлоизделия и документы, следуйте указаниям персонала."],
    ["Mayelər və elektron cihazlar","Mayelərin götürülmə qaydası marşrut və keçid ölkəsindən asılı ola bilər. Laptop, tablet və portativ elektron cihazların çıxarılmasına nəzarət əməkdaşının qərarı və hava limanı qaydaları ilə müəyyən edilir.","Liquids and electronics","Liquid rules may vary by route. Remove electronics when required by airport and security instructions.","Жидкости и электроника","Правила провоза жидкостей могут различаться. Извлекайте электронику по указанию сотрудников."],
    ["Təhlükəsiz və səmərəli keçid","Təhlükəsizlik növbəsində əlaqəni uzatmamaq, təhlükəli əşyaları göstərmə və şəxsi məlumatları dəstəkləyici sənədlərlə təqdim etmək təcrübəni sürətləndirir.","Efficient passage","Keep the line moving, declare sensitive items and present required documents clearly.","Безопасный проход","Не задерживайте очередь, декларируйте запрещённые предметы и готовьте документы."]
  ]);

addRoute("passengers","documents","Pasport və sərhəd nəzarəti",
  "Passport and border control","Паспортный и пограничный контроль",
  [
    ["Sənəd yoxlanışı","Beynəlxalq uçuşlarda pasport və tələb olunan giriş sənədləri etibarlı olmalıdır. Aviaşirkət tərəfindən sənədlərin uçuşdan əvvəl ayrıca yoxlanılması mümkündür.","Document checks","For international flights, travel documents must remain valid and available for airline and border checks.","Проверка документов","На международных рейсах документы должны быть действительными и доступны для проверки."],
    ["Viza və giriş icazəsi","Viza, yaşayış icazəsi və ya elektron giriş icazəsi marşrutun ölkəsinə görə dəyişir. Bu məlumatları rəsmi konsulluq və mülki aviasiya mənbələrindən yoxlayın.","Visa and entry permission","Visa or electronic permission depends on nationality and destination. Verify requirements through official consular sources.","Виза и въезд","Виза зависит от гражданства и пункта назначения. Проверяйте через официальные источники."],
    ["Sərhəd və çıxış formaları","Hava limanında yerüstü işarələr, yardım masaları və sərhəd xidmətinin göstərişi ilə növbəti mərhələyə keçin.","Border procedures","Follow airport signs and border staff directions to complete departure or arrival procedures.","Процедуры границы","Следуйте указателям и указаниям пограничных сотрудников."]
  ]);

addRoute("passengers","transit","Tranzit sərnişinlər",
  "Transit passengers","Транзитные пассажиры",
  [
    ["Transfer planı","Tranzit uçuşlar üçün keçid növü, çıxış terminalı və növbəti uçuşun qeydiyyatı təyin edilməlidir. Minimum transfer vaxtı aviaşirkətin marşrut planı əsasında hər reys üçün fərqli ola bilər.","Transfer planning","Check the connection type, terminal and next flight check-in requirements in the itinerary.","План пересадки","Проверьте тип пересадки, терминал и требования регистрации для следующего рейса."],
    ["Baqajın statusu","Baqajın son təyinat nöqtəsinə qədər davam edəcəyini və ya yenidən qəbul lazım olduğunu bilet və hava limanı təlimatına əsasən yoxlayın.","Baggage status","Determine whether baggage is automatically transferred or must be collected and rechecked.","Статус багажа","Уточните, будет ли багаж переоформлен или потребуется забрать его."],
    ["Tranzit zonası","Növbəti uçuşa qədər yalnız tranzit sahəsində qalmaq və təhlükəsizlik-kontrolu keçmək mümkündür. Ayrı giriş və ya sərhəd prosesi olan hallarda hava limanı işçiləri yönləndirir.","Transit zone","Stay inside the transit route until directed. Border or security requirements vary by itinerary.","Транзитная зона","Оставайтесь в зоне транзита и следуйте указаниям персонала."]
  ]);

addRoute("passengers","children","Uşaqlarla səyahət",
  "Travelling with children","Путешествие с детьми",
  [
    ["Ailə və körpə ehtiyacları","Körpə və uşaqlar üçün təcili ehtiyaclar, uşaq qidası və tibbi sənədlər əlçatan saxlanmalıdır. Gəlmə zamanı və qeydiyyat kəsiyi valideynlər üçün ayrıca planlaşdırılmalıdır.","Infant and family needs","Keep infant supplies, medication and documents accessible.","Потребности ребёнка","Берите необходимые вещи, питание и документы с собой."],
    ["Uşaq arabası və avadanlıq","Uşaq arabası, uşaq oturacağı və digər böyük əşyalar aviaşirkətin avadanlıq qaydalarına uyğun qəbul edilir. Hava limanında təhvil qaydasını əvvəlcədən təsdiqləyin.","Strollers and equipment","Confirm the airline's handling rules for strollers and child seats before travel.","Коляски и оборудование","Уточните правила перевозки колясок и детских кресел."],
    ["Müşayiətsiz azyaşlı","Müştəri tərəfindən müvafiq yaş və sənəd şərtləri yerinə yetirilməlidir. Müşayiə xidmətinin rezervasiyası aviaşirkət tərəfindən əvvəlcədən aparılır.","Unaccompanied minors","Use the airline's approved unaccompanied-minor procedure and provide the required documents.","Несопровождаемые дети","Используйте программу перевозки без сопровождения по правилам авиакомпании."]
  ]);

addRoute("passengers","special-needs","Xüsusi ehtiyaclı sərnişinlər",
  "Passengers with special needs","Пассажиры с ограниченными возможностями",
  [
    ["Əlilliyə dair xidmət","Hərəkət məhdudiyyəti, əlil arabası, eşitmə və görmə xidmətləri uçuşdan əvvəl aviaşirkətdən tələb edilməlidir.","Mobility assistance","Request wheelchair or mobility support directly from the airline before travel.","Мобильная помощь","Закажите помощь и кресло заранее у авиакомпании."],
    ["Tibbi yardım","Sağlamlıq vəziyyəti uçuşa və ya xüsusi avadanlıq istifadəsinə təsir edə bilərsə, aviaşirkət və tibbi yardım qaydalarını rəsmi məlumatla təsdiqləyin.","Medical assistance","Seek official airline guidance if a health condition or medical device affects travel.","Медицинская помощь","Уточните требования перевозчика при наличии заболевания или медицинского устройства."],
    ["Əvvəlcədən müraciət","Müştəri və yardım növünü aviaşirkətə əvvəlcədən bildirmək aeroportda prosesin rahat və vaxtında başlanmasına kömək edir.","Advance request","Share the required assistance details early to support an orderly airport experience.","Предварительный запрос","Сообщите о помощи заранее, чтобы обеспечить организацию."]
  ]);

// Service pages
const serviceCopy = {
  vip:["VIP xidmətlər","VIP və fərdi müşayiət","VIP services","VIP service","VIP-услуги","VIP-сопровождение"],
  "fast-track":["Fast Track","Sürətləndirilmiş yoxlama","Fast Track","Priority screening","Fast Track","Ускоренный досмотр"],
  lounges:["Biznes zalı","İstirahət və iş imkanları","Airport lounge","Rest and work","Бизнес-зал","Отдых и работа"],
  baggage:["Baqaj xidməti","Qablaşdırma və saxlama","Baggage service","Packing and storage","Багажные услуги","Упаковка и хранение"],
  "lost-found":["İtirilmiş və tapılmış əşyalar","Əşyanın axtarışı","Lost and found","Property search","Утеря и находка","Поиск вещей"],
  medical:["Tibbi yardım","Fövqəladə tibbi dəstək","Medical assistance","Emergency support","Медпомощь","Экстренная помощь"],
  wifi:["Wi-Fi və internet","Simsiz əlaqə","Wi-Fi","Wireless connection","Wi-Fi","Беспроводная связь"],
  currency:["Valyuta və bank xidmətləri","Mübadilə və ATM","Currency and banking","Exchange and ATMs","Валюта и банк","Обмен и банкоматы"],
  information:["İnformasiya xidməti","Terminal məlumat dəstəyi","Information service","Passenger guidance","Информация","Помощь пассажирам"],
  family:["Ailə və uşaqlar","Uşaq və valideyn imkanı","Family services","Family facilities","Для семьи","Семейные услуги"]
};
Object.entries(serviceCopy).forEach(([id, names])=>{
  addRoute("services",id,names[0],names[2],names[4],[
    [names[1],`${names[0]} xidməti sərnişinin təcrübəsini təhlükəsiz və səmərəli mərhələlərə bölməklə prosesə dəstək göstərir. Xidmətin konkret məzmunu terminal və operatora görə dəyişə bilər.`,names[3],`${names[2]} support is organised around a clear and efficient passenger journey. Exact availability should be confirmed at the airport.`,names[5],`Услуга организует процесс для удобства пассажира. Конкретная доступность уточняется в аэропорту.`],
    ["Kimlər üçün nəzərdə tutulub","Bilet növü, səfər məqsədi və xüsusi ehtiyacdan asılı olaraq xidmət fərqli qruplara yönəlir. Əvvəlcədən rezervasiya və aviadaşıyıcının qərarı tələb oluna bilər.","Who is it for","Travellers may use the service according to fare, operating hours and advance booking conditions.","Для кого","Услуга доступна с учётом тарифа, расписания и предварительного бронирования."],
    ["İstifadə qaydası","Xidmətdən əvvəl terminal yerləşməsi, açılış saatı, tələb olunan sənədlər və xüsusi şərtlər hava limanının rəsmi məlumatında təsdiqlənməlidir.","How to use","Check location, opening hours and documents with official airport information before travelling.","Как пользоваться","Уточните расположение, часы работы и необходимые документы на официальном сайте."],
    ["Praktik məsləhətlər","Xidmət masasına əvvəlcədən çatmaq, bilet və bron məlumatını hazır saxlamaq və şəxsi əşyaları fərdi müştərilərə təqdim etməmək əhəmiyyətlidir.","Practical tips","Arrive early, keep booking details available and avoid sharing sensitive personal information.","Практические советы","Приходите заранее и держите данные брони и документы под рукой."]
  ]);
});

// Airport pages
const airportCopy={
  history:["Aeroportun tarixi","Aeroportun inkişafı","Airport history","History and development","История аэропорта","История и развитие"],
  location:["Coğrafi mövqe","Bakı və region","Geographic location","Baku and region","Расположение","Баку и регион"],
  terminals:["Terminal infrastrukturu","Sərnişin zonaları","Terminal infrastructure","Passenger zones","Инфраструктура терминала","Пассажирские зоны"],
  runways:["Uçuş-enmə zolaqları","Texniki imkanlar","Runways","Technical operations","Взлётно-посадочные полосы","Эксплуатация"],
  technology:["Texniki imkanlar","Avadanlıq və əməliyyat","Technical capability","Equipment and operations","Технические возможности","Оборудование и эксплуатация"],
  standards:["Təhlükəsizlik və standartlar","Beynəlxalq qaydalar","Safety and standards","International requirements","Безопасность и стандарты","Международные требования"],
  network:["Beynəlxalq aviasiya əlaqələri","Marşrut və tranzit","International network","Routes and transit","Международная сеть","Маршруты и транзит"],
  sustainability:["Ekoloji təşəbbüslər","Dayanıqlı inkişaf","Sustainability","Environmental initiatives","Экология","Экологические инициативы"],
  innovation:["Rəqəmsallaşma və innovasiyalar","Smart airport xidmətləri","Digital innovation","Smart airport services","Цифровизация","Смарт-сервисы"]
};
Object.entries(airportCopy).forEach(([id,n])=>{
  addRoute("airport",id,n[0],n[2],n[4],[
    [n[1],"Heydər Əliyev Beynəlxalq Aeroportu Azərbaycanın əsas beynəlxalq hava qapılarından biridir. Onun infrastrukturu sərnişin axını, təhlükəsiz uçuş əməliyyatları və milli aviasiya əlaqələrini dəstəkləmək üçün formalaşır.","",`${n[2]} is part of Heydar Aliyev International Airport's wider passenger and operational infrastructure. Official airport sources should be used for current technical information.`,``,`${n[4]} являются частью инфраструктуры Международного аэропорта Гейдар Алиев. Актуальные сведения следует проверять на официальных ресурсах.`],
    ["Əsas anlayış","Aeroport yalnız uçuş terminalı deyil, əlavə olaraq sərnişin xidməti, təhlükəsizlik, daşınma, ticarət və nəqliyyat funksiyalarını birləşdirən kompleksdir.","Overview","The airport combines passenger facilities, aviation operations, safety, transport and commercial services.","Обзор","Аэропорт объединяет пассажирские, авиационные, безопасности и транспортные функции."],
    ["Sərnişinlər üçün əhəmiyyəti","Aktual terminal yerləşməsi, giriş sahələri və təhlükəsizlik şərtləri uçuşdan əvvəl yoxlanılmalıdır.","Why it matters","Current terminal locations and operational information should be checked before travel.","Почему это важно","Перед поездкой проверяйте актуальную информацию о терминале."],
    ["Rəsmi təsdiq","Unikal texniki göstəricilər və əməliyyat dəyişiklikləri bu nümayişdə ehtimal kimi təqdim edilmir; doğrulanmış rəsmi mənbələrdən alınmalıdır.","Official verification","This platform does not publish unverified operational figures or live technical values.","Официальная проверка","Не публикуются непроверенные технические показатели."]
  ]);
});

// Transport and shopping
const transportCopy={
  express:["Aeroport ekspress avtobusu","Ekspress marşrut","Airport express","Express route","Экспресс-автобус","Экспресс-маршрут"],
  taxi:["Taksi xidmətləri","Rəsmi taksi dayanacağı","Taxi","Official taxi ranks","Такси","Официальные стоянки"],
  car:["Şəxsi avtomobil","Gediş və qarşılama","Private car","Drop-off and pick-up","Личный автомобиль","Высадка и встреча"],
  rental:["Avtomobil icarəsi","Tərif və sənəd","Car rental","Rental terms","Аренда автомобиля","Условия аренды"],
  "short-parking":["Qısamüddətli parkinq","Çox vaxt almayan səfərlər","Short-term parking","Short visits","Краткосрочная стоянка","Краткие поездки"],
  "long-parking":["Uzunmüddətli parkinq","Uzun səfərlər","Long-term parking","Extended trips","Долгосрочная стоянка","Длительные поездки"],
  public:["İctimai nəqliyyat","Şəhər marşrutları","Public transport","City routes","Общественный транспорт","Маршруты города"],
  "city-center":["Şəhər mərkəzinə gediş","Marşrut planlaması","City-centre access","Route planning","Центр города","Планирование маршрута"]
};
Object.entries(transportCopy).forEach(([id,n])=>{
  addRoute("transport",id,n[0],n[2],n[4],[
    [n[1],"Bu nəqliyyat növü Bakı şəhəri və hava limanı arasında münasib məsafəni planlaşdırmaq, ayrı marşrut və ya transfer seçimi tələb edə bilər.","",`${n[2]} is available for planning a journey to or from the airport. Confirm current timetable and fare with official operators.`,``,`${n[4]} для поездки до аэропорта или из него. Актуальное расписание и тариф проверяйте у официального оператора.`],
    ["Niyə üstünlük verilir","Nəqliyyat növündən asılı olaraq üstünlüklər: birbaşa marşrut, dayaq səviyyəsi, sərnişin çantası və ya məlumat göstərilə bilər.","Benefits","The appropriate option depends on luggage, time, budget and the exact arrival area.","Преимущества","Выбор зависит от багажа, времени, бюджета и района назначения."],
    ["İstifadə qaydası","Xüsusi dayanacaq, giriş nöqtəsi, gediş vaxtı və ödəniş üsulu səyahətdən əvvəl rəsmi məlumatla təsdiqlənməlidir.","How to use","Confirm the pickup point, timetable and payment method through official sources.","Как пользоваться","Уточните точку посадки, расписание и способ оплаты у оператора."]
  ]);
});

const shoppingCopy={
  "duty-free":["Duty Free","Rüsumsuz alış-veriş","Duty Free","Tax-free shopping","Duty Free","Беспошлинные покупки"],
  restaurants:["Restoranlar","Tam servisli yemək","Restaurants","Full-service dining","Рестораны","Полноценное питание"],
  cafes:["Kafelər","Qəhvə və yüngül yemək","Cafés","Coffee and light meals","Кафе","Кофе и лёгкие блюда"],
  "fast-food":["Fast food","Sürətli xidmət","Fast food","Quick service","Фастфуд","Быстрое обслуживание"],
  gifts:["Hədiyyə mağazaları","Suvenir və hədiyyə","Gift shops","Souvenirs and gifts","Сувениры","Подарки и сувениры"],
  perfume:["Ətir və kosmetika","Parfümeriya və beauty","Perfume and cosmetics","Beauty products","Парфюмерия","Косметика"],
  travel:["Səyahət ləvazimatları","Aksesuar və sarğı","Travel essentials","Accessories and luggage","Для путешествий","Аксессуары"],
  other:["Digər ticarət obyektləri","Gündəlik və praktik məhsullar","Other retail","Convenience goods","Другие магазины","Практичные товары"]
};
Object.entries(shoppingCopy).forEach(([id,n])=>{
  addRoute("shopping",id,n[0],n[2],n[4],[
    [n[1],"Terminaldə mövcud olma ehtimalı və fəaliyyət saatları, konkret obyektlərlə bağlı olaraq dəyişir. Bu bölmə tipik sərnişin ehtiyaclarını və məhsul kateqoriyalarını izah edir.","",`${n[2]} are available only where an airport concession is operating. Confirm the exact venue and opening hours through official airport guidance.`,``,`${n[4]} могут предлагаться только действующими поставщиками аэропорта. Уточняйте конкретное место и часы работы официально.`],
    ["Sərnişin üçün üstünlük","Seçilmiş kateqoriya uçuşa qədər qısa fasilə, son dəqiqə ehtiyacları və ya hədiyyə alışları üçün yararlı ola bilər.","Benefits","The category can help with last-minute needs or a relaxed waiting period.","Преимущества","Категория помогает решить срочные покупки и скоротать время ожидания."],
    ["Səfərdən əvvəl","Ünvana, terminalə, iş saatına və məhsul qaydasına baxaraq qarşılıqlı məlumatı yeniləyin.","Before you go","Check the terminal, opening times and any purchase restrictions before visiting.","Перед поездкой","Проверяйте терминал, часы работы и ограничения на покупку."]
  ]);
});

// Global structured index for search
const searchIndex = [];
Object.keys(mega).forEach((group)=>{
  mega[group].items.forEach((item)=>{
    const id=item[0];
    const routeTitle=language==="en"?item[3]:language==="ru"?item[5]:item[1];
    const routeSubtitle=language==="en"?item[4]:language==="ru"?item[6]:item[2];
    searchIndex.push({title:routeTitle, subtitle:routeSubtitle, category:mega[group][language]?.title||group, href:`#/${group}/${id}`, icon:item[7]||"→"});
  });
});

const mainContent = $("#mainContent");
const megaMenu = $("#megaMenu");
const megaContent = $("#megaContent");

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[char]);
}

function airportLabel(code){
  const airport=airports.find((item)=>item[0]===code);
  if(!airport) return code;
  return `${airport[language==="en"?2:language==="ru"?3:1]} (${code})`;
}

function showToast(message){
  const toast=$("#toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer=setTimeout(()=>toast.classList.remove("show"),3600);
}

function closeMega(){
  megaMenu.classList.remove("open");
  megaMenu.setAttribute("aria-hidden","true");
  $$(".main-nav button").forEach((button)=>button.classList.remove("active"));
}

function openMega(name,button){
  if(!mega[name]) return;
  const isOpen=megaMenu.classList.contains("open") && megaMenu.dataset.group===name;
  closeMega();
  if(isOpen) return;
  const copy=mega[name][language];
  megaMenu.dataset.group=name;
  megaContent.innerHTML=`<aside class="mega-summary"><span class="kicker" style="color:#a9dfff">${escapeHtml(copy.title)}</span><h2>${escapeHtml(copy.title)}</h2><p>${escapeHtml(copy.text)}</p></aside><div class="mega-grid">${mega[name].items.map((item)=>{
    const pos=language==="en"?[3,4]:language==="ru"?[5,6]:[1,2];
    return `<a class="mega-item" href="#/${name}/${item[0]}"><span class="mega-icon">${item[7]||"→"}</span><span><strong>${escapeHtml(item[pos[0]])}</strong><small>${escapeHtml(item[pos[1]])}</small></span></a>`;
  }).join("")}</div>`;
  megaMenu.classList.add("open");
  megaMenu.setAttribute("aria-hidden","false");
  button?.classList.add("active");
}

$$("[data-mega]").forEach((button)=>{
  button.addEventListener("click",(event)=>{
    event.stopPropagation();
    if(window.innerWidth<=930){
      const next=button.nextElementSibling;
      if(next?.classList.contains("mobile-submenu")){
        next.remove();
        button.classList.remove("active");
        button.setAttribute("aria-expanded","false");
        return;
      }
      $$(".main-nav .mobile-submenu").forEach((menu)=>menu.remove());
      $$(".main-nav [data-mega]").forEach((item)=>{item.classList.remove("active");item.setAttribute("aria-expanded","false");});
      const name=button.dataset.mega;
      const items=mega[name].items.map((item)=>{
        const pos=language==="en"?[3,4]:language==="ru"?[5,6]:[1,2];
        return `<a href="#/${name}/${item[0]}">${escapeHtml(item[pos[0]])}<span>${escapeHtml(item[pos[1]])}</span></a>`;
      }).join("");
      const submenu=document.createElement("div");
      submenu.className="mobile-submenu";
      submenu.innerHTML=items;
      button.insertAdjacentElement("afterend",submenu);
      button.classList.add("active");
      button.setAttribute("aria-expanded","true");
    }else{
      openMega(button.dataset.mega,button);
    }
  });
});
$$("[data-mega]").forEach((button)=>{
  button.addEventListener("mouseenter",()=>{
    if(window.innerWidth>930) openMega(button.dataset.mega,button);
  });
});

document.addEventListener("click",(event)=>{
  if(!event.target.closest(".mega-menu")&&!event.target.closest("[data-mega]")) closeMega();
});

const menuButton=$("#menuButton");
const mainNav=$("#mainNav");
menuButton.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  document.body.classList.toggle("menu-open",open);
  closeMega();
});
mainNav.addEventListener("click",(event)=>{
  if(event.target.closest("a")){
    mainNav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded","false");
  }
});

const languageButton=$("#languageButton");
const languageMenu=$("#languageMenu");
languageButton.textContent=`${language.toUpperCase()} `;
const chevron=document.createElement("span");
chevron.textContent="⌄";
languageButton.append(chevron);
languageButton.addEventListener("click",()=>{
  const open=languageMenu.classList.toggle("open");
  languageMenu.setAttribute("aria-hidden",String(!open));
  languageButton.setAttribute("aria-expanded",String(open));
});
$$("[data-language]").forEach((button)=>{
  button.addEventListener("click",()=>{
    language=button.dataset.language;
    localStorage.setItem("avia-language",language);
    document.documentElement.lang=language;
    languageButton.firstChild.textContent=language.toUpperCase();
    languageMenu.classList.remove("open");
    languageButton.setAttribute("aria-expanded","false");
    applyNavigationLanguage();
    renderRoute();
  });
});

function applyNavigationLanguage(){
  const labels={
    az:["Ana səhifə","Uçuşlar","Sərnişinlər","Xidmətlər","Aeroport haqqında","Nəqliyyat","Mağazalar və restoranlar","Xəbərlər","Əlaqə"],
    en:["Home","Flights","Passengers","Services","About the airport","Transport","Shopping and dining","News","Contact"],
    ru:["Главная","Рейсы","Пассажиры","Услуги","Об аэропорте","Транспорт","Магазины и рестораны","Новости","Контакты"]
  }[language];
  $$(".main-nav [data-route]").forEach((link)=>{
    const route=link.dataset.route;
    link.textContent={home:labels[0],news:labels[7],contact:labels[8]}[route]||link.textContent;
  });
  const megaButtons=$$(".main-nav [data-mega]");
  megaButtons.forEach((button,index)=>{
    const label=labels[index+1];
    if(label) button.firstChild.textContent=`${label} `;
  });
  $("#globalSearchButton").querySelector("span").textContent=ui[language].search;
}

function flightRows(){
  return [
    {airline:"AZAL",flight:"J2 822",city:language==="en"?"Istanbul":language==="ru"?"Стамбул":"İstanbul",planned:"08:25",terminal:"1",gate:"A12",status:language==="en"?"Boarding":language==="ru"?"Посадка":"Minik başlayıb",kind:"status-registration"},
    {airline:"Turkish Airlines",flight:"TK 395",city:language==="en"?"Istanbul":language==="ru"?"Стамбул":"İstanbul",planned:"10:40",terminal:"1",gate:"B04",status:language==="en"?"On time":language==="ru"?"По расписанию":"Vaxtında",kind:""},
    {airline:"AZAL",flight:"J2 074",city:language==="en"?"London":language==="ru"?"Лондон":"London",planned:"12:15",terminal:"1",gate:"A08",status:language==="en"?"Delayed":language==="ru"?"Задержан":"Gecikir",kind:"status-delayed"},
    {airline:"Pegasus",flight:"PC 617",city:language==="en"?"Istanbul":language==="ru"?"Стамбул":"İstanbul",planned:"14:30",terminal:"1",gate:"B11",status:language==="en"?"Scheduled":language==="ru"?"По графику":"Gözlənilir",kind:""}
  ];
}

function flightsBoard(type="departures"){
  const rows=flightRows();
  const title=type==="arrivals"?ui[language].arrivals:ui[language].departures;
  return `<div class="status-board"><div class="board-toolbar"><strong>${title}</strong><span>${ui[language].demo}</span></div><div class="table-wrap"><table class="board-table"><thead><tr><th>Aviaşirkət</th><th>Reys</th><th>${type==="arrivals"? (language==="az"?"Haradan":"From"):(language==="az"?"Haraya":"To")}</th><th>${type==="arrivals"? (language==="az"?"Gəlmə":"Arrival"):(language==="az"?"Gediş":"Departure")}</th><th>Terminal</th><th>${language==="az"?"Qapı / lent":"Gate / belt"}</th><th>Status</th></tr></thead><tbody>${rows.map((row)=>`<tr><td><strong>${row.airline}</strong></td><td>${row.flight}</td><td>${row.city}</td><td>${row.planned}</td><td>${row.terminal}</td><td>${type==="arrivals"? "Lent 3":row.gate}</td><td><span class="status-badge ${row.kind}">${row.status}</span></td></tr>`).join("")}</tbody></table></div></div>`;
}

function renderFlightPanel(){
  return `<section class="flight-panel-wrap"><div class="container"><div class="flight-panel">
    <div class="flight-tabs"><button type="button" class="flight-tab active" data-home-flight-tab="departures">${ui[language].departures}</button><button type="button" class="flight-tab" data-home-flight-tab="arrivals">${ui[language].arrivals}</button><button type="button" class="flight-tab" data-home-flight-tab="search">${ui[language].searchFlight}</button></div>
    <div class="flight-fields">
      <label class="flight-field">${ui[language].from}<select id="homeFrom">${airports.map((a)=>`<option value="${a[0]}">${airportLabel(a[0])}</option>`).join("")}</select></label>
      <label class="flight-field">${ui[language].to}<select id="homeTo">${airports.map((a)=>`<option value="${a[0]}">${airportLabel(a[0])}</option>`).join("")}</select></label>
      <label class="flight-field">${ui[language].date}<input id="homeDate" type="date" /></label>
      <label class="flight-field">${ui[language].passenger}<select><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
      <button class="button button-dark" type="button" id="homeFlightSearch">${ui[language].flightSearch} →</button>
    </div>
    <p class="flight-notice" id="homeFlightNotice"></p>
  </div></div></section>`;
}

function setHomeDate(){
  const date=$("#homeDate");
  if(!date) return;
  const now=new Date();
  const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);
  date.value=local.toISOString().slice(0,10);
  date.min=date.value;
}

function renderHome(){
  return `<section class="hero">
    <div class="hero-backdrop"><img src="assets/aircraft-landing.png" alt="${ui[language].airportTitle}" /><div class="hero-grid"></div></div>
    <div class="container hero-content"><div class="hero-copy"><span class="kicker" style="color:#a9dfff">${ui[language].heroEyebrow}</span><h1>${ui[language].heroTitle}</h1><p>${ui[language].heroText}</p><div class="hero-actions"><a class="button button-primary" href="#/flights/search">Uçuş axtar</a><button class="button button-outline" type="button" data-open-support>Dəstək</button></div></div><div class="hero-route"><i></i><span>GYD · BAKU</span></div></div>
  </section>
  ${renderFlightPanel()}
  <section class="section" id="departures"><div class="container"><div class="section-header"><div><span class="kicker">${ui[language].departures} və ${ui[language].arrivals}</span><h2>Uçuş monitoru</h2></div><a class="text-link" href="#/flights/departures">${ui[language].viewAll} ↗</a></div>${flightsBoard("departures")}</div></section>
  <section class="section section-soft"><div class="container"><div class="section-header"><div><span class="kicker">TƏCİLİ BİLMƏLİYİNİZ</span><h2>${ui[language].popularServices}</h2></div><a class="text-link" href="#/services">${ui[language].viewAll} ↗</a></div><div class="service-grid">${renderServiceCards()}</div></div></section>
  <section class="section"><div class="container"><div class="section-header"><div><span class="kicker">SƏRNİŞİN MƏLUMATLARI</span><h2>${ui[language].passengerInfo}</h2></div><a class="text-link" href="#/passengers/prepare">${ui[language].viewAll} ↗</a></div><div class="feature-grid"><a class="feature-main" href="#/passengers/check-in"><img src="assets/airport-terminal.svg" alt="Aeroport terminali" /><div class="feature-main-content"><span class="kicker" style="color:#b6e3ff">Hazırlıq və qeydiyyat</span><h2>Uçuşa rahat başlayın</h2><p>Onlayn qeydiyyatdan baqaj və təhlükəsizlik yoxlanışına qədər addım-addım bələdçi.</p></div></a><div class="feature-side"><a class="feature-side-card" href="#/passengers/baggage"><span class="kicker">BAQAJ</span><h3>Baqaj qaydaları</h3><p>Əl yükü və qeydiyyat olunmuş baqajla bağlı əsas qaydaları öyrənin.</p><span class="text-link">Ətraflı ↗</span></a><a class="feature-side-card" href="#/passengers/security"><span class="kicker">TƏHLÜKƏSİZLİK</span><h3>Təhlükəsizlik yoxlanışı</h3><p>Mayelər, cihazlar və şəxsi əşyaların təhlükəsiz keçidi.</p><span class="text-link">Ətraflı ↗</span></a></div></div></div></section>
  <section class="section section-soft"><div class="container"><div class="section-header"><div><span class="kicker">BİRLAŞDIRICI YOL</span><h2>${ui[language].transportTitle}</h2></div><a class="text-link" href="#/transport">${ui[language].viewAll} ↗</a></div><div class="transport-grid">${renderImageCards("transport")}</div></div></section>
  <section class="section"><div class="container"><div class="section-header"><div><span class="kicker">XƏLİQLİ ƏYLƏNƏCƏKLƏR</span><h2>${ui[language].shoppingTitle}</h2></div><a class="text-link" href="#/shopping">${ui[language].viewAll} ↗</a></div><div class="shopping-grid">${renderImageCards("shopping")}</div></div></section>
  <section class="section section-soft"><div class="container"><div class="section-header"><div><span class="kicker">BİLDİRİŞLƏR VƏ XƏBƏRLƏR</span><h2>${ui[language].newsTitle}</h2></div><a class="text-link" href="#/news">${ui[language].viewAll} ↗</a></div><div class="news-grid">${renderNewsCards()}</div></div></section>
  <section class="map-strip"><iframe title="Heydər Əliyev Beynəlxalq Aeroportu xəritəsi" src="https://www.openstreetmap.org/export/embed.html?bbox=50.005%2C40.435%2C50.09%2C40.50&layer=mapnik&marker=40.4675%2C50.0467" loading="lazy"></iframe><div class="map-info"><span class="kicker">GYD · BAKU</span><h3>${ui[language].airportTitle}</h3><p>Terminal, marşrut və xidmət məlumatlarını yola düşməzdən əvvəl rəsmi resurslardan yoxlayın.</p><a class="text-link" href="#/airport/location">Aeroportun yerləşməsi ↗</a></div></section>`;
}

function renderServiceCards(){
  const cards=[
    ["vip","✦","VIP xidmətlər","Fərdi qarşılanma, məsləhət və vəzifəli müşayiət"],
    ["lounges","⌂","Biznes zalı","İstirahət, iş və gözləmə rahatlığı"],
    ["fast-track","»","Fast Track","Sürətləndirilmiş yoxlama məlumatı"],
    ["baggage","▤","Baqaj xidməti","Baqaj qablaşdırma və əlavə xidmətlər"]
  ];
  return cards.map(([id,icon,title,text])=>`<a class="service-card" href="#/services/${id}"><span class="service-icon">${icon}</span><h3>${title}</h3><p>${text}</p><span class="text-link">Xidmətə bax ↗</span></a>`).join("");
}

function renderImageCards(type){
  if(type==="transport"){
    return [
      ["express","express","Ekspress avtobus","Şəhər və aeroport arasında seçim"],
      ["taxi","taxi","Taksi","Rəsmi dayanacaqlardan keçidin planlanması"],
      ["short-parking","parking","Qısamüddətli parkinq","Gəlmə və avtomobil qarşılamaları"]
    ].map(([id,_,title,text])=>`<a class="image-card" href="#/transport/${id}"><img src="assets/transport.svg" alt="${title}" /><div class="image-card-content"><span class="kicker" style="color:#b8dfff">NƏQLİYYAT</span><h3>${title}</h3><p>${text}</p><span class="text-link" style="color:#fff">Məlumatı aç ↗</span></div></a>`).join("");
  }
  return [
    ["duty-free","duty","Duty Free","Sərnişinlər üçün gömrük alış imkanı"],
    ["restaurants","restaurant","Restoranlar","Tam xidmətli yemək seçimləri"],
    ["cafes","cafe","Kafelər","Qəhvə və yüngül təam seçimləri"]
  ].map(([id,_,title,text])=>`<a class="image-card" href="#/shopping/${id}"><img src="assets/dining.svg" alt="${title}" /><div class="image-card-content"><span class="kicker" style="color:#b8dfff">TERMINAL XİDMƏTLƏRİ</span><h3>${title}</h3><p>${text}</p><span class="text-link" style="color:#fff">Araşdırın ↗</span></div></a>`).join("");
}

function renderNewsCards(){
  return [
    ["2026","Terminal məlumatları","Sərnişinlər üçün uçuşdan əvvəl rəhbərlik","Əsas yoxlama mərhələləri və düzgün planlama məsləhətləri.","prepare"],
    ["2026","Aviasiya","Yeni istiqamətləri necə izləmək olar","Növü, aviaşirkət və uçuş statusunun əsas mənbələrini bilin.","tracking"],
    ["2026","Xidmətlər","Aeroportda sürətli məsləhət","Ailə, VIP və xüsusi yardım xidmətlərinin istiqamətlərini müqayisə edin.","services"]
  ].map(([year,category,title,text,id])=>`<article class="news-card"><img src="${id==="tracking"?"assets/aircraft-landing.png":"assets/airport-terminal.svg"}" alt="${title}" /><div class="news-card-content"><time>${category} · ${year}</time><h3>${title}</h3><p>${text}</p><a class="text-link" style="color:#b8e3fb" href="${id==="tracking"?"#/flights/tracking":id==="prepare"?"#/passengers/prepare":"#/services"}">Ətraflı oxu ↗</a></div></article>`).join("");
}

function pageHero(title,subtitle,group,id=""){
  let image="assets/airport-terminal.svg";
  if(group==="flights") image="assets/aircraft-landing.png";
  else if(group==="services"&&["lounges","vip","family"].includes(id)) image="assets/lounges.svg";
  else if(group==="services"&&["baggage","lost-found"].includes(id)) image="assets/baggage.svg";
  else if(group==="transport") image="assets/transport.svg";
  else if(group==="shopping") image="assets/dining.svg";
  return `<section class="page-hero"><img src="${image}" alt="${escapeHtml(title)}" /><div class="container"><div class="breadcrumb"><a href="#/">Ana səhifə</a><span>›</span><span>${escapeHtml(title)}</span></div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(subtitle)}</p></div></section>`;
}

function sideNav(group,id){
  if(!mega[group]) return "";
  const items=mega[group].items.map((item)=>{
    const pos=language==="en"?[3,4]:language==="ru"?[5,6]:[1,2];
    return `<a class="${item[0]===id?"active":""}" href="#/${group}/${item[0]}">${escapeHtml(item[pos[0]])}</a>`;
  }).join("");
  const title=mega[group][language]?.title||group;
  return `<aside class="side-nav"><h3>${escapeHtml(title)}</h3>${items}</aside>`;
}

function routeCopy(route){
  return route.sections.map((section)=>{
    const pos=language==="en"?[2,3]:language==="ru"?[4,5]:[0,1];
    return {title:section[pos[0]],text:section[pos[1]]};
  });
}

function renderArticle(route){
  const title=route.title[language]||route.title.az;
  const local=localTitle(route.group,route.id);
  const subtitle=local?.subtitle||title;
  const copy=routeCopy(route);
  const facts=[
    ["PLANLAYIN","Səyahətdən əvvəl məlumatı aviaşirkət və hava limanı ilə yoxlayın"],
    ["SƏNƏDLƏR","Bilet, pasport və bron məlumatını hazır saxlayın"],
    ["RƏSMİ MƏNBƏ","Aktual cədvəllər və qaydalar üçün rəsmi kanallardan istifadə edin"]
  ];
  const faqs=[
    ["Bu məlumatlar aktuallığı nə zaman yoxlanmalıdır?","Uçuşdan əvvəl, səyahət günündə və dəyişiklik olduqda rəsmi aviaşirkət və hava limanı kanallarından yoxlama aparılmalıdır."],
    ["Bu səhifədə real bron və ya canlı uçuş məlumatı var mı?","Xeyr. Bu prototipdə brob və canlı status inteqrasiyası yoxdur. Uçuş kartları nümayiş məqsədilə göstərilir."],
    ["Digər yardım hansı formada verilir?","Aeroportun informasiya xidməti və rəsmi aviaşirkət nümayəndəsi konkret marşrut üçün ən dəqiq yönləndirməni təqdim edə bilər."]
  ];
  return `${pageHero(title,subtitle,route.group,route.id)}<section class="content-page"><div class="container content-layout">${sideNav(route.group,route.id)}<article class="article-content"><h2>${copy[0]?.title||title}</h2><p class="article-lead">${copy[0]?.text||subtitle}</p><div class="info-band">${facts.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join("")}</div>${copy.slice(1).map((item)=>`<h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.text)}</p>`).join("")}<div class="notice-box"><strong>Vacib qeyd:</strong> Cədvəl, yerləşmə, tarif və əməliyyat məlumatları dəyişə bilər. Buradakı məlumatlar yalnız istifadəni planlamağa kömək edir.</div><h2>Tez-tez verilən suallar</h2><div class="faq-list">${faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></article></div></section>`;
}

function renderFlightRoute(part){
  const titles={
    az:{departures:["Gediş uçuşları","Hava limanından planlaşdırılan və faktiki gediş uçuşları"],arrivals:["Gəliş uçuşları","Aeroporta gələn uçuşların göstəriciləri"],search:["Uçuş axtarışı","Reys nömrəsi, aviaşirkət və istiqamət üzrə axtarış"],tracking:["Reysin izlənməsi","Planlaşdırılan və faktiki uçuş zamanları"]},
    en:{departures:["Departures","Scheduled and actual outbound flights"],arrivals:["Arrivals","Flights arriving at the airport"],search:["Flight search","Search by flight number, airline or route"],tracking:["Flight tracking","Scheduled and actual flight times"]},
    ru:{departures:["Вылеты","Запланированные и фактические вылеты"],arrivals:["Прилёты","Рейсы, прибывающие в аэропорт"],search:["Поиск рейса","По номеру, авиакомпании или направлению"],tracking:["Отслеживание","Плановые и фактические времена"]}
  };
  const [title,subtitle]=titles[language][part]||titles.az.departures;
  let controls="";
  if(part==="search"){
    controls=`<div class="flight-page-controls"><input id="flightSearchQuery" type="search" placeholder="${language==="az"?"Reys nömrəsi, şəhər və ya aviaşirkət":language==="ru"?"Номер, город или авиакомпания":"Flight number, city or airline"}" /><input id="flightSearchDate" type="date" /><button class="button button-dark" type="button" id="runFlightSearch">Axtar</button></div><div id="flightSearchResults"></div>`;
  } else if(part==="tracking"){
    controls=`<div class="flight-page-controls"><input id="trackFlight" type="search" placeholder="Reys nömrəsi, məsələn J2 822" /><input id="trackDate" type="date" /><button class="button button-dark" type="button" id="runTrack">Statusu göstər</button></div><div id="trackResult"></div>`;
  }
  return `${pageHero(title,subtitle,"flights")}<section class="content-page"><div class="container content-layout">${sideNav("flights",part)}<article class="article-content"><h2>${title}</h2><p class="article-lead">${subtitle}. Bu nümayişdə uçuş məlumatları real vaxt və canlı bronninq sistemi kimi təqdim edilmir; aşağıdakı məlumatlar yalnız demonstrasiya cədvəlidir.</p>${controls||flightsBoard(part==="arrivals"?"arrivals":"departures")}<div class="notice-box"><strong>${ui[language].demo}:</strong> Faktiki uçuş məlumatı, reys statusu, qapı, baqaj lentinin nömrəsi və cədvəllər dəyişə bilər. Səyahət günü rəsmi aviaşirkət və hava limanı məlumatına baxın.</div></article></div></section>`;
}

function renderNews(){
  const articles=[
    ["Sərnişin hazırlığı","Uçuşdan əvvəl sənədlər və qeydiyyat","Səyahətin hər mərhələsində vaxtı planlaşdırmaq və əsas sənədləri düzgün təşkil etmək barədə praktik bələdçi.","prepare","2026"],
    ["Aeroport xidmətləri","Terminaldə hərəkət və məlumat","İnformasiya, baqaj, tibbi yardım və xüsusi ehtiyaclar üçün ümumi marşrutlar.","services","2026"],
    ["Uçuş məlumatı","Cədvəlləri necə düzgün oxumaq olar","Gediş, gəliş, gecikmə və qapı dəyişikliyi terminlərini başa düşmək.","tracking","2026"]
  ];
  return `${pageHero("Xəbərlər və yeniliklər","Aeroport və sərnişin xidmətləri ilə bağlı nəzəri, yönləndirici və anlaşıqlı məlumatlar","airport")}<section class="section"><div class="container"><div class="section-header"><div><span class="kicker">XƏBƏRLƏR MƏRKƏZİ</span><h2>Son yeniliklər</h2></div></div><div class="news-grid">${articles.map(([cat,title,text,id,year])=>`<article class="news-card"><img src="${id==="tracking"?"assets/aircraft-landing.png":"assets/airport-terminal.svg"}" alt="${title}" /><div class="news-card-content"><time>${cat} · ${year}</time><h3>${title}</h3><p>${text}</p><a class="text-link" style="color:#b8e3fb" href="${id==="prepare"?"#/passengers/prepare":id==="tracking"?"#/flights/tracking":"#/services"}">Ətraflı oxu ↗</a></div></article>`).join("")}</div></div></section>`;
}

function renderContact(){
  return `${pageHero("Əlaqə və yönləndirmə","Rəsmi xidmətlər, sərnişin dəstəyi və məlumat alınması","airport")}<section class="content-page"><div class="container content-layout"><aside class="side-nav"><h3>Əlaqə bölmələri</h3><a class="active" href="#/contact">Ümumi əlaqə</a><a href="#/services/information">İnformasiya xidməti</a><a href="#/services/lost-found">İtirilmiş əşyalar</a><a href="#/services/medical">Tibbi yardım</a></aside><article class="article-content"><h2>Aeroportda düzgün dəstəyə necə çatmaq olar</h2><p class="article-lead">Xidmət növü müəyyənləşdirildikdən sonra istifadəçi müvafiq terminal informasiya masası, aviaşirkət nümayəndəsi və ya rəsmi hava limanı xidmətindən yardım əldə edə bilər.</p><div class="info-band"><div><b>Ümumi məlumat</b><span>Aeroport terminallarında informasiya masasına müraciət edin.</span></div><div><b>Xüsusi yardım</b><span>Aviaşirkətə uçuşdan əvvəl ayrıca müraciət edin.</span></div><div><b>İtirilmiş əşyalar</b><span>Aeroport və aviaşirkətinizin itirilmiş əşyalar prosedurunu izləyin.</span></div></div><h2>İnteraktiv demo forması</h2><p>Müraciətinin növü və təfərrüatları rəsmi xidmətə göndərilmədən göstərmək üçün aşağıdakı formuladan istifadə edin.</p><button class="button button-dark" type="button" id="contactSupport">Demo müraciət aç</button></article></div></section>`;
}

function renderRoute(){
  closeMega();
  const hash=location.hash.replace(/^#/,"")||"/";
  const parts=hash.split("/").filter(Boolean);
  let html="";
  if(parts.length===0||parts[0]==="home"){
    html=renderHome();
  }else if(parts[0]==="flights"){
    html=renderFlightRoute(parts[1]||"departures");
  }else if(parts[0]==="news"){
    html=renderNews();
  }else if(parts[0]==="contact"){
    html=renderContact();
  }else if(parts.length===1&&mega[parts[0]]){
    const group=parts[0];
    const first=mega[group].items[0][0];
    const title=mega[group][language]?.title||group;
    html=`${pageHero(title,mega[group][language]?.text||"",group)}<section class="section"><div class="container"><div class="section-header"><div><span class="kicker">${title}</span><h2>${ui[language].viewAll}</h2></div></div><div class="service-grid">${mega[group].items.map((item)=>{
      const pos=language==="en"?[3,4]:language==="ru"?[5,6]:[1,2];
      return `<a class="service-card" href="#/${group}/${item[0]}"><span class="service-icon">${item[7]||"→"}</span><h3>${escapeHtml(item[pos[0]])}</h3><p>${escapeHtml(item[pos[1]])}</p><span class="text-link">Ətraflı ↗</span></a>`;
    }).join("")}</div></div></section>`;
  }else if(parts.length===2&&mega[parts[0]]){
    const group=parts[0],id=parts[1];
    const route=routeData[`${group}/${id}`];
    if(route){
      html=renderArticle(route);
    }else{
      html=renderArticle({group,id,title:{az:"Məlumat səhifəsi",en:"Information",ru:"Информация"},sections:[["Ümumi məlumat","Bu bölmə üçün geniş məlumat hazırlanır.","Overview","Information for this section is being prepared.","Обзор","Информация готовится."]]});
    }
  }else{
    html=`${pageHero("Səhifə tapılmadı","Sorğulanan ünvan mövcud səhifəyə uyğun gəlmir","airport")}<section class="section"><div class="container"><h2>Bu bölməyə qayıdın</h2><p><a class="text-link" href="#/">Ana səhifə</a></p></div></section>`;
  }
  mainContent.innerHTML=html;
  $("#copyrightYear").textContent=new Date().getFullYear();
  wireDynamicEvents();
  window.scrollTo({top:0,behavior:"instant"});
}

function wireDynamicEvents(){
  $$("[data-open-support]").forEach((button)=>button.addEventListener("click",openSupport));
  const homeSearch=$("#homeFlightSearch");
  if(homeSearch){
    setHomeDate();
    homeSearch.addEventListener("click",()=>{
      const from=$("#homeFrom").value,to=$("#homeTo").value;
      if(from===to){
        showToast(language==="az"?"Haradan və hara fərqli olmalıdır.":language==="ru"?"Выберите разные аэропорты.":"Choose two different airports.");
        return;
      }
      const notice=$("#homeFlightNotice");
      notice.classList.add("show");
      notice.textContent=language==="az"?`Demo istiqamət: ${airportLabel(from)} → ${airportLabel(to)}. Real uçuş cədvəli və bron məlumatı bu prototipdə mövcud deyil.`:language==="ru"?`Демо-направление: ${airportLabel(from)} → ${airportLabel(to)}. Актуальное расписание и бронирование здесь не представлены.`:`Demo route: ${airportLabel(from)} → ${airportLabel(to)}. Live schedules and booking are not available in this prototype.`;
      location.hash="/flights/search";
    });
  }
  $$(".flight-tab").forEach((tab)=>{
    tab.addEventListener("click",()=>{
      $$(".flight-tab").forEach((item)=>item.classList.remove("active"));
      tab.classList.add("active");
      const type=tab.dataset.homeFlightTab;
      if(type==="departures"||type==="arrivals") location.hash=`/flights/${type}`;
      else location.hash="/flights/search";
    });
  });
  $("#runFlightSearch")?.addEventListener("click",runFlightSearch);
  $("#runTrack")?.addEventListener("click",runTrack);
  $("#contactSupport")?.addEventListener("click",openSupport);
  $("#flightSearchDate")?.setAttribute("min",new Date().toISOString().slice(0,10));
  $("#trackDate")?.setAttribute("min",new Date().toISOString().slice(0,10));
  wireGlobalSearchResultLinks();
}

function runFlightSearch(){
  const query=$("#flightSearchQuery")?.value.trim().toLowerCase();
  const result=$("#flightSearchResults");
  if(!result) return;
  if(!query){
    result.innerHTML=`<div class="notice-box">${language==="az"?"Reys nömrəsi, şəhər və ya aviaşirkət adı daxil edin.":"Enter a flight number, city or airline."}</div>`;
    return;
  }
  const matched=flightRows().filter((row)=>`${row.flight} ${row.airline} ${row.city}`.toLowerCase().includes(query));
  result.innerHTML=matched.length?flightsBoard("departures").replace("Gedişlər","Axtarış nəticələri"): `<div class="notice-box">${language==="az"?"Bu demo indeksdə uyğun uçuş tapılmadı. Reallar üçün rəsmi aviaşirkət məlumatından istifadə edin.":"No matching demo flight was found. Verify with the official airline."}</div>`;
}

function runTrack(){
  const query=$("#trackFlight")?.value.trim().toLowerCase();
  const result=$("#trackResult");
  if(!query){
    result.innerHTML=`<div class="notice-box">${language==="az"?"Reys nömrəsini daxil edin.":"Enter a flight number."}</div>`;
    return;
  }
  const row=flightRows().find((item)=>item.flight.toLowerCase().includes(query));
  result.innerHTML=row? flightsBoard("departures").replace("<div class=\"board-toolbar\"><strong>Gedişlər</strong>",`<div class="board-toolbar"><strong>${ui[language].tracking}</strong>`):`<div class="notice-box">${language==="az"?"Bu prototipdə reys real vaxtla izlənmir. Rəsmi aviaşirkət kanallarını yoxlayın.":"This prototype does not track live flights. Verify with the carrier."}</div>`;
}

function wireGlobalSearchResultLinks(){}

const searchOverlay=$("#searchOverlay");
const supportOverlay=$("#supportOverlay");
function openOverlay(overlay){
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.classList.add("overlay-open");
  setTimeout(()=>$(".global-search-field input",overlay)?.focus(),50);
}
function closeOverlay(overlay){
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  if(!$$(".overlay.open").length) document.body.classList.remove("overlay-open");
}
function openSupport(){ openOverlay(supportOverlay); }
$("#globalSearchButton").addEventListener("click",()=>openOverlay(searchOverlay));
$("#headerSearchButton").addEventListener("click",()=>openOverlay(searchOverlay));
$("#supportButton").addEventListener("click",openSupport);
$$("[data-close-overlay]").forEach((button)=>button.addEventListener("click",()=>closeOverlay(button.closest(".overlay"))));
$$(".overlay").forEach((overlay)=>overlay.addEventListener("click",(event)=>{if(event.target===overlay)closeOverlay(overlay);}));
document.addEventListener("keydown",(event)=>{
  if(event.key==="Escape"){
    closeMega();
    $$(".overlay.open").forEach(closeOverlay);
  }
});

const globalSearchInput=$("#globalSearchInput");
const searchResults=$("#searchResults");
function currentSearchIndex(){
  const fresh=[];
  Object.keys(mega).forEach((group)=>{
    mega[group].items.forEach((item)=>{
      const pos=language==="en"?[3,4]:language==="ru"?[5,6]:[1,2];
      fresh.push({title:item[pos[0]],subtitle:item[pos[1]],category:mega[group][language]?.title||group,href:`#/${group}/${item[0]}`,icon:item[7]||"→"});
    });
  });
  airports.forEach((a)=>{
    const city=a[language==="en"?2:language==="ru"?3:1];
    fresh.push({title:city,subtitle:`${a[0]} · ${language==="az"?"İstiqamət":"Destination"}`,category:language==="az"?"Uçuş istiqaməti":"Flights",href:"#/flights/search",icon:"✈"});
  });
  return fresh;
}
function performSearch(query){
  const items=currentSearchIndex();
  const value=query.trim().toLowerCase();
  if(!value){
    searchResults.innerHTML="";
    return;
  }
  const matches=items.filter((item)=>`${item.title} ${item.subtitle} ${item.category}`.toLowerCase().includes(value)).slice(0,9);
  searchResults.innerHTML=matches.length? matches.map((item)=>`<a class="search-result" href="${item.href}"><span class="search-result-icon">${item.icon}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.category)} · ${escapeHtml(item.subtitle)}</small></span><span>→</span></a>`).join(""):`<div class="notice-box">${language==="az"?"Uyğun nəticə tapılmadı. Mövzu, şəhər və ya xidmət adını dəyişdirin.":"No matching result. Try a city or service name."}</div>`;
}
globalSearchInput.addEventListener("input",()=>performSearch(globalSearchInput.value));
$$(".search-suggestions button").forEach((button)=>button.addEventListener("click",()=>{
  globalSearchInput.value=button.textContent;
  performSearch(globalSearchInput.value);
}));
const searchSuggestionLabels={
  az:["Baqaj","VIP","Uçuş nömrəsi","Nəqliyyat"],
  en:["Baggage","VIP","Flight number","Transport"],
  ru:["Багаж","VIP","Номер рейса","Транспорт"]
};
$("#searchSuggestions").innerHTML=searchSuggestionLabels[language].map((label)=>`<button type="button">${label}</button>`).join("");
$("#searchSuggestions").addEventListener("click",(event)=>{
  if(event.target.matches("button")){
    globalSearchInput.value=event.target.textContent;
    performSearch(globalSearchInput.value);
  }
});

$("#supportForm").addEventListener("submit",(event)=>{
  event.preventDefault();
  closeOverlay(supportOverlay);
  showToast(language==="az"?"Demo müraciət nümunə üçün yaradıldı. Real xidmətə göndərilmədi.":"A demo request was created. It was not sent to a real service.");
  event.currentTarget.reset();
});

$("#contrastButton").addEventListener("click",(event)=>{
  const active=document.body.classList.toggle("high-contrast");
  event.currentTarget.setAttribute("aria-pressed",String(active));
});

window.addEventListener("hashchange",renderRoute);
applyNavigationLanguage();
renderRoute();
