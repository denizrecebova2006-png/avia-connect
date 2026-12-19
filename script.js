const airportList = [
  { code: "GYD", city: "Baku", az: "Bakı", en: "Baku", ru: "Баку" },
  { code: "IST", city: "Istanbul", az: "İstanbul", en: "Istanbul", ru: "Стамбул" },
  { code: "SAW", city: "Istanbul (Sabiha Gökçen)", az: "İstanbul (Sabiha Gökçen)", en: "Istanbul (Sabiha Gökçen)", ru: "Стамбул (Сабиха Гёкчен)" },
  { code: "LHR", city: "London", az: "London", en: "London", ru: "Лондон" },
  { code: "CDG", city: "Paris", az: "Paris", en: "Paris", ru: "Париж" },
  { code: "FRA", city: "Frankfurt", az: "Frankfurt", en: "Frankfurt", ru: "Франкфурт" },
  { code: "DXB", city: "Dubai", az: "Dubay", en: "Dubai", ru: "Дубай" },
  { code: "DOH", city: "Doha", az: "Doha", en: "Doha", ru: "Доха" },
  { code: "TBS", city: "Tbilisi", az: "Tbilisi", en: "Tbilisi", ru: "Тбилиси" },
  { code: "VIE", city: "Vienna", az: "Vyana", en: "Vienna", ru: "Вена" },
  { code: "FCO", city: "Rome", az: "Roma", en: "Rome", ru: "Рим" },
  { code: "AMS", city: "Amsterdam", az: "Amsterdam", en: "Amsterdam", ru: "Амстердам" },
  { code: "JED", city: "Jeddah", az: "Ciddə", en: "Jeddah", ru: "Джидда" },
  { code: "TAS", city: "Tashkent", az: "Daşkənd", en: "Tashkent", ru: "Ташкент" },
  { code: "ALA", city: "Almaty", az: "Almatı", en: "Almaty", ru: "Алматы" },
  { code: "DEL", city: "Delhi", az: "Dehli", en: "Delhi", ru: "Дели" },
  { code: "BEG", city: "Belgrade", az: "Belqrad", en: "Belgrade", ru: "Белград" },
  { code: "ATH", city: "Athens", az: "Afina", en: "Athens", ru: "Афины" },
  { code: "KWI", city: "Kuwait City", az: "Küveyt", en: "Kuwait City", ru: "Эль-Кувейт" },
  { code: "RMO", city: "Chisinau", az: "Kişinyov", en: "Chisinau", ru: "Кишинёв" }
];

