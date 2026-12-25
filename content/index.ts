export const nav = [
  "Ana Sayfa",
  "Hizmetler",
  "Hakkımızda",
  "Hizmet Bölgeleri",
  "Galeri",
  "SSS",
  "İletişim",
];
export const urls = [
  "/",
  "/hizmetler",
  "/hakkimizda",
  "/hizmet-bolgeleri",
  "/galeri",
  "/sss",
  "/iletisim",
];
export const photos = [
  6169668, 4246106, 6169660, 4246115, 7464703, 6169670, 6169666, 6169140,
  7464709,
].map((id) => "/" + id + ".webp");
export const captions = [
  "Sahadaki ekip",
  "Adreste hazırlık",
  "Hizmet aracı",
  "İş planı",
  "Ekip çalışması",
  "Araç yükleme",
  "Son kontroller",
  "Adrese ulaşım",
  "Evde çalışma",
];
export const services = [
  [
    "Adreste Hizmet",
    "adreste-hizmet",
    "Evinize veya iş yerinize gelerek ihtiyacınızı yerinde değerlendiriyoruz.",
    "Adres tarifini ve binaya giriş bilgilerini paylaşın. Ekibimiz işe başlamadan önce yapılacakları sizinle birlikte kontrol eder.",
  ],
  [
    "Acil Destek",
    "acil-destek",
    "Beklenmedik durumlarda en yakın ekibin uygunluğunu kontrol ediyoruz.",
    "Doğrudan arayıp bulunduğunuz mahalleyi ve sorunu anlatın. Yol durumuna göre tahmini varış saatini paylaşalım.",
  ],
  [
    "Planlı Hizmet",
    "planli-hizmet",
    "Günlük programınıza uygun bir zaman aralığını birlikte belirliyoruz.",
    "Size uyan iki zaman aralığını iletin. Programınız değişirse aynı numaradan ulaşarak yeni bir gün belirleyebilirsiniz.",
  ],
  [
    "Kurumsal Çözümler",
    "kurumsal-cozumler",
    "İş yerinizin çalışma saatlerine ve saha koşullarına göre plan yapıyoruz.",
    "Şube adreslerini, sahadaki yetkiliyi ve giriş koşullarını paylaşın. Her adres için iş sırasını birlikte netleştirelim.",
  ],
];
export const routes = services.map((s) => urls[1] + "/" + s[1]);
export const intros = [
  "Ev ve iş yeriniz için hızlı, güvenilir hizmet. Bize ulaşın, ihtiyacınızı dinleyip adresinize gelelim.",
  "İhtiyacınıza ve zamanınıza uygun hizmeti birlikte seçelim.",
  "Biz Yerinde ekibiyiz. İlk görüşmeden son kontrole kadar sizinle iletişimde kalıyoruz.",
  "İstanbul’da hangi ilçelere geldiğimizi inceleyin.",
  "Hazırlıktan son kontrole kadar ekibimizin bir iş günü.",
  "Hizmet öncesi en çok merak edilenleri yanıtladık.",
  "Bizi arayın veya WhatsApp üzerinden yazın.",
];
export const trust = [
  ["Hızlı dönüş", "Talebinizi birlikte netleştiriyoruz."],
  ["Şeffaf fiyat", "Ücreti işe başlamadan konuşuyoruz."],
  ["Zamanında hizmet", "Ziyaret saatini birlikte planlıyoruz."],
  ["Özenli çalışma", "Her adımı dikkatle tamamlıyoruz."],
];
export const steps = [
  [
    "Bize ulaşın",
    "Telefonla veya WhatsApp üzerinden neye ihtiyacınız olduğunu anlatın.",
  ],
  [
    "Planı belirleyelim",
    "Adresi, uygun saati ve hizmet bedelini netleştirelim.",
  ],
  [
    "Adresinize gelelim",
    "Ekibimiz kararlaştırılan zamanda gerekli ekipmanla gelsin.",
  ],
  [
    "Birlikte kontrol edelim",
    "İşi tamamladığımızda sonucu sizinle gözden geçirelim.",
  ],
];
export const why = [
  [
    "Tek muhatap",
    "İlk görüşmeden iş bitimine kadar aynı numaradan bize ulaşabilirsiniz.",
  ],
  [
    "Karar sizin",
    "Ek bir işlem gerekirse önce nedenini ve maliyetini açıklayıp onayınızı alırız.",
  ],
  [
    "Alanınıza saygı",
    "Çalışma alanını korur, iş bittiğinde kullandığımız malzemeleri toplarız.",
  ],
];
export const areas = [
  [
    "Anadolu Yakası",
    "Kadıköy · Üsküdar · Ataşehir · Maltepe · Kartal · Ümraniye",
  ],
  [
    "Avrupa Yakası",
    "Beşiktaş · Şişli · Sarıyer · Bakırköy · Beyoğlu · Kağıthane",
  ],
];
export const faq = [
  [
    "Hizmet ücretini nasıl öğrenebilirim?",
    "İlçenizi ve ihtiyacınızı anlattığınızda işin kapsamını değerlendirip fiyat bilgisini paylaşıyoruz.",
  ],
  [
    "Aynı gün gelebilir misiniz?",
    "Ekibin konumuna ve günlük programa göre mümkün olabilir. En yakın saat için bizi arayın.",
  ],
  [
    "İlçem listede yoksa ne yapmalıyım?",
    "Mahallenizi WhatsApp üzerinden yazın. O günkü rotamızın adresinize uygunluğunu kontrol edelim.",
  ],
  [
    "Ziyaret saatini değiştirebilir miyim?",
    "Planınız değişirse bizi arayın. Birlikte başka bir saat belirleyebiliriz.",
  ],
  [
    "Gelmeden önce hazırlık gerekiyor mu?",
    "Çalışma alanına erişimi kolaylaştırmanız yeterli. Özel bir hazırlık gerekiyorsa görüşmede bildiririz.",
  ],
  [
    "İş yerlerine de geliyor musunuz?",
    "Evet. Bina yönetiminin kurallarını ve işletmenin yoğun saatlerini dikkate alarak planlama yapıyoruz.",
  ],
];
export const reviews = [
  [
    "Ece K. · Kadıköy",
    "Saat aralığını önceden konuştuk. Yola çıktıklarında da aradılar, günümü rahatça planladım.",
  ],
  [
    "Can A. · Şişli",
    "Telefonda neler yapılacağını tek tek anlattılar. İş bittiğinde birlikte kontrol ettik.",
  ],
  [
    "Deniz T. · Kartal",
    "Ofisimizin giriş saatlerine göre bir plan yaptık. Ekiple iletişim kurmak çok kolaydı.",
  ],
];
export const phone = "0 (000) 000 00 00",
  tel = "tel:+900000000000",
  wa =
    "https://wa.me/900000000000?text=" +
    encodeURIComponent(
      "Merhaba, hizmetleriniz hakkında bilgi almak istiyorum.",
    );