const translations = {
  az: {
    nav_flights: "Uçuşlar", nav_services: "Xidmətlər", nav_airport: "Hava limanı", nav_procedures: "Prosedurlar", nav_training: "Təlim", nav_about: "Proqram haqqında",
    topline: "Heydər Əliyev Beynəlxalq Aeroportu · Bakı, Azərbaycan", support_button: "Dəstək",
    hero_eyebrow: "SƏYAHƏTİNİZİN HƏR ADDIMINDA", hero_title: "Uçuşdan enişədək,<br><em>yanınızdayıq.</em>",
    hero_text: "Biletləri müqayisə edin, Heydər Əliyev Aeroportunu kəşf edin və səyahət zamanı dəstək alın.",
    sound_off: "Səs bağlıdır", sound_on: "Səs açıqdır", sound_control: "Təyyarə səsini aç və ya söndür",
    sound_help: "Səs yalnız düyməyə basdıqda başlayır; bu, sintez edilmiş demo effektidir.",
    sound_unavailable: "Bu brauzer audio effektini dəstəkləmir.", sound_error: "Təyyarə səsini başlatmaq mümkün olmadı.",
    search_cta: "Uçuş axtar", about_cta: "Platforma haqqında", hero_caption: "HEYDƏR ƏLİYEV BEYNƏLXALQ AEROPORTU · GYD",
    demo_label: "Nümayiş prototipi · Demo məlumatlar", flight_kicker: "SƏYAHƏTƏ BAŞLAYIN", flight_title: "Uçuşunuzu tapın",
    flight_caption: "Bir neçə istiqamət üzrə demo təklifləri müqayisə edin.", round_trip: "Gediş-dönüş", one_way: "Bir istiqamət",
    from: "Haradan", to: "Haraya", depart_date: "Gediş tarixi", return_date: "Qayıdış tarixi", passengers: "Sərnişin sayı",
    search_flights: "Uçuşları axtar", search_note: "Qiymətlər, vaxtlar və aviaşirkət təklifləri yalnız prototip nümunəsidir; real bron və canlı cədvəl deyil.",
    results_hint: "İstiqaməti seçib “Uçuşları axtar” düyməsinə basın.", airline_note: "Aviaşirkət adları və nümunə təkliflər nümayiş məqsədlidir; tərəfdaşlıq və ya rəsmi əlaqə təsdiqi deyil.",
    airport_kicker: "BAKINI KƏŞF EDİN", airport_title: "Hava limanından başlayır", airport_more: "Hava limanı haqqında",
    airport_feature_kicker: "HEYDƏR ƏLİYEV BEYNƏLXALQ AEROPORTU", airport_feature_title: "Şəhərin hava qapısı",
    airport_feature_text: "Terminal, nəqliyyat, xidmətlər və sərnişin üçün vacib məkanları bir baxışda araşdırın.", explore_airport: "Aeroportu araşdırın",
    history_kicker: "KEÇMİŞDƏN BU GÜNƏ", history_title: "Tarix və inkişaf", history_short: "Aeroportun mərhələlərinə nəzər salın.",
    about_kicker: "LAYİHƏ HAQQINDA", about_title: "Avia Connect by Sea", about_short: "Sərnişin mərkəzli rəqəmsal prototip.",
    training_kicker: "ÖYRƏNİN VƏ İNKİŞAF EDİN", training_title: "Aviasiya təlimi", training_short: "Təlim məlumatı və xarici keçidlər.",
    map_kicker: "AEROPORTUN YERLƏŞMƏSİ", map_title: "Xəritədə tapın", open_map: "Xəritəni ayrıca aç", map_airport: "Heydər Əliyev Beynəlxalq Aeroportu",
    map_disclaimer: "Xəritə OpenStreetMap vasitəsilə göstərilir. Marşrut və nəqliyyat məlumatlarını yola düşməzdən əvvəl rəsmi mənbədən yoxlayın.",
    services_kicker: "SƏYAHƏTİ DAHA RAHAT EDİN", services_title: "Aeroport xidmətləri", all_services: "Bütün xidmətlər",
    food_title: "Qida və içki", food_text: "Restoranlar, kafelər və gözləmə zamanı dadlı fasilələr.", explore: "Araşdırın",
    shop_title: "Alış-veriş və Duty Free", shop_text: "Mağazalar və rüsumsuz ticarət üçün məlumat və faydalı məsləhətlər.",
    help_title: "Sərnişin dəstəyi", help_text: "Baqaj, gecikmə və digər səyahət məsələləri üzrə müraciət yaradın.", get_support: "Dəstək al",
    procedure_kicker: "SƏYAHƏT ÜZRƏ BƏLƏDÇİ", procedure_title: "Vacib prosedurlar bir yerdə",
    procedure_intro: "Aşağıdakı məlumatlar ümumi bələdçidir. Bilet, baqaj norması və hüquqi şərtlər aviaşirkətə, marşruta və qüvvədə olan qaydalara görə dəyişə bilər.",
    check_official: "Rəsmi məlumatı yoxlayın", download_rights: "Sərnişin hüquqları bələdçisi", download_note: "Demo xülasəni PDF kimi endirin",
    proc_checkin: "Uçuşa hazırlıq və qeydiyyat", proc_checkin_text: "Bilet və səyahət sənədlərində ad-soyad uyğunluğunu yoxlayın. Onlayn qeydiyyatın açılma/bağlanma vaxtı və hava limanında qeydiyyat masalarının iş qrafiki aviaşirkətə görə dəyişir.",
    proc_checkin_1: "Aviaşirkətin rəsmi saytında rezervasiyanı və baqaj şərtlərini yoxlayın.", proc_checkin_2: "Beynəlxalq uçuşlar üçün hava limanına əvvəlcədən gəlin; dəqiq vaxtı bilet və daşıyıcıdan təsdiqləyin.", proc_checkin_3: "Təhlükəsizlik və sərhəd nəzarətində sənədləri, minik talonunu hazır saxlayın.",
    proc_baggage: "Baqaj, itmiş və zədələnmiş əşyalar", proc_baggage_text: "Baqaj norması tarif, istiqamət və daşıyıcıdan asılıdır. Qeydiyyata verilmiş baqajın etiketini saxlayın. Baqaj zədələnib və ya gəlməyibsə, hava limanından çıxmazdan əvvəl daşıyıcının baqaj xidmətinə müraciət edin.",
    proc_bag_1: "Baqaj etiketini və boarding pass-ı saxlayın.", proc_bag_2: "PIR/baqaj uyğunsuzluğu aktının tərtibini yerüstü xidmət nümayəndəsindən soruşun.", proc_bag_3: "Müraciət nömrəsini və əlaqə məlumatlarını qeyd edin; aviaşirkətin rəsmi izləmə kanalından istifadə edin.",
    proc_delay: "Gecikmə, ləğv və qapı dəyişikliyi", proc_delay_text: "Uçuş statusu dəyişdikdə aviaşirkətin bildirişlərini və hava limanının uçuş monitorlarını yoxlayın. Növbəti addım, qayğı, yenidən bron və kompensasiya hüquqları marşruta və tətbiq edilən qanunlara görə dəyişə bilər.",
    proc_delay_1: "Aviaşirkətin nümayəndəsi ilə əlaqə saxlayın və yazılı təlimat istəyin.", proc_delay_2: "Yemək, yerləşmə, alternativ uçuş və geri ödəniş şərtlərini daşıyıcıdan təsdiqləyin.", proc_delay_3: "Xərclərin qəbzlərini və bütün bildirişləri saxlayın; hüquqi məsləhət üçün rəsmi qaydalara müraciət edin.",
    proc_rights: "Sərnişin hüquqları və yardım", proc_rights_text: "Hüquqlar uçuşu həyata keçirən daşıyıcıya, marşrutun ölkələrinə və pozuntunun növünə əsasən müəyyən edilir. Bu səhifə hüquqi məsləhət deyil və kompensasiya vəd etmir.",
    proc_rights_1: "İlk olaraq biletinizi verən və ya uçuşu həyata keçirən aviaşirkətə yazılı müraciət edin.", proc_rights_2: "Cavab verilməzsə, uyğun ölkənin mülki aviasiya qurumunun rəsmi qaydalarını yoxlayın.", proc_rights_3: "Əlçatanlıq və xüsusi yardım ehtiyaclarını daşıyıcıya əvvəlcədən bildirin.",
    proc_services: "Hava limanı xidmətlərindən istifadə", proc_services_text: "Restoran, mağaza, lounge, transfer və xüsusi yardım xidmətlərinin yerləşməsi, iş saatı və qiyməti dəyişə bilər. Sifariş və uyğunluq şərtlərini xidmət təminatçısı ilə dəqiqləşdirin.",
    proc_services_1: "Terminaldakı lövhə və hava limanının rəsmi kanalından cari məlumat alın.", proc_services_2: "Endirim və voucher yalnız tərəfdaş təsdiqləndikdən sonra etibarlı sayılır; prototip QR və vauçerləri real deyil.", proc_services_3: "Xüsusi ehtiyac və transfer vaxtı barədə aviaşirkətə və xidmət təminatçısına əvvəlcədən məlumat verin.",
    support_kicker: "SİZƏ KÖMƏK ETMƏYƏ HAZIRIQ", support_title: "Səyahət zamanı problem yarandı?", support_text: "Demo müraciət yaradın və prosesin necə işlədiyini görün. Müraciət real aviaşirkətə göndərilmir.",
    create_request: "Müraciət yarat", story_kicker: "LAYİHƏNİN MAHİYYƏTİ", story_title: "Məlumatdan inama,<br />səyahətdən təcrübəyə.",
    story_text: "Avia Connect by Sea sərnişinlərə uçuş müqayisəsi, hava limanı xidmətləri və səyahət zamanı dəstək məlumatlarını bir interfeysdə təqdim edən nümayiş prototipidir. Məqsəd funksiyaları rahat sınaqdan keçirmək və gələcək inteqrasiyaları planlaşdırmaqdır.",
    about_more: "Proqram haqqında ətraflı", footer_text: "Səyahətiniz üçün vahid demo platforma.", footer_disclaimer: "AZAL və digər qeyd olunan şirkətlərin rəsmi xidməti deyil.",
    services_modal_text: "Xidmət kateqoriyasını seçin və mövcud məlumatları öyrənin. Obyektlərin siyahısı, iş saatları, qiymətlər və endirimlər nümayiş prototipində canlı deyil.",
    food_modal: "Restoran və kafelər üçün məlumat.", help_modal: "Demo müraciət ssenarisi.", food_modal_title: "Restoranlar və kafelər",
    food_detail: "Heydər Əliyev Aeroportunda yemək və içki seçimləri terminal və hava limanının aktual məlumatlarına görə dəyişə bilər. Bu demo nümunəsində real obyekt adları, menyu, qiymət və iş saatları təsdiqlənmir.",
    before_you_go: "Səfərdən əvvəl", food_tip: "Cari obyektləri və terminaldakı yerlərini hava limanının rəsmi resurslarında yoxlayın. Qida allergiyası və xüsusi qidalanma tələblərini birbaşa obyektlə dəqiqləşdirin.",
    airport_official: "Hava limanının rəsmi saytı ↗", shop_modal: "Mağaza və rüsumsuz ticarət.", shop_modal_title: "Duty Free və mağazalar",
    shop_detail: "Mağaza, məhsul çeşidi, qiymət və iş saatları tarixə və terminala görə dəyişə bilər. Platformadakı xüsusi təkliflər hazırda nümayiş xarakteri daşıyır; endirim və vauçer real istifadə üçün aktiv deyil.",
    shop_tip: "Alış-veriş qaydalarını, əl yükü məhdudiyyətlərini və təyinat ölkəsinin gömrük normalarını rəsmi mənbələrdən yoxlayın.",
    airport_modal_title: "Heydər Əliyev Beynəlxalq Aeroportu", airport_modal_text: "Bakıya xidmət edən beynəlxalq hava limanı Xəzər regionunu müxtəlif istiqamətlərlə birləşdirir. Sərnişinlər uçuş cədvəli, terminal xidmətləri, nəqliyyat və əlaqə məlumatlarını rəsmi hava limanı resurslarından yoxlamalıdır.",
    airport_fact_1: "IATA hava limanı kodu", airport_fact_2: "Azərbaycanın paytaxtı", airport_fact_3: "Uçuş məlumatını yoxlayın",
    terminal_info: "Terminal və sərnişin məlumatı", terminal_text: "Giriş, qeydiyyat, təhlükəsizlik, transfer, əlçatanlıq və dayanacaq üzrə aktual məlumatı hava limanının rəsmi saytında yoxlayın.",
    history_text: "Bakı hava nəqliyyatı uzun müddət ərzində şəhərin və regionun inkişafı ilə yanaşı dəyişib. Heydər Əliyev Beynəlxalq Aeroportu Azərbaycanın əsas hava qapısı kimi müasir aviasiya infrastrukturunun bir hissəsidir. Tarixlər, statistikalar və mərhələlər barədə təsdiqlənmiş məlumat üçün hava limanının rəsmi tarix və xəbərlər bölməsinə baxın.",
    history_stage_1: "Bakı və region arasında hava əlaqəsinin formalaşması", history_stage_2: "Mülki aviasiyanın və beynəlxalq istiqamətlərin inkişafı", history_stage_3: "Müasir sərnişin xidmətləri və infrastrukturun yenilənməsi",
    about_modal_text: "Bu müstəqil nümayiş prototipi uçuş axtarışı, aeroport xidmətlərinə baxış və müraciət ssenarisini nümayiş etdirir. AZAL-ın, hava limanının və qeyd olunan aviaşirkətlərin rəsmi məhsulu deyil və real sistemlə əlaqələndirilməyib.",
    demo_scope: "Demo və real funksiyaların sərhədi", about_scope_text: "Uçuşlar, qiymətlər, reytinqlər və müraciət statusları nümunə məlumatdır. Bron, bilet yoxlanması, QR təsdiqi, bildiriş, hesab və agentə yönləndirmə aktiv deyil. Bu imkanlar yalnız tərəfdaş razılığı və təhlükəsiz server inteqrasiyasından sonra əlavə edilməlidir.",
    feature_1: "Üç dilli interfeys", feature_2: "Mobil uyğun dizayn", feature_3: "Genişlənə bilən struktur",
    academy_modal_title: "Aviasiya təlimi və karyera", academy_text: "Aviasiya təhsili, hazırlıq və peşəkar inkişaf üzrə kurslar, qəbul tələbləri və tarixlər proqram təminatçısına görə dəyişir. Buradakı “Academy” nişanı nümunədir, rəsmi loqo və ya təlim kataloqu deyil.",
    academy_note: "Rəsmi məlumatı təsdiqləyin", academy_note_text: "AZAL və aviasiya akademiyalarının aktual təlim proqramlarını yalnız onların rəsmi kanallarından yoxlayın.",
    request_title: "Demo müraciət yaradın", request_disclaimer: "Bu prototip müraciəti heç bir aviaşirkətə və ya hava limanına göndərmir.",
    booking_ref: "Bron nömrəsi (demo)", problem_type: "Problem növü", problem_baggage: "Baqaj", problem_delay: "Gecikmə",
    problem_cancel: "Ləğv", problem_ticket: "Bilet", problem_transfer: "Transfer", details: "Ətraflı məlumat",
    details_placeholder: "Problemi qısaca təsvir edin", submit_request: "Demo müraciət yarat",
    menu: "MENYU", quick_menu: "SÜRƏTLİ KEÇİDLƏR", menu_title: "Səyahət bölmələri",
    news_kicker: "XƏBƏRLƏR VƏ FAYDALI MƏLUMAT", news_title: "Səyahət gündəliyi", all_news: "Bütün yeniliklər",
    news_demo_tag: "DEMO ELANI", news_info_tag: "SƏRNİŞİN MƏLUMATI", news_guide_tag: "SƏYAHƏT BƏLƏDÇİSİ",
    news_flight_title: "İstiqamətinizi seçin", news_flight_text: "Uçuş axtarışında mövcud demo istiqamətlərinə baxın.",
    news_airport_title: "Aeroportu əvvəlcədən tanıyın", news_airport_text: "Xəritəyə, terminal və xidmət məlumatlarına bir pəncərədən keçin.",
    news_rights_title: "Prosedurlar bir yerdə", news_rights_text: "Qeydiyyat, baqaj və gecikmə zamanı görüləcək addımları öyrənin.",
    news_support_title: "Sərnişin dəstəyi", news_support_text: "Nümayiş müraciətinin necə yaradıldığını sınayın.",
    news_open: "Ətraflı →", news_scroll: "Kartları sürüşdürün", news_panel_text: "Bu prototipdə göstərilən yeniliklər və marşrut elanları nümunə məzmundur; real uçuş bildirişi və ya hava limanı elanı deyil.",
    directory_kicker: "AVİASİYA VƏ AEROPORT XİDMƏTLƏRİ", directory_title: "Bələdçilər və xidmət təminatçıları",
    directory_demo: "Nümunə profillər · Rəsmi tərəfdaşlıq bildirişi deyil",
    directory_azal: "Uçuş, qeydiyyat və baqaj məlumatı üçün daşıyıcının rəsmi kanallarına keçin.",
    directory_turkish: "Daşıyıcı məlumatı və rəsmi xidmətlər üçün şirkətin öz veb-saytından istifadə edin.",
    directory_academy_title: "Aviasiya Akademiyası", directory_academy: "Təlim proqramları və qəbul barədə məlumatı rəsmi təhsil kanallarından yoxlayın.",
    directory_food_title: "Restoranlar və kafelər", directory_food: "Terminaldakı yemək seçimləri, iş saatı və yerləri üzrə ayrıca məlumat pəncərəsini açın.",
    stat_airports: "demo hava limanı", stat_languages: "dil seçimi", stat_guides: "prosedur bələdçisi",
    footer_explore: "Kəşf edin", footer_information: "Məlumat", footer_connect: "Əlaqə və əlçatanlıq",
    footer_social_note: "Sosial keçidlər bu nümayiş prototipində qoşulmayıb.", contrast: "Yüksək kontrast",
    copyright_note: "Nümayiş prototipi · Rəsmi xidmət deyil", official_azal: "AZAL rəsmi saytı ↗",
    azal_panel_text: "AZAL müstəqil hava daşıyıcısı kimi öz rəsmi kanallarında cədvəl, tarif, qeydiyyat və baqaj şərtləri barədə məlumat verir. Bu prototip AZAL sistemlərinə qoşulmur və uçuş təklifi yaratmır.",
    official_check: "Rəsmi məlumat", azal_panel_note: "Bron və uçuş məlumatını yoxlamaq üçün birbaşa aviaşirkətin rəsmi saytına keçin.",
    turkish_panel_title: "Türk Hava Yolları", turkish_panel_text: "Bu prototipdə Turkish Airlines yalnız aviaşirkət müqayisəsi üçün adlandırılıb. Rəsmi tərəfdaşlıq, canlı cədvəl, qiymət və bron inteqrasiyası nəzərdə tutulmur.",
    turkish_panel_note: "Rezervasiya və baqaj şərtlərini daşıyıcının rəsmi saytında təsdiqləyin."
  },
  en: {
    nav_flights: "Flights", nav_services: "Services", nav_airport: "Airport", nav_procedures: "Travel guide", nav_training: "Training", nav_about: "About",
    topline: "Heydar Aliyev International Airport · Baku, Azerbaijan", support_button: "Support",
    hero_eyebrow: "WITH YOU AT EVERY STEP", hero_title: "From take-off to landing,<br><em>we're by your side.</em>",
    hero_text: "Compare flights, explore Heydar Aliyev Airport and find travel support in one place.",
    sound_off: "Sound off", sound_on: "Sound on", sound_control: "Toggle aircraft sound",
    sound_help: "Sound starts only when you press the button; this is a synthesized demo effect.",
    sound_unavailable: "This browser does not support the audio effect.", sound_error: "Could not start the aircraft sound.",
    search_cta: "Find a flight", about_cta: "About the platform", hero_caption: "HEYDAR ALIYEV INTERNATIONAL AIRPORT · GYD",
    demo_label: "Demo prototype · Sample data", flight_kicker: "START YOUR JOURNEY", flight_title: "Find your flight",
    flight_caption: "Compare sample offers across a range of destinations.", round_trip: "Round trip", one_way: "One way",
    from: "From", to: "To", depart_date: "Departure date", return_date: "Return date", passengers: "Passengers",
    search_flights: "Search flights", search_note: "Prices, times and airline offers are illustrative only; this is not a live schedule or booking service.",
    results_hint: "Choose your route and select “Search flights”.", airline_note: "Airline names and sample offers are shown for demonstration only; no partnership or official relationship is implied.",
    airport_kicker: "EXPLORE BAKU", airport_title: "Start at the airport", airport_more: "About the airport",
    airport_feature_kicker: "HEYDAR ALIYEV INTERNATIONAL AIRPORT", airport_feature_title: "The city's gateway",
    airport_feature_text: "Explore the terminal, transport, services and useful passenger locations.", explore_airport: "Explore the airport",
    history_kicker: "THEN AND NOW", history_title: "History and development", history_short: "A look at the airport's milestones.",
    about_kicker: "ABOUT THIS PROJECT", about_title: "Avia Connect by Sea", about_short: "A passenger-focused digital prototype.",
    training_kicker: "LEARN AND GROW", training_title: "Aviation training", training_short: "Training information and external links.",
    map_kicker: "AIRPORT LOCATION", map_title: "Find it on the map", open_map: "Open map separately", map_airport: "Heydar Aliyev International Airport",
    map_disclaimer: "Map provided by OpenStreetMap. Confirm route and transport information with official sources before travelling.",
    services_kicker: "MAKE TRAVEL EASIER", services_title: "Airport services", all_services: "All services",
    food_title: "Food and drink", food_text: "Restaurants, cafés and a tasty break while you wait.", explore: "Explore",
    shop_title: "Shopping and Duty Free", shop_text: "Information and helpful tips for airport shops and duty-free shopping.",
    help_title: "Passenger support", help_text: "Create a request about baggage, delays and other travel issues.", get_support: "Get support",
    procedure_kicker: "TRAVEL GUIDE", procedure_title: "Essential procedures in one place",
    procedure_intro: "This is general guidance. Ticket, baggage and legal conditions vary by airline, route and applicable rules.",
    check_official: "Check official information", download_rights: "Passenger rights guide", download_note: "Download the demo summary as PDF",
    proc_checkin: "Getting ready and checking in", proc_checkin_text: "Check that the name on your ticket matches your travel documents. Online check-in windows and airport counter hours vary by airline.",
    proc_checkin_1: "Check your booking and baggage conditions on the airline's official website.", proc_checkin_2: "Arrive early for international flights; confirm the recommended time with your ticket and carrier.", proc_checkin_3: "Keep your documents and boarding pass ready for security and border checks.",
    proc_baggage: "Baggage, loss and damage", proc_baggage_text: "Baggage allowance depends on the fare, destination and carrier. Keep your checked-baggage tag. If baggage is damaged or missing, contact the carrier's baggage service before leaving the airport.",
    proc_bag_1: "Keep your baggage tag and boarding pass.", proc_bag_2: "Ask ground staff how to file a baggage irregularity report (PIR).", proc_bag_3: "Record the case number and contact details; use the airline's official tracking channel.",
    proc_delay: "Delays, cancellations and gate changes", proc_delay_text: "When flight status changes, check airline notices and airport information screens. Care, rebooking and compensation rights vary by route and applicable law.",
    proc_delay_1: "Contact the airline representative and request written instructions.", proc_delay_2: "Confirm meals, accommodation, alternative flights and refund terms with the carrier.", proc_delay_3: "Keep expense receipts and notices; consult official rules for legal guidance.",
    proc_rights: "Passenger rights and assistance", proc_rights_text: "Rights depend on the operating carrier, route countries and type of disruption. This page is not legal advice and does not promise compensation.",
    proc_rights_1: "First submit a written request to the ticketing or operating airline.", proc_rights_2: "If unresolved, check the relevant country's official civil aviation authority guidance.", proc_rights_3: "Tell your carrier in advance about accessibility and special assistance needs.",
    proc_services: "Using airport services", proc_services_text: "Locations, hours and prices for restaurants, shops, lounges, transfers and assistance may change. Confirm orders and eligibility with the provider.",
    proc_services_1: "Check terminal signs and the airport's official channel for current information.", proc_services_2: "Discounts and vouchers require confirmed partners; prototype QR codes and vouchers are not real.", proc_services_3: "Tell the airline and provider in advance about special needs and transfer times.",
    support_kicker: "WE'RE HERE TO HELP", support_title: "Need help during your trip?", support_text: "Create a demo request to see the flow. It will not be sent to a real airline.",
    create_request: "Create a request", story_kicker: "OUR PURPOSE", story_title: "From information to confidence,<br />from travel to experience.",
    story_text: "Avia Connect by Sea is a demonstration prototype bringing flight comparison, airport services and travel support information into one interface. It helps test the experience and plan future integrations.",
    about_more: "More about the platform", footer_text: "A unified demo platform for your journey.", footer_disclaimer: "Not an official service of AZAL or other named companies.",
    services_modal_text: "Choose a service category to explore. Venue lists, hours, prices and discounts are not live in this prototype.",
    food_modal: "Restaurant and café information.", help_modal: "Demo request scenario.", food_modal_title: "Restaurants and cafés",
    food_detail: "Dining options at Heydar Aliyev Airport may change by terminal and current airport information. This demo does not confirm real venue names, menus, prices or opening hours.",
    before_you_go: "Before you go", food_tip: "Check current venues and terminal locations with official airport resources. Confirm allergy and dietary requirements directly with the venue.",
    airport_official: "Official airport website ↗", shop_modal: "Shops and duty-free information.", shop_modal_title: "Duty Free and shops",
    shop_detail: "Shop locations, selection, prices and hours may vary by date and terminal. Offers here are illustrative; discounts and vouchers are not active for real use.",
    shop_tip: "Check shopping rules, cabin-baggage restrictions and destination customs rules with official sources.",
    airport_modal_title: "Heydar Aliyev International Airport", airport_modal_text: "Serving Baku, this international airport connects the Caspian region with destinations around the world. Check flight schedules, terminal services, transport and contact details through official airport resources.",
    airport_fact_1: "IATA airport code", airport_fact_2: "Capital of Azerbaijan", airport_fact_3: "Check flight information",
    terminal_info: "Terminal and passenger information", terminal_text: "Check the airport's official website for current entry, check-in, security, transfer, accessibility and parking information.",
    history_text: "Baku's air transport has changed alongside the development of the city and region. Heydar Aliyev International Airport is part of the country's modern aviation infrastructure and a key gateway for Azerbaijan. Consult the airport's official history and news for verified dates, statistics and milestones.",
    history_stage_1: "Development of air links between Baku and the region", history_stage_2: "Growth of civil aviation and international routes", history_stage_3: "Modern passenger services and infrastructure renewal",
    about_modal_text: "This independent demo prototype demonstrates flight search, airport service information and a support-request flow. It is not an official product of AZAL, the airport or the named airlines, and is not connected to their systems.",
    demo_scope: "Demo and live-service boundaries", about_scope_text: "Flights, prices, ratings and request statuses are sample data. Booking, ticket verification, QR validation, notifications, accounts and agent routing are inactive. These features require partner approval and secure server integrations.",
    feature_1: "Three-language interface", feature_2: "Responsive design", feature_3: "Extensible structure",
    academy_modal_title: "Aviation training and careers", academy_text: "Aviation education, training and professional-development courses, eligibility and dates vary by provider. The Academy mark shown here is illustrative, not an official logo or course catalogue.",
    academy_note: "Verify official information", academy_note_text: "Check current training programmes only through AZAL and aviation academies' official channels.",
    request_title: "Create a demo request", request_disclaimer: "This prototype will not send your request to any airline or airport.",
    booking_ref: "Booking reference (demo)", problem_type: "Issue type", problem_baggage: "Baggage", problem_delay: "Delay",
    problem_cancel: "Cancellation", problem_ticket: "Ticket", problem_transfer: "Transfer", details: "Details",
    details_placeholder: "Briefly describe the issue", submit_request: "Create demo request",
    menu: "MENU", quick_menu: "QUICK LINKS", menu_title: "Travel sections",
    news_kicker: "NEWS AND USEFUL INFORMATION", news_title: "Travel updates", all_news: "All updates",
    news_demo_tag: "DEMO NOTICE", news_info_tag: "PASSENGER INFORMATION", news_guide_tag: "TRAVEL GUIDE",
    news_flight_title: "Choose your destination", news_flight_text: "Explore the sample destinations in flight search.",
    news_airport_title: "Get to know the airport", news_airport_text: "Open the map, terminal and service information in one place.",
    news_rights_title: "Procedures in one place", news_rights_text: "Learn what to do for check-in, baggage issues and delays.",
    news_support_title: "Passenger support", news_support_text: "Try the demonstration request flow.",
    news_open: "Learn more →", news_scroll: "Scroll the cards", news_panel_text: "Updates and route announcements in this prototype are sample content, not live flight or airport notices.",
    directory_kicker: "AVIATION AND AIRPORT SERVICES", directory_title: "Guides and service providers",
    directory_demo: "Sample profiles · No official partnership implied",
    directory_azal: "Visit the carrier's official channels for flight, check-in and baggage information.",
    directory_turkish: "Use the airline's own website for carrier information and official services.",
    directory_academy_title: "Aviation Academy", directory_academy: "Check official education channels for training programmes and admissions.",
    directory_food_title: "Restaurants and cafés", directory_food: "Open a separate panel for airport dining information and guidance.",
    stat_airports: "sample airports", stat_languages: "language options", stat_guides: "procedure guides",
    footer_explore: "Explore", footer_information: "Information", footer_connect: "Contact and accessibility",
    footer_social_note: "Social links are not connected in this demo prototype.", contrast: "High contrast",
    copyright_note: "Demo prototype · Not an official service", official_azal: "Official AZAL website ↗",
    azal_panel_text: "AZAL provides schedules, fares, check-in and baggage information through its official channels. This prototype is not connected to AZAL systems and does not produce flight offers.",
    official_check: "Official information", azal_panel_note: "Visit the airline's official website to check bookings and flight information.",
    turkish_panel_title: "Turkish Airlines", turkish_panel_text: "Turkish Airlines is named here only for airline comparison. No official partnership, live schedule, pricing or booking integration is represented.",
    turkish_panel_note: "Confirm reservations and baggage conditions on the carrier's official website."
  },
  ru: {
    nav_flights: "Рейсы", nav_services: "Услуги", nav_airport: "Аэропорт", nav_procedures: "Памятка", nav_training: "Обучение", nav_about: "О проекте",
    topline: "Международный аэропорт Гейдар Алиев · Баку, Азербайджан", support_button: "Поддержка",
    hero_eyebrow: "РЯДОМ НА КАЖДОМ ЭТАПЕ", hero_title: "От взлёта до посадки,<br><em>мы рядом.</em>",
    hero_text: "Сравнивайте рейсы, узнавайте об аэропорте Гейдар Алиев и получайте поддержку в поездке.",
    sound_off: "Звук выключен", sound_on: "Звук включён", sound_control: "Включить или выключить звук самолёта",
    sound_help: "Звук включается только кнопкой; это синтезированный демо-эффект.",
    sound_unavailable: "Этот браузер не поддерживает аудиоэффект.", sound_error: "Не удалось запустить звук самолёта.",
    search_cta: "Найти рейс", about_cta: "О платформе", hero_caption: "МЕЖДУНАРОДНЫЙ АЭРОПОРТ ГЕЙДАР АЛИЕВ · GYD",
    demo_label: "Демо-прототип · Примерные данные", flight_kicker: "НАЧНИТЕ ПУТЕШЕСТВИЕ", flight_title: "Найдите рейс",
    flight_caption: "Сравните примерные предложения по разным направлениям.", round_trip: "Туда-обратно", one_way: "В одну сторону",
    from: "Откуда", to: "Куда", depart_date: "Дата вылета", return_date: "Дата возвращения", passengers: "Пассажиры",
    search_flights: "Найти рейсы", search_note: "Цены, время и предложения авиакомпаний приведены только для демонстрации; это не актуальное расписание и не бронирование.",
    results_hint: "Выберите маршрут и нажмите «Найти рейсы».", airline_note: "Названия авиакомпаний и предложения приведены для демонстрации; партнёрство или официальная связь не подразумеваются.",
    airport_kicker: "ОТКРОЙТЕ БАКУ", airport_title: "Начните с аэропорта", airport_more: "Об аэропорте",
    airport_feature_kicker: "МЕЖДУНАРОДНЫЙ АЭРОПОРТ ГЕЙДАР АЛИЕВ", airport_feature_title: "Воздушные ворота города",
    airport_feature_text: "Изучите терминал, транспорт, услуги и важные места для пассажиров.", explore_airport: "Об аэропорте",
    history_kicker: "ИСТОРИЯ И РАЗВИТИЕ", history_title: "История и развитие", history_short: "Основные этапы аэропорта.",
    about_kicker: "О ПРОЕКТЕ", about_title: "Avia Connect by Sea", about_short: "Цифровой прототип для пассажиров.",
    training_kicker: "УЧИТЕСЬ И РАЗВИВАЙТЕСЬ", training_title: "Авиационное обучение", training_short: "Информация об обучении и ссылки.",
    map_kicker: "РАСПОЛОЖЕНИЕ АЭРОПОРТА", map_title: "Найдите на карте", open_map: "Открыть карту отдельно", map_airport: "Международный аэропорт Гейдар Алиев",
    map_disclaimer: "Карта предоставлена OpenStreetMap. До поездки уточните маршруты и транспорт у официальных источников.",
    services_kicker: "УДОБСТВО В ПУТЕШЕСТВИИ", services_title: "Услуги аэропорта", all_services: "Все услуги",
    food_title: "Еда и напитки", food_text: "Рестораны, кафе и вкусный перерыв во время ожидания.", explore: "Подробнее",
    shop_title: "Магазины и Duty Free", shop_text: "Информация и советы по магазинам и беспошлинной торговле.",
    help_title: "Помощь пассажирам", help_text: "Создайте обращение по багажу, задержке и другим вопросам.", get_support: "Получить помощь",
    procedure_kicker: "ПАМЯТКА ПУТЕШЕСТВЕННИКА", procedure_title: "Важные процедуры в одном месте",
    procedure_intro: "Это общая информация. Условия билета, багажа и права зависят от авиакомпании, маршрута и действующих правил.",
    check_official: "Проверить официальную информацию", download_rights: "Памятка о правах пассажиров", download_note: "Скачать демо-памятку в PDF",
    proc_checkin: "Подготовка к рейсу и регистрация", proc_checkin_text: "Проверьте соответствие имени в билете проездным документам. Сроки онлайн-регистрации и часы стоек зависят от авиакомпании.",
    proc_checkin_1: "Проверьте бронирование и правила багажа на официальном сайте перевозчика.", proc_checkin_2: "Прибывайте заранее на международные рейсы; уточните время у перевозчика.", proc_checkin_3: "Подготовьте документы и посадочный талон к досмотру и паспортному контролю.",
    proc_baggage: "Багаж, утеря и повреждения", proc_baggage_text: "Норма багажа зависит от тарифа, направления и перевозчика. Сохраните багажную бирку. Если багаж повреждён или не прибыл, обратитесь в службу перевозчика до выхода из аэропорта.",
    proc_bag_1: "Сохраните багажную бирку и посадочный талон.", proc_bag_2: "Уточните у наземной службы оформление акта о нарушении перевозки багажа (PIR).", proc_bag_3: "Запишите номер обращения и контакты; используйте официальный канал отслеживания авиакомпании.",
    proc_delay: "Задержка, отмена и смена выхода", proc_delay_text: "При изменении статуса рейса проверяйте уведомления авиакомпании и табло аэропорта. Помощь, перебронирование и компенсация зависят от маршрута и применимого законодательства.",
    proc_delay_1: "Свяжитесь с представителем авиакомпании и запросите письменные инструкции.", proc_delay_2: "Уточните у перевозчика питание, размещение, альтернативный рейс и возврат.", proc_delay_3: "Сохраняйте чеки и уведомления; за правовой информацией обращайтесь к официальным правилам.",
    proc_rights: "Права пассажиров и помощь", proc_rights_text: "Права зависят от фактического перевозчика, стран маршрута и причины нарушения. Эта страница не является юридической консультацией и не обещает компенсацию.",
    proc_rights_1: "Сначала направьте письменное обращение продавцу билета или авиакомпании-перевозчику.", proc_rights_2: "Если вопрос не решён, проверьте официальные правила авиационного органа соответствующей страны.", proc_rights_3: "Заранее сообщите перевозчику о доступности и потребности в специальной помощи.",
    proc_services: "Услуги аэропорта", proc_services_text: "Расположение, часы и цены ресторанов, магазинов, залов ожидания, трансфера и помощи могут меняться. Уточните условия у поставщика услуги.",
    proc_services_1: "Проверяйте актуальную информацию на табло и официальных ресурсах аэропорта.", proc_services_2: "Скидки и ваучеры действуют только после подтверждения партнёров; демо-QR и ваучеры не настоящие.", proc_services_3: "Заранее сообщите авиакомпании и поставщику об особых потребностях и времени трансфера.",
    support_kicker: "МЫ ГОТОВЫ ПОМОЧЬ", support_title: "Возникла проблема в поездке?", support_text: "Создайте демо-обращение и посмотрите, как работает сценарий. Оно не отправится авиакомпании.",
    create_request: "Создать обращение", story_kicker: "ИДЕЯ ПРОЕКТА", story_title: "От информации к уверенности,<br />от поездки к впечатлениям.",
    story_text: "Avia Connect by Sea — демонстрационный прототип, объединяющий сравнение рейсов, услуги аэропорта и информацию о поддержке. Он помогает проверить интерфейс и спланировать будущие интеграции.",
    about_more: "Подробнее о платформе", footer_text: "Единая демо-платформа для путешествия.", footer_disclaimer: "Не является официальным сервисом AZAL или других упомянутых компаний.",
    services_modal_text: "Выберите категорию услуг. Список объектов, график, цены и скидки в прототипе не обновляются в реальном времени.",
    food_modal: "Информация о ресторанах и кафе.", help_modal: "Демо-сценарий обращения.", food_modal_title: "Рестораны и кафе",
    food_detail: "Варианты еды и напитков в аэропорту Гейдар Алиев могут меняться в зависимости от терминала и актуальной информации. В демо не подтверждаются реальные названия, меню, цены и часы работы.",
    before_you_go: "Перед поездкой", food_tip: "Проверьте актуальные заведения и их расположение на официальных ресурсах аэропорта. Уточните аллергии и особые требования к питанию непосредственно у заведения.",
    airport_official: "Официальный сайт аэропорта ↗", shop_modal: "Магазины и беспошлинная торговля.", shop_modal_title: "Duty Free и магазины",
    shop_detail: "Магазины, ассортимент, цены и часы работы зависят от даты и терминала. Предложения здесь демонстрационные; скидки и ваучеры не активны.",
    shop_tip: "Проверяйте правила покупок, ограничения ручной клади и таможенные нормы страны назначения в официальных источниках.",
    airport_modal_title: "Международный аэропорт Гейдар Алиев", airport_modal_text: "Международный аэропорт обслуживает Баку и связывает Каспийский регион с различными направлениями. Расписание, услуги терминала, транспорт и контакты проверяйте на официальных ресурсах аэропорта.",
    airport_fact_1: "Код аэропорта IATA", airport_fact_2: "Столица Азербайджана", airport_fact_3: "Проверьте информацию о рейсе",
    terminal_info: "Терминал и информация для пассажиров", terminal_text: "Актуальную информацию о входе, регистрации, досмотре, пересадках, доступности и парковке смотрите на официальном сайте аэропорта.",
    history_text: "Воздушное сообщение Баку менялось вместе с развитием города и региона. Международный аэропорт Гейдар Алиев — часть современной авиационной инфраструктуры страны и важные воздушные ворота Азербайджана. Подтверждённые даты и этапы развития смотрите в официальной истории и новостях аэропорта.",
    history_stage_1: "Формирование воздушного сообщения Баку с регионом", history_stage_2: "Развитие гражданской авиации и международных направлений", history_stage_3: "Современные услуги и обновление инфраструктуры",
    about_modal_text: "Этот независимый демонстрационный прототип показывает поиск рейсов, информацию об услугах аэропорта и сценарий обращения. Он не является официальным продуктом AZAL, аэропорта или названных авиакомпаний и не подключён к их системам.",
    demo_scope: "Граница между демо и реальными услугами", about_scope_text: "Рейсы, цены, рейтинги и статусы обращений — примеры. Бронирование, проверка билетов, QR-подтверждение, уведомления, учётные записи и маршрутизация агентам не работают. Для этих функций нужны согласие партнёров и защищённая серверная интеграция.",
    feature_1: "Интерфейс на трёх языках", feature_2: "Адаптивный дизайн", feature_3: "Расширяемая структура",
    academy_modal_title: "Авиационное обучение и карьера", academy_text: "Курсы, требования к поступлению и даты в сфере авиационного образования зависят от поставщика. Знак Academy здесь демонстрационный, это не официальный логотип или каталог курсов.",
    academy_note: "Проверяйте официальную информацию", academy_note_text: "Уточняйте актуальные программы обучения только через официальные каналы AZAL и авиационных академий.",
    request_title: "Создать демо-обращение", request_disclaimer: "Прототип не отправит обращение авиакомпании или аэропорту.",
    booking_ref: "Номер бронирования (демо)", problem_type: "Тип проблемы", problem_baggage: "Багаж", problem_delay: "Задержка",
    problem_cancel: "Отмена", problem_ticket: "Билет", problem_transfer: "Трансфер", details: "Подробности",
    details_placeholder: "Кратко опишите проблему", submit_request: "Создать демо-обращение",
    menu: "МЕНЮ", quick_menu: "БЫСТРЫЕ ССЫЛКИ", menu_title: "Разделы путешествия",
    news_kicker: "НОВОСТИ И ПОЛЕЗНАЯ ИНФОРМАЦИЯ", news_title: "Новости путешествия", all_news: "Все обновления",
    news_demo_tag: "ДЕМО-ОБЪЯВЛЕНИЕ", news_info_tag: "ИНФОРМАЦИЯ ПАССАЖИРУ", news_guide_tag: "ПАМЯТКА",
    news_flight_title: "Выберите направление", news_flight_text: "Посмотрите демо-направления в поиске рейсов.",
    news_airport_title: "Узнайте об аэропорте заранее", news_airport_text: "Откройте карту, информацию о терминале и услугах.",
    news_rights_title: "Процедуры в одном месте", news_rights_text: "Узнайте, что делать при регистрации, проблемах с багажом и задержках.",
    news_support_title: "Помощь пассажирам", news_support_text: "Попробуйте демо-сценарий обращения.",
    news_open: "Подробнее →", news_scroll: "Листайте карточки", news_panel_text: "Обновления и объявления о маршрутах в прототипе являются примерами, а не актуальными сообщениями.",
    directory_kicker: "АВИАЦИЯ И УСЛУГИ АЭРОПОРТА", directory_title: "Справочники и поставщики услуг",
    directory_demo: "Демонстрационные профили · Партнёрство не заявляется",
    directory_azal: "На официальных каналах перевозчика смотрите рейсы, регистрацию и правила багажа.",
    directory_turkish: "Используйте сайт авиакомпании для официальной информации и услуг.",
    directory_academy_title: "Авиационная академия", directory_academy: "Уточняйте программы обучения и поступление в официальных источниках.",
    directory_food_title: "Рестораны и кафе", directory_food: "Откройте отдельное окно с информацией о питании в аэропорту.",
    stat_airports: "демо-аэропортов", stat_languages: "языка интерфейса", stat_guides: "памяток о процедурах",
    footer_explore: "Разделы", footer_information: "Информация", footer_connect: "Связь и доступность",
    footer_social_note: "Социальные ссылки не подключены в этом демо-прототипе.", contrast: "Высокая контрастность",
    copyright_note: "Демо-прототип · Неофициальный сервис", official_azal: "Официальный сайт AZAL ↗",
    azal_panel_text: "AZAL публикует расписание, тарифы, правила регистрации и багажа в официальных каналах. Прототип не подключён к системам AZAL и не формирует предложения на рейсы.",
    official_check: "Официальная информация", azal_panel_note: "Для проверки бронирования и рейсов перейдите на официальный сайт авиакомпании.",
    turkish_panel_title: "Turkish Airlines", turkish_panel_text: "Turkish Airlines упоминается только для сравнения перевозчиков. Официальное партнёрство, актуальное расписание, цены или бронирование не представлены.",
    turkish_panel_note: "Проверяйте бронирование и правила багажа на официальном сайте перевозчика."
  }
};

const langSelect = document.querySelector(".language");
const langButton = document.querySelector(".language-current");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#siteMenu");
const supportModal = document.querySelector("#supportModal");
const contentModal = document.querySelector("#contentModal");
const toast = document.querySelector(".toast");
const flightForm = document.querySelector("#flightSearch");
const departInput = flightForm.elements.depart;
const returnInput = flightForm.elements.return;
const tripRadios = flightForm.querySelectorAll('[name="trip"]');

const hero = document.querySelector(".hero");
const heroStage = document.querySelector(".hero-3d-stage");
const heroAircraft = document.querySelector("#heroAircraft");
const soundToggle = document.querySelector("#soundToggle");
let aircraftAudioContext = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (!reducedMotion && finePointer) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroStage.style.setProperty("--hero-rx", `${(-y * 2.5).toFixed(2)}deg`);
    heroStage.style.setProperty("--hero-ry", `${(x * 3.5).toFixed(2)}deg`);
    heroAircraft.style.setProperty("--aircraft-rx", `${(y * -5).toFixed(2)}deg`);
    heroAircraft.style.setProperty("--aircraft-ry", `${(-12 + x * 8).toFixed(2)}deg`);
  });
  hero.addEventListener("pointerleave", () => {
    heroStage.style.setProperty("--hero-rx", "0deg");
    heroStage.style.setProperty("--hero-ry", "0deg");
    heroAircraft.style.setProperty("--aircraft-rx", "5deg");
    heroAircraft.style.setProperty("--aircraft-ry", "-12deg");
  });
}