export const address =
  "Örnek Mahallesi, Hizmet Sokak No. 1, Kadıköy / İstanbul";
export const t = {
  brand: "Yerinde",
  call: "Hemen Ara",
  short: "Ara",
  chat: "WhatsApp",
  menu: "Menü",
  dismiss: "Kapat",
  scroll: "Kaydır",
  headline: "Bir telefon",
  second: "uzağınızdayız",
  all: "Tüm hizmetler",
  see: "Galeriyi gör",
  more: "Tüm sorular",
  zones: "Bölgeleri incele",
  service: "Size nasıl yardımcı olabiliriz?",
  process: "Nasıl çalışıyoruz?",
  steps: "Dört adımda hizmet",
  band: "Bir sorunuz mu var?",
  why: "Neden Yerinde?",
  gallery: "İşimizden kareler",
  regions: "Nerelere geliyoruz?",
  review: "Müşteri yorumları",
  sample: "Örnek yorumlar",
  faq: "Sık sorulan sorular",
  close: "İhtiyacınızı konuşalım.",
  foot: "Telefon ve adres örnektir.",
  contact: "İletişim bilgileri",
  prepare: "Ziyaret öncesi",
  detail: "Detayları incele",
  location: "Örnek adres",
  number: "Örnek telefon",
  write: "Mesaj gönder",
  links: "Hızlı bağlantılar",
  about: "Çalışma anlayışımız",
  check: "İlçenizi bulamadınız mı? Adresiniz için bizi arayın.",
  alt: "Yerinde Hizmet",
};
export const extra = {
  statement:
    "İster bugün yardıma ihtiyacınız olsun ister gelecek hafta için plan yapın. Sizi dinliyor, uygun saati birlikte belirliyor ve adresinize geliyoruz.",
  direct: "İletişime geç",
  search: "Sorularda ara",
  empty: "Eşleşen soru bulunamadı. Başka bir kelime deneyin veya bize yazın.",
  compare: "Hangi hizmet size uygun?",
  needs: [
    "İşin kapsamı yerinde belirlensin",
    "Bugün bir ekibe ihtiyacım var",
    "Belirli bir gün ve saat istiyorum",
    "Birden fazla adresi yönetiyorum",
  ],
  story: "Kapınızı çalmadan önce",
  storyText: [
    "Bir ziyareti planlarken önce sizi dinleriz. Evde yalnızca akşam saatlerinde olmanız ya da iş yerinizin öğlen yoğunlaşması, ekibin rotasını belirler.",
    "Sahaya çıkacak arkadaşımız görüşme notlarını önceden inceler. Böylece kapıda aynı ayrıntıları yeniden anlatmak zorunda kalmazsınız.",
  ],
  district: "İlçenizi seçin",
  route: "için ekip uygunluğunu sorun",
  message: "Merhaba, adresim İstanbul, ",
  ask: ". Ekibiniz ne zaman gelebilir?",
  categories: ["Tümü", "Ekip", "Hazırlık", "Sahada"],
  groups: [1, 2, 3, 2, 1, 2, 1, 3, 3],
  write: "İlk mesajı birlikte hazırlayalım",
  pick: "Bir konu seçin. Hazır mesajı WhatsApp’ta düzenleyip gönderebilirsiniz.",
  topics: [
    "Fiyat bilgisi almak istiyorum.",
    "En yakın uygun saati öğrenebilir miyim?",
    "Ziyaret saatimi değiştirmek istiyorum.",
  ],
  hello: "Merhaba, ",
  guides: [
    [
      "Yerinde inceleme",
      "Çalışma alanını gösterin",
      "Önceliklerinizi belirtin",
      "Uygulama sınırlarını netleştirin",
      "İçeri girmeden önce haber verir misiniz?",
      "Evet. Kapıda karşılayacak kişiyi ve aramamızı istediğiniz numarayı önceden paylaşabilirsiniz.",
    ],
    [
      "İlk aramada gerekenler",
      "Bulunduğunuz mahalle",
      "Sorunun kısa tarifi",
      "Size ulaşılabilecek bir numara",
      "Tahmini varış saati değişebilir mi?",
      "Trafik ve önceki işin süresi saati etkileyebilir. Gecikme olduğunda sizi telefonla bilgilendiririz.",
    ],
    [
      "Takviminizi hazırlayın",
      "Tercih ettiğiniz gün",
      "Alternatif saat aralığı",
      "İşin bitmesi gereken saat",
      "Ziyareti başkası karşılayabilir mi?",
      "Evet. Yetkili kişinin adını ve kendisine nasıl ulaşabileceğimizi önceden belirtin.",
    ],
    [
      "Şube koordinasyonu",
      "Adreslere göre iş listesi",
      "Her şube için bir sorumlu",
      "Bina giriş ve yükleme saatleri",
      "Şubeler farklı günlerde hizmet alabilir mi?",
      "Her konum için ayrı zaman aralığı belirleyip ortak bir ziyaret programı hazırlayabiliriz.",
    ],
  ],
  stages: [
    [
      ["Ön görüşme", "İhtiyacınızı ve adresinizi dinleriz."],
      [
        "Alan incelemesi",
        "Ekibimiz erişimi ve çalışma koşullarını kontrol eder.",
      ],
      ["Uygulama", "Kapsam ve ücret onayınızla çalışmaya başlarız."],
      ["Teslim", "Alanı toplar, sonucu sizinle inceleriz."],
    ],
    [
      ["Telefonla bildirim", "Durumu ve bulunduğunuz noktayı aktarın."],
      ["Ekip kontrolü", "Yakındaki ekiplerin programına bakalım."],
      ["Varış bilgisi", "Tahmini süreyi ve ücreti onayınıza sunalım."],
      ["Yerinde destek", "Adreste sorunu değerlendirip işlemi tamamlayalım."],
    ],
    [
      ["Gün seçimi", "Size uygun tarihleri paylaşın."],
      ["Saat teyidi", "Rotaya uygun zaman aralığını netleştirelim."],
      ["Ziyaret", "Yola çıkarken haber verip adresinize gelelim."],
      ["Son kontrol", "Planlanan işleri tek tek gözden geçirelim."],
    ],
    [
      ["İhtiyaç listesi", "Şubelerden gelen talepleri birlikte sıralarız."],
      ["Rota planı", "Giriş izinlerine göre ekibi görevlendiririz."],
      ["Saha çalışması", "Her konumda yetkili kişiyle ilerleriz."],
      ["Kapanış", "Tamamlanan işleri ana sorumluyla paylaşırız."],
    ],
  ],
};