function updateAircraftSoundButton(isPlaying) {
  const language = currentLanguage();
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundToggle.setAttribute("aria-label", translations[language].sound_control);
  soundToggle.querySelector(".sound-icon").textContent = isPlaying ? "♫" : "♪";
  soundToggle.querySelector(".sound-label").textContent = translations[language][isPlaying ? "sound_on" : "sound_off"];
}

async function startAircraftSound() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    showToast(translations[currentLanguage()].sound_unavailable);
    return;
  }

  let context;
  try {
    context = new AudioContextConstructor();
    await context.resume();
    if (document.hidden) {
      await context.close();
      return;
    }

    const output = context.createGain();
    output.gain.value = 0.16;
    output.connect(context.destination);

    const lowPass = context.createBiquadFilter();
    lowPass.type = "lowpass";
    lowPass.frequency.value = 230;
    lowPass.Q.value = 0.7;
    lowPass.connect(output);

    const engine = context.createOscillator();
    engine.type = "sawtooth";
    engine.frequency.value = 48;
    const engineVolume = context.createGain();
    engineVolume.gain.value = 0.05;
    engine.connect(engineVolume).connect(lowPass);

    const rumble = context.createOscillator();
    rumble.type = "sine";
    rumble.frequency.value = 63;
    const rumbleVolume = context.createGain();
    rumbleVolume.gain.value = 0.07;
    rumble.connect(rumbleVolume).connect(lowPass);

    const noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let index = 0; index < noiseData.length; index += 1) {
      noiseData[index] = Math.random() * 2 - 1;
    }
    const airflow = context.createBufferSource();
    airflow.buffer = noiseBuffer;
    airflow.loop = true;
    const airflowFilter = context.createBiquadFilter();
    airflowFilter.type = "lowpass";
    airflowFilter.frequency.value = 320;
    const airflowVolume = context.createGain();
    airflowVolume.gain.value = 0.025;
    airflow.connect(airflowFilter).connect(airflowVolume).connect(output);

    engine.start();
    rumble.start();
    airflow.start();
    aircraftAudioContext = context;
    updateAircraftSoundButton(true);
  } catch (error) {
    if (context && context.state !== "closed") {
      context.close().catch((closeError) => console.error("Could not close aircraft audio context", closeError));
    }
    console.error("Could not start aircraft sound", error);
    showToast(translations[currentLanguage()].sound_error);
  }
}

function stopAircraftSound() {
  if (!aircraftAudioContext) return;
  const context = aircraftAudioContext;
  aircraftAudioContext = null;
  updateAircraftSoundButton(false);
  context.close().catch((error) => {
    console.error("Could not stop aircraft sound", error);
    showToast(translations[currentLanguage()].sound_error);
  });
}

soundToggle.addEventListener("click", async () => {
  soundToggle.disabled = true;
  try {
    if (aircraftAudioContext) stopAircraftSound();
    else await startAircraftSound();
  } finally {
    soundToggle.disabled = false;
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopAircraftSound();
});

if (!reducedMotion) {
  const motionSections = [...document.querySelectorAll(".motion-section")];
  const motionCards = document.querySelectorAll(".directory-card, .news-card, .service-card, .info-tile, .result-card");
  const sky = document.querySelector(".scroll-sky");
  let scrollFrame = 0;

  document.body.classList.add("scroll-motion-ready");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });
    motionSections.forEach((section) => sectionObserver.observe(section));
  } else {
    motionSections.forEach((section) => section.classList.add("is-visible"));
  }

  const updateScrollMotion = () => {
    scrollFrame = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    sky.style.setProperty("--plane-x", `${82 - progress * 96}vw`);
    sky.style.setProperty("--plane-y", `${14 + progress * 70}vh`);
    const heroProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(hero.offsetHeight, 1)));
    heroAircraft.style.setProperty("--aircraft-scroll-y", `${heroProgress * -34}px`);
    heroAircraft.style.setProperty("--aircraft-scroll-x", `${heroProgress * -12}px`);
    sky.style.setProperty("--cloud-one-y", `${window.scrollY * -0.035}px`);
    sky.style.setProperty("--cloud-two-y", `${window.scrollY * -0.065}px`);
    sky.style.setProperty("--cloud-three-y", `${window.scrollY * -0.025}px`);

    motionSections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      const distance = bounds.top + bounds.height / 2 - window.innerHeight / 2;
      const offset = Math.max(-28, Math.min(28, distance * -0.025));
      section.style.setProperty("--section-parallax-y", `${offset.toFixed(1)}px`);
    });
  };
  const queueScrollMotion = () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
  };
  window.addEventListener("scroll", queueScrollMotion, { passive: true });
  window.addEventListener("resize", queueScrollMotion, { passive: true });
  updateScrollMotion();

  if (finePointer) {
    motionCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty("--card-rx", `${(-y * 4).toFixed(2)}deg`);
        card.style.setProperty("--card-ry", `${(x * 5).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--card-rx");
        card.style.removeProperty("--card-ry");
      });
    });
  }
}

menuToggle.addEventListener("click", () => {
  const isOpen = siteMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  siteMenu.setAttribute("aria-hidden", String(!isOpen));
});
function closeSiteMenu() {
  siteMenu.classList.remove("open");
  siteMenu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
}
nav.querySelectorAll("a, button").forEach((item) => {
  item.addEventListener("click", () => {
    closeSiteMenu();
  });
});
siteMenu.addEventListener("click", (event) => {
  if (event.target.closest("button")) closeSiteMenu();
});

function currentLanguage() {
  return translations[document.documentElement.lang] ? document.documentElement.lang : "az";
}

function translateElement(element, code) {
  const translation = translations[code]?.[element.dataset.i18n];
  if (!translation) return;
  if (element.dataset.i18n === "hero_title" || element.dataset.i18n === "story_title") {
    element.innerHTML = translation;
  } else if (element.children.length) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    const labelNode = textNodes.find((node) => node.textContent.trim() && !/^[↗→↓+⌕⇄]+$/.test(node.textContent.trim()));
    if (labelNode) labelNode.textContent = translation;
    else element.textContent = translation;
  } else {
    element.textContent = translation;
  }
}

function applyLanguage(code) {
  if (!translations[code]) return;
  document.documentElement.lang = code;
  langButton.querySelector(".flag").textContent = code.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach((element) => translateElement(element, code));
  updateAircraftSoundButton(Boolean(aircraftAudioContext));
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = translations[code][element.dataset.i18nPlaceholder];
    if (value) element.placeholder = value;
  });
  document.querySelectorAll(".from-option, .to-option").forEach((option) => {
    const airport = airportList.find((item) => item.code === option.value);
    if (airport) option.textContent = `${airport[code]} (${airport.code})`;
  });
  localStorage.setItem("avia-connect-language", code);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    langSelect.classList.remove("open");
    langButton.setAttribute("aria-expanded", "false");
    if (contentModal.classList.contains("open")) {
      const currentPanel = contentModal.dataset.panel;
      if (currentPanel) openPanel(currentPanel);
    }
  });
});

langButton.addEventListener("click", () => {
  const open = langSelect.classList.toggle("open");
  langButton.setAttribute("aria-expanded", String(open));
});

function airportLabel(airport, code = currentLanguage()) {
  return `${airport[code]} (${airport.code})`;
}

function fillAirportSelect(select, selectedCode, languageCode) {
  select.replaceChildren(...airportList.map((airport) => {
    const option = document.createElement("option");
    option.value = airport.code;
    option.textContent = airportLabel(airport, languageCode);
    option.className = select.name === "from" ? "from-option" : "to-option";
    option.selected = airport.code === selectedCode;
    return option;
  }));
}

fillAirportSelect(flightForm.elements.from, "GYD", "az");
fillAirportSelect(flightForm.elements.to, "IST", "az");

const savedLanguage = localStorage.getItem("avia-connect-language");
if (savedLanguage && translations[savedLanguage]) applyLanguage(savedLanguage);

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const now = new Date();
const defaultReturn = new Date(now);
defaultReturn.setDate(now.getDate() + 1);
departInput.min = localDateString(now);
returnInput.min = localDateString(now);
departInput.value = localDateString(now);
returnInput.value = localDateString(defaultReturn);

departInput.addEventListener("change", () => {
  returnInput.min = departInput.value || localDateString(now);
  if (returnInput.value && returnInput.value < returnInput.min) {
    returnInput.value = returnInput.min;
  }
});

function updateTripFields() {
  const isOneWay = flightForm.elements.trip.value === "one";
  returnInput.required = !isOneWay;
  returnInput.disabled = isOneWay;
  returnInput.closest(".field").classList.toggle("field-disabled", isOneWay);
}
tripRadios.forEach((radio) => radio.addEventListener("change", updateTripFields));

document.querySelector(".swap-button").addEventListener("click", () => {
  const from = flightForm.elements.from;
  const to = flightForm.elements.to;
  [from.value, to.value] = [to.value, from.value];
});

function airlineCard(airline, from, to, index, departDate, isOneWay) {
  const fromAirport = airportList.find((airport) => airport.code === from);
  const toAirport = airportList.find((airport) => airport.code === to);
  const times = [["08:30", "11:15"], ["12:10", "15:00"], ["18:45", "21:50"]];
  const fare = [189, 215, 172][index];
  const lang = currentLanguage();
  const duration = index === 0 ? (lang === "ru" ? "2 ч 45 мин" : lang === "en" ? "2h 45m" : "2s 45d")
    : index === 1 ? (lang === "ru" ? "2 ч 50 мин" : lang === "en" ? "2h 50m" : "2s 50d")
      : (lang === "ru" ? "3 ч 05 мин" : lang === "en" ? "3h 05m" : "3s 05d");
  const initials = ["AZ", "TK", "PC"][index];
  const brand = ["AZAL", "Türk Hava Yolları · Turkish Airlines", "Pegasus"][index];
  const currency = lang === "ru" ? "примерно" : lang === "en" ? "demo" : "demo";
  const price = new Intl.NumberFormat(lang === "ru" ? "ru-RU" : lang === "en" ? "en-US" : "az-AZ").format(fare);
  return `<article class="result-card">
    <div class="result-brand"><span class="airline-chip"><i class="airline-symbol ${index === 1 ? "thy" : index === 2 ? "pc" : ""}">${initials}</i>${brand}</span><small>${currency}</small></div>
    <div class="route-row"><span class="route-point"><strong>${times[index][0]}</strong><small>${fromAirport.code}</small></span><span class="route-connector">${duration}<i></i>${lang === "en" ? "Illustrative" : lang === "ru" ? "Пример" : "Nümunə"}</span><span class="route-point" style="text-align:right"><strong>${times[index][1]}</strong><small>${toAirport.code}</small></span></div>
    <div class="result-price"><span>${airportLabel(fromAirport, lang)} → ${airportLabel(toAirport, lang)}${isOneWay ? "" : ` · ${departDate}`}</span><b>~${price} AZN</b></div>
  </article>`;
}

flightForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!flightForm.reportValidity()) return;
  const isOneWay = flightForm.elements.trip.value === "one";
  if (!isOneWay && returnInput.value < departInput.value) {
    returnInput.setCustomValidity(currentLanguage() === "en" ? "Return date must be on or after departure." : currentLanguage() === "ru" ? "Дата возвращения должна быть не раньше даты вылета." : "Qayıdış tarixi gediş tarixindən əvvəl ola bilməz.");
    returnInput.reportValidity();
    returnInput.setCustomValidity("");
    return;
  }
  const from = flightForm.elements.from.value;
  const to = flightForm.elements.to.value;
  if (from === to) {
    showToast(currentLanguage() === "en" ? "Choose two different airports." : currentLanguage() === "ru" ? "Выберите два разных аэропорта." : "Fərqli hava limanları seçin.");
    return;
  }
  const fromAirport = airportList.find((airport) => airport.code === from);
  const toAirport = airportList.find((airport) => airport.code === to);
  const lang = currentLanguage();
  const title = lang === "en" ? `Sample options: ${fromAirport[lang]} → ${toAirport[lang]}`
    : lang === "ru" ? `Примеры вариантов: ${fromAirport[lang]} → ${toAirport[lang]}`
      : `Nümunə təkliflər: ${fromAirport[lang]} → ${toAirport[lang]}`;
  document.querySelector("#flightResults").innerHTML = `<div class="results-heading"><span>${title}</span><small>${lang === "en" ? "Illustrative · not bookable" : lang === "ru" ? "Демо · бронирование недоступно" : "Demo · bronlama aktiv deyil"}</small></div><div class="result-list">${[0, 1, 2].map((index) => airlineCard("", from, to, index, departInput.value, isOneWay)).join("")}</div>`;
  document.querySelector("#flightResults").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 3300);
}

function closeModal(element) {
  element.classList.remove("open");
  element.setAttribute("aria-hidden", "true");
  if (element === contentModal) delete element.dataset.panel;
}

function wirePanelButtons(root) {
  root.querySelectorAll("[data-panel]").forEach((button) => {
    button.addEventListener("click", () => openPanel(button.dataset.panel));
  });
  root.querySelectorAll("[data-open-support]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(contentModal);
      openSupportModal();
    });
  });
  root.querySelectorAll(".modal-close").forEach((button) => {
    button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop")));
  });
}

function openPanel(name) {
  const template = document.querySelector(`#panel-${CSS.escape(name)}`);
  if (!template) return;
  const content = document.querySelector("#modalContent");
  content.replaceChildren(template.content.cloneNode(true));
  if (name === "procedures") {
    const listPlaceholder = content.querySelector("#modalProcedureList");
    const procedureList = document.querySelector(".procedure-list").cloneNode(true);
    procedureList.classList.add("modal-procedure-list");
    procedureList.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
    listPlaceholder.replaceWith(procedureList);
    content.querySelector("[data-modal-rights-download]").addEventListener("click", downloadRights);
  }
  contentModal.dataset.panel = name;
  content.querySelectorAll("[data-i18n]").forEach((element) => translateElement(element, currentLanguage()));
  contentModal.classList.add("open");
  contentModal.setAttribute("aria-hidden", "false");
  closeSiteMenu();
  wirePanelButtons(content);
  contentModal.querySelector(".modal-close").focus();
}

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", () => openPanel(button.dataset.panel));
});

function openSupportModal() {
  supportModal.classList.add("open");
  supportModal.setAttribute("aria-hidden", "false");
  supportModal.querySelector("input").focus();
}

document.querySelectorAll("[data-open-support]").forEach((button) => button.addEventListener("click", openSupportModal));
document.querySelectorAll(".modal-close").forEach((button) => button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop"))));
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") document.querySelectorAll(".modal-backdrop.open").forEach(closeModal);
  if (event.key === "Escape") closeSiteMenu();
});

document.querySelector("#supportForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  closeModal(supportModal);
  event.currentTarget.reset();
  const lang = currentLanguage();
  showToast(lang === "en" ? "Demo request created. Nothing was sent to an airline."
    : lang === "ru" ? "Демо-обращение создано. Данные не отправлялись авиакомпании."
      : "Demo müraciət yaradıldı. Heç bir aviaşirkətə göndərilmədi.");
});

document.querySelectorAll("[data-news-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const track = document.querySelector(".news-track");
    const card = track.querySelector(".news-card");
    const distance = card.getBoundingClientRect().width + 13;
    track.scrollBy({ left: Number(button.dataset.newsScroll) * distance, behavior: "smooth" });
  });
});

document.querySelectorAll("[data-demo-social]").forEach((button) => {
  button.addEventListener("click", () => {
    const lang = currentLanguage();
    showToast(lang === "en" ? "Social media links will be added in a later version."
      : lang === "ru" ? "Ссылки на соцсети появятся в следующей версии."
        : "Sosial şəbəkə keçidləri sonrakı mərhələdə əlavə olunacaq.");
  });
});

const contrastToggle = document.querySelector("#contrastToggle");
contrastToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("high-contrast");
  contrastToggle.setAttribute("aria-pressed", String(enabled));
});

document.querySelector("#copyrightYear").textContent = String(new Date().getFullYear());

const transliteration = {
  ə: "e", Ə: "E", ı: "i", İ: "I", ö: "o", Ö: "O", ü: "u", Ü: "U",
  ş: "sh", Ş: "Sh", ç: "ch", Ç: "Ch", ğ: "gh", Ğ: "Gh",
  ё: "yo", Ё: "Yo", ж: "zh", Ж: "Zh", й: "y", Й: "Y", ц: "ts", Ц: "Ts",
  ч: "ch", Ч: "Ch", щ: "shch", Щ: "Shch", ю: "yu", Ю: "Yu", я: "ya", Я: "Ya",
  х: "kh", Х: "Kh", э: "e", Э: "E", ы: "y", Ы: "Y", ъ: "", Ь: "", ь: ""
};

function pdfAscii(value) {
  return value.replace(/[^\x00-\x7F]/g, (character) => transliteration[character] ?? "");
}

function escapePdfText(value) {
  return pdfAscii(value).replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

function makePdf(lines) {
  const wrappedLines = lines.flatMap((line) => {
    const words = pdfAscii(line).split(/\s+/).filter(Boolean);
    if (!words.length) return [""];
    const output = [];
    let current = "";
    words.forEach((word) => {
      if (current && `${current} ${word}`.length > 88) {
        output.push(current);
        current = word;
      } else {
        current = current ? `${current} ${word}` : word;
      }
    });
    if (current) output.push(current);
    return output;
  });
  const pageLines = [];
  for (let index = 0; index < wrappedLines.length; index += 48) pageLines.push(wrappedLines.slice(index, index + 48));
  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  const kids = [];
  pageLines.forEach((page, index) => {
    const pageObject = 4 + index * 2;
    const streamObject = pageObject + 1;
    kids.push(`${pageObject} 0 R`);
    const textOps = page.map((line, lineIndex) => {
      const safe = escapePdfText(line);
      return `(${safe}) Tj${lineIndex === page.length - 1 ? "" : " T*"}`;
    }).join("\n");
    const stream = `BT\n/F1 10 Tf\n50 790 Td\n14 TL\n${textOps}\nET`;
    objects[pageObject] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${streamObject} 0 R >>`;
    objects[streamObject] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });
  objects[2] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${kids.length} >>`;
  let document = "%PDF-1.4\n";
  const offsets = [0];
  for (let index = 1; index < objects.length; index += 1) {
    offsets[index] = document.length;
    document += `${index} 0 obj\n${objects[index]}\nendobj\n`;
  }
  const xrefOffset = document.length;
  document += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let index = 1; index < objects.length; index += 1) document += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  document += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([document], { type: "application/pdf" });
}

function downloadRights(event) {
  event.preventDefault();
  const lang = currentLanguage();
  const pdfLines = lang === "en" ? [
    "AVIA CONNECT BY SEA | PASSENGER RIGHTS - DEMO GUIDE", "",
    "This general information is not legal advice and is not an official AZAL publication.",
    "Applicable rights depend on the operating airline, route, country and circumstances.",
    "", "BEFORE TRAVEL",
    "- Check ticket details, travel documents, check-in time and baggage allowance with your airline.",
    "- Keep booking confirmation, boarding pass, baggage tag and written notices.",
    "", "DELAY OR CANCELLATION",
    "- Check airport screens and airline messages; contact the operating airline for instructions.",
    "- Ask the airline to confirm assistance, meals, accommodation, rebooking or refund options.",
    "- Keep receipts and copies of communications. Eligibility depends on applicable rules.",
    "", "BAGGAGE PROBLEM",
    "- Report missing or damaged baggage to the airline/ground handler before leaving the airport.",
    "- Request a baggage irregularity report (PIR), and keep its reference number and baggage tag.",
    "- Follow the airline's official claim and tracking process.",
    "", "HOW TO RAISE A COMPLAINT",
    "- First submit a written complaint to the ticketing or operating carrier.",
    "- If unresolved, consult the official civil aviation authority for the relevant jurisdiction.",
    "- This demo website does not submit claims or connect to airline systems.",
    "", "Official resources: azal.az | airport.az | relevant national aviation authority",
    "Generated by an independent demo prototype. Verify current rules with official sources."
  ] : lang === "ru" ? [
    "AVIA CONNECT BY SEA | ПРАВА ПАССАЖИРОВ - ДЕМО-ПАМЯТКА", "",
    "Общая информация, не юридическая консультация и не официальная публикация AZAL.",
    "Права зависят от фактического перевозчика, маршрута, страны и обстоятельств.",
    "", "ПЕРЕД ПОЕЗДКОЙ",
    "- Уточните у авиакомпании билет, документы, время регистрации и норму багажа.",
    "- Сохраните подтверждение брони, посадочный талон, багажную бирку и уведомления.",
    "", "ЗАДЕРЖКА ИЛИ ОТМЕНА",
    "- Проверяйте табло и сообщения авиакомпании; запросите инструкции у перевозчика.",
    "- Уточните помощь, питание, размещение, перебронирование или возврат.",
    "- Сохраняйте чеки и переписку. Возможности зависят от применимых правил.",
    "", "ПРОБЛЕМА С БАГАЖОМ",
    "- Заявите об утере или повреждении перевозчику/наземной службе до выхода из аэропорта.",
    "- Запросите акт PIR и сохраните его номер и багажную бирку.",
    "- Используйте официальный порядок претензии и отслеживания авиакомпании.",
    "", "КАК ПОДАТЬ ЖАЛОБУ",
    "- Сначала направьте письменную жалобу продавцу билета или перевозчику.",
    "- Если вопрос не решён, проверьте правила авиационного органа нужной страны.",
    "- Этот демо-сайт не отправляет претензии и не связан с системами авиакомпаний.",
    "", "Официальные ресурсы: azal.az | airport.az | авиационный орган соответствующей страны",
    "Создано независимым демо-прототипом. Проверяйте актуальные правила у официальных источников."
  ] : [
    "AVIA CONNECT BY SEA | SERNIŞIN HÜQUQLARI - DEMO BƏLƏDÇİ", "",
    "Bu ümumi məlumat hüquqi məsləhət və AZAL-ın rəsmi nəşri deyil.",
    "Hüquqlar uçuşu həyata keçirən daşıyıcı, marşrut, ölkə və şəraitdən asılıdır.",
    "", "SƏFƏRDƏN ƏVVƏL",
    "- Bilet, səyahət sənədləri, qeydiyyat vaxtı və baqaj normasını aviaşirkətlə yoxlayın.",
    "- Bron təsdiqini, minik talonunu, baqaj etiketini və yazılı bildirişləri saxlayın.",
    "", "GECİKMƏ VƏ YA LƏĞV",
    "- Uçuş monitorunu və aviaşirkət bildirişlərini izləyin; daşıyıcıdan təlimat alın.",
    "- Yardım, qidalanma, yerləşmə, alternativ uçuş və geri ödənişi daşıyıcıdan dəqiqləşdirin.",
    "- Qəbz və yazışmaları saxlayın. Uyğunluq qüvvədə olan qaydalardan asılıdır.",
    "", "BAQAJ PROBLEMİ",
    "- İtmiş və ya zədələnmiş baqajı hava limanından çıxmazdan əvvəl bildirin.",
    "- Baqaj uyğunsuzluğu aktı (PIR) tələb edin; nömrəsini və etiketi saxlayın.",
    "- Aviaşirkətin rəsmi müraciət və izləmə qaydalarına əməl edin.",
    "", "ŞİKAYƏT NECƏ VERİLİR",
    "- Əvvəlcə bileti satan və ya uçuşu həyata keçirən daşıyıcıya yazılı müraciət edin.",
    "- Həll olunmazsa, müvafiq ölkənin mülki aviasiya qurumunun rəsmi qaydalarını yoxlayın.",
    "- Bu demo sayt real şikayət göndərmir və aviaşirkət sistemlərinə qoşulmayıb.",
    "", "Rəsmi mənbələr: azal.az | airport.az | müvafiq ölkənin aviasiya qurumu",
    "Müstəqil demo prototip tərəfindən yaradılıb. Aktual qaydaları rəsmi mənbədən yoxlayın."
  ];
  const pdf = makePdf(pdfLines);
  const url = URL.createObjectURL(pdf);
  const link = document.createElement("a");
  link.href = url;
  link.download = `avia-connect-passenger-rights-${lang}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector("#downloadRights").addEventListener("click", downloadRights);
