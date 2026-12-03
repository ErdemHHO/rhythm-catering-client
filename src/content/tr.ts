import type { PhotoKey } from "./photos";

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  photo: PhotoKey;
};

const tr = {
  meta: {
    siteDescription:
      "Rhythm Catering; İstanbul'da fuar catering, kurumsal catering, kurumsal yemek ve kurumsal etkinlik hizmetleri sunar. CNR Expo, İstanbul Fuar Merkezi (İFM) ve Tüyap fuarlarında stantlara özel fuar ikramlıkları.",
    pages: {
      home: {
        title: "Rhythm Catering | İstanbul Fuar Catering ve Kurumsal Catering",
        description:
          "İstanbul'da fuar catering, kurumsal catering ve kurumsal yemek. CNR Expo, İFM ve Tüyap'ta stantlara özel fuar ikramlıkları ve profesyonel servis.",
      },
      about: {
        title: "Hakkımızda | Rhythm Catering – Fuar ve Kurumsal Catering",
        description:
          "Gastronomi ve organizasyon deneyimini modern hizmet anlayışıyla birleştiren Rhythm Catering'in hikâyesi, vizyonu ve misyonu.",
      },
      services: {
        title: "Catering Hizmetleri | Fuar Catering, Kurumsal Yemek ve Etkinlik",
        description:
          "Fuar catering, kurumsal etkinlik ve kurumsal yemek; fuar ikramlıkları, kokteyl, coffee break, bar, personel ve ekipman kiralama dahil 14 hizmet.",
      },
      menus: {
        title: "Fuar Menüleri ve Fuar İkramlıkları | Rhythm Catering",
        description:
          "Rhythm Catering fuar menüleri: Signature, Select ve Starter ikram menüleri, 4 günlük Lunch Box planı ve alkolsüz kokteyllerden oluşan Refreshment Bar.",
      },
      gallery: {
        title: "Galeri | Rhythm Catering Etkinliklerinden Kareler",
        description:
          "Fuarlardan özel davetlere Rhythm Catering sunumları, büfe düzenleri, bar ve barista hizmetlerinden seçilmiş kareler.",
      },
      quote: {
        title: "Catering Teklifi Al | Fuar ve Kurumsal Etkinlik Catering",
        description:
          "Etkinlik türünü, tarihini ve misafir sayısını paylaşın; Rhythm Catering ekibi size özel menü ve hizmet teklifini hızla hazırlasın.",
      },
      contact: {
        title: "İletişim | Rhythm Catering İstanbul",
        description:
          "Rhythm Catering'e telefon, e-posta veya WhatsApp üzerinden 7/24 ulaşın. Sorularınız için iletişim formunu doldurun.",
      },
    },
  },
  nav: {
    home: "Ana Sayfa",
    about: "Hakkımızda",
    services: "Hizmetler",
    menus: "Menüler",
    gallery: "Galeri",
    quote: "Teklif Al",
    contact: "İletişim",
    menu: "Menüyü aç",
    close: "Menüyü kapat",
    skip: "İçeriğe geç",
    language: "Dil seçimi",
    primary: "Ana menü",
  },
  common: {
    getQuote: "Teklif Alın",
    ourServices: "Hizmetlerimiz",
    allServices: "Tüm hizmetler",
    learnMore: "Detaylı bilgi",
    callUs: "Bizi arayın",
    writeUs: "Bize yazın",
    whatsapp: "WhatsApp ile yazın",
    available: "7/24 etkinlik hizmeti",
    backToTop: "Sayfanın başına dön",
    home: "Ana Sayfa",
  },
  home: {
    eyebrow: "İstanbul Fuar Catering ve Kurumsal Catering",
    title: ["Her etkinliğin", "kendine ait bir", "ritmi var."],
    lead: "Menü planlamasından sahadaki son servise kadar; fuarlar, kongreler, konserler ve özel davetler için uçtan uca catering ve organizasyon.",
    heroAlt: "Kurumsal davette servis edilen somon tabağı ve şarap kadehleriyle kurulmuş masa",
    scroll: "Keşfedin",
    marquee: [
      "Fuarlar",
      "Kongreler",
      "Konserler",
      "Festivaller",
      "Ürün Lansmanları",
      "Fabrika Açılışları",
      "Kurumsal Toplantılar",
      "Özel Davetler",
    ],
    introEyebrow: "Rhythm Catering",
    introTitle: "Catering, misafirlerinize sunduğunuz deneyimin bir parçasıdır.",
    introText:
      "Standart catering anlayışının ötesinde; her markanın kurumsal kimliğine ve etkinliğin konseptine uygun, kişiselleştirilmiş hizmetler tasarlıyoruz. Fuar ikramlıklarından kurumsal yemeğe, yiyecek ve içecekten personel ve ekipman tedariğine kadar tüm süreci tek çatı altında yönetiyoruz.",
    pillars: [
      {
        title: "Markanıza özel",
        text: "Menü, sunum ve ikram detayları kurumsal kimliğinize ve etkinlik konseptinize göre şekillenir.",
      },
      {
        title: "Tek çatı altında",
        text: "Yiyecek-içecek, personel, ekipman ve lojistik tek ekipten, tek muhataptan yönetilir.",
      },
      {
        title: "Modern sunum",
        text: "Yaratıcı menüler ve estetik sunumlarla misafirlerinizde kalıcı bir izlenim bırakırız.",
      },
      {
        title: "Her ölçekte aynı özen",
        text: "Küçük ölçekli davetlerden büyük kurumsal organizasyonlara aynı kalite standardı.",
      },
    ],
    servicesEyebrow: "Hizmetler",
    servicesTitle: "Etkinliğin her anı için bir çözüm",
    servicesText:
      "Fuar standından konser kulisine, kokteyl masasından coffee break alanına kadar ihtiyacınız olan her hizmeti tek elden sunuyoruz.",
    processEyebrow: "Nasıl çalışıyoruz",
    processTitle: "Planlamadan sökümüne, uçtan uca operasyon",
    process: [
      {
        title: "Planlama",
        text: "Etkinliğin konseptini, misafir profilini ve ihtiyaçları dinler; size özel menü ve hizmet planını hazırlarız.",
      },
      {
        title: "Kurulum & Sevkiyat",
        text: "Ekipman, ürün ve personel sevkiyatını planlar; alanı etkinlik başlamadan eksiksiz hazırlarız.",
      },
      {
        title: "Servis & Koordinasyon",
        text: "Deneyimli ekibimiz sahada servisi yürütür, tüm akışı anlık olarak koordine eder.",
      },
      {
        title: "Söküm & Kapanış",
        text: "Etkinlik sonrası söküm ve toplama süreçlerini titizlikle tamamlarız; siz yalnızca sonuca odaklanırsınız.",
      },
    ],
    menusEyebrow: "Fuar Menüleri",
    menusTitle: "Standınıza özel hazırlanmış menüler",
    menusText:
      "Signature, Select ve Starter ikram menülerinden 4 günlük Lunch Box planına ve alkolsüz kokteyllerle Refreshment Bar'a kadar; her menü ihtiyacınıza göre özelleştirilebilir.",
    menusCta: "Menüleri inceleyin",
    referencesEyebrow: "Referanslar",
    referencesTitle: "Bize güvenen markalar",
    galleryEyebrow: "Galeri",
    galleryTitle: "Sahadan kareler",
    galleryCta: "Galeriyi görüntüleyin",
    venuesEyebrow: "Fuar Alanları",
    venuesTitle: "İstanbul'un fuar alanlarında fuar catering",
    venuesLead:
      "Fuar takviminiz boyunca stantınıza özel fuar ikramlıkları, kahve ve içecek servisi, hostes ve servis ekibiyle yanınızdayız.",
    venues: [
      {
        name: "İstanbul Fuar Merkezi (İFM) · CNR Expo",
        place: "Yeşilköy, Bakırköy",
        text: "İFM salonlarında düzenlenen ulusal ve uluslararası fuarlarda stant catering'i, fuar ikramlıkları ve günlük servis.",
      },
      {
        name: "Tüyap Fuar ve Kongre Merkezi",
        place: "Büyükçekmece",
        text: "Tüyap fuarları ve kongrelerinde stant ikramları, öğle yemeği, lunch box ve coffee break servisi.",
      },
      {
        name: "Kongre, otel ve kurumsal mekânlar",
        place: "İstanbul geneli",
        text: "Kongre merkezleri, oteller, fabrika ve ofislerde kurumsal etkinlik catering'i ve kurumsal yemek hizmeti.",
      },
    ],
    faqEyebrow: "Sık Sorulanlar",
    faqTitle: "Fuar ve kurumsal catering hakkında",
    faq: [
      {
        q: "Fuar catering hizmetiniz neleri kapsıyor?",
        a: "Stant konseptine uygun menü planlaması, fuar ikramlıkları, kahve ve içecek servisi, hostes ve servis personeli, ekipman kurulumu ve fuar boyunca günlük operasyonu tek ekipten yönetiyoruz.",
      },
      {
        q: "CNR Expo, İFM ve Tüyap fuarlarında hizmet veriyor musunuz?",
        a: "Evet. İstanbul Fuar Merkezi (İFM / CNR Expo) ve Tüyap Fuar ve Kongre Merkezi başta olmak üzere İstanbul'daki fuar alanlarında stantlara özel catering hizmeti veriyoruz.",
      },
      {
        q: "Kurumsal yemek ve kurumsal etkinlik catering'i sunuyor musunuz?",
        a: "Şirket toplantıları, kongreler, lansmanlar, fabrika açılışları ve ofis etkinlikleri için kurumsal yemek, açık büfe, coffee break ve kokteyl hizmetleri sunuyoruz.",
      },
      {
        q: "Nasıl teklif alabilirim?",
        a: "Teklif formunda etkinlik türünü, tarihini, yerini ve misafir sayısını paylaşmanız yeterli; ekibimiz sizi arayarak detayları netleştirir ve size özel teklifi hazırlar.",
      },
    ],
    ctaTitle: "Bir sonraki etkinliğinizin ritmini birlikte belirleyelim.",
    ctaText:
      "Etkinlik tarihinizi, misafir sayınızı ve beklentilerinizi paylaşın; size özel teklifimizi hazırlayalım.",
  },
  about: {
    eyebrow: "Hakkımızda",
    title: "Gastronomi ve organizasyonun ortak ritmi",
    lead: "Rhythm Catering, gastronomi ve organizasyon alanındaki deneyimini modern hizmet anlayışıyla birleştiren, kurumsal ve özel etkinliklere profesyonel çözümler sunan bir catering markasıdır.",
    story: [
      "Ulusal ve uluslararası fuarlar, kongreler, konserler, festivaller, lansmanlar, kurumsal toplantılar ve özel davetlerde, etkinliğin konseptine ve markaların ihtiyaçlarına uygun hizmetler sunuyoruz.",
      "Yaratıcı menülerimiz, kaliteli ürünlerimiz, estetik sunumlarımız ve deneyimli ekibimizle etkinliklerin planlama aşamasından tamamlanmasına kadar tüm operasyonel süreçlerini titizlikle yönetiyoruz.",
    ],
    quote:
      "Bizim için catering, yalnızca yiyecek ve içecek hizmeti değil; markaların misafirlerine sunduğu deneyimin önemli bir parçasıdır.",
    visionTitle: "Vizyonumuz",
    vision:
      "Yenilikçi hizmet anlayışımız, sürdürülebilir kalite standartlarımız ve güçlü marka kimliğimizle ulusal ve uluslararası catering sektöründe öncü, güvenilir ve tercih edilen markalardan biri olmak.",
    missionTitle: "Misyonumuz",
    mission:
      "Her etkinliğin kendine özgü ihtiyaçlarını anlayarak kaliteli, yaratıcı ve kişiselleştirilmiş catering çözümleri sunmak; profesyonel hizmet anlayışımızla iş ortaklarımıza değer katmak ve misafirlerine unutulmaz deneyimler yaşatmak.",
    groupEyebrow: "Rhythm Group",
    groupTitle: "Catering, insan kaynakları ve organizasyon tek çatı altında",
    groupText:
      "Rhythm Catering, catering, insan kaynakları ve organizasyon hizmetlerini bir araya getiren Rhythm Group'un catering markasıdır. Deneyimli ekibimiz, güçlü operasyon altyapımız ve kalite odaklı hizmet anlayışımızla her projeyi titizlikle planlıyor; etkinliklerinizi kusursuz operasyonlarla unutulmaz deneyimlere dönüştürüyoruz.",
    groupServices: [
      "Catering & İkram Hizmetleri",
      "Kurumsal Davet ve Lansmanlar",
      "Hostes & Personel Temini",
      "Coffee Break Hizmetleri",
      "Fuar Organizasyonları",
      "Marka Aktivasyonları",
    ],
    groupLink: "Rhythm Group web sitesi",
    differenceEyebrow: "Farkımız",
    differenceTitle: "Bizi farklı kılan",
    difference: [
      {
        title: "Kişiselleştirilmiş hizmet",
        text: "Her markanın kurumsal kimliğine ve etkinliğin konseptine uygun, ölçüye göre tasarlanmış çözümler.",
      },
      {
        title: "Sektörel deneyim",
        text: "Profesyonel ekibimiz, yaratıcı menülerimiz ve modern sunum anlayışımızla fark yaratırız.",
      },
      {
        title: "Güçlü operasyon",
        text: "Yiyecek-içecekten personel ve ekipman tedariğine tüm süreçler tek çatı altında; güvenilir, esnek ve çözüm odaklı.",
      },
    ],
    audienceTitle: "Kimlerle çalışıyoruz",
    audience: [
      "Kurumsal firmalar",
      "Ulusal ve uluslararası fuar katılımcıları",
      "Organizasyon ve etkinlik ajansları",
      "Reklam ve PR ajansları",
      "Konser ve festival organizatörleri",
      "Kongre ve konferans düzenleyicileri",
      "Fabrika açılışı ve lansman yapan firmalar",
      "Özel davet sahipleri",
    ],
  },
  services: {
    eyebrow: "Hizmetler",
    title: "Fuar catering’den kurumsal yemeğe, tek çatı altında",
    lead: "Etkinliğe özel menü planlaması, yiyecek ve içecek servisi, profesyonel personel ve ekipman tedariği ile uçtan uca operasyon yönetimi.",
    indexLabel: "Hizmet listesi",
    items: [
      {
        id: "fuar-catering",
        title: "Fuar Catering Hizmetleri",
        description:
          "CNR Expo, İstanbul Fuar Merkezi (İFM) ve Tüyap başta olmak üzere ulusal ve uluslararası fuarlarda stantlara özel fuar ikramlıkları, yiyecek, içecek ve profesyonel servis.",
        photo: "fairFingerFood",
      },
      {
        id: "kurumsal-etkinlik",
        title: "Kurumsal Etkinlik Catering",
        description:
          "Şirket toplantıları, kongreler, seminerler, ürün lansmanları, fabrika açılışları ve kurumsal davetler için kurumsal yemek ve kurumsal catering çözümleri.",
        photo: "corporateEvent",
      },
      {
        id: "konser-festival",
        title: "Konser ve Festival Catering",
        description:
          "Sanatçı kulisleri, VIP alanları, teknik ekipler ve etkinlik katılımcılarına yönelik yiyecek ve içecek hizmetleri.",
        photo: "festivalSpread",
      },
      {
        id: "kokteyl-finger-food",
        title: "Kokteyl ve Finger Food",
        description:
          "Etkinliğin konseptine uygun, yaratıcı, modern ve şık sunumlu atıştırmalıklar, kanepeler ve elde servis edilen ikramlar.",
        photo: "cocktails",
      },
      {
        id: "acik-bufe-tabak-servis",
        title: "Açık Büfe ve Tabak Servis",
        description:
          "Etkinliğe özel hazırlanan sıcak ve soğuk yemekler, zengin açık büfe seçenekleri ve profesyonel tabak servis hizmetleri.",
        photo: "buffet",
      },
      {
        id: "coffee-break-barista",
        title: "Coffee Break ve Barista",
        description:
          "Profesyonel espresso makineleri, nitelikli baristalar, kahve çeşitleri ve gün boyu yiyecek-içecek ikramları.",
        photo: "coffee",
      },
      {
        id: "bar-icecek",
        title: "Bar ve İçecek Hizmetleri",
        description:
          "Alkollü ve alkolsüz içecekler, kokteyller, profesyonel barmen ve mobil bar hizmetleri.",
        photo: "bar",
      },
      {
        id: "lunch-box",
        title: "Lunch Box ve Paket Yemek",
        description:
          "Kurumsal organizasyonlar, saha ekipleri ve toplu etkinlikler için özel olarak hazırlanan paket yemek çözümleri.",
        photo: "bowl",
      },
      {
        id: "ozel-davet",
        title: "Özel Davet Catering",
        description:
          "Düğün, nişan, kutlama ve özel davetlere yönelik kişiselleştirilmiş menüler ve servis hizmetleri.",
        photo: "tieredDisplay",
      },
      {
        id: "personel-tedarigi",
        title: "Profesyonel Personel Tedariği",
        description:
          "Şef, aşçı, garson, barista, barmen, host, hostes ve tercüman temini; etkinliğinize uygun kıyafet ve eğitimli ekip.",
        photo: "staffPlate",
      },
      {
        id: "ekipman-kiralama",
        title: "Ekipman Kiralama",
        description:
          "Bistro masalar, servis ekipmanları, açık büfe ekipmanları, kahve makineleri ve soğutucu dolapların tedariği.",
        photo: "chafingDish",
      },
      {
        id: "markaya-ozel-urunler",
        title: "Kurumsal Markaya Özel Ürünler",
        description: "Firmalara özel logolu peçete, şeker, ıslak mendil ve diğer ikram malzemeleri.",
        photo: "brandedCups",
      },
      {
        id: "operasyon-lojistik",
        title: "Operasyon ve Lojistik Yönetimi",
        description:
          "Etkinlik öncesi planlama, kurulum, sevkiyat, saha koordinasyonu ve etkinlik sonrası söküm süreçlerinin yönetimi.",
        photo: "logistics",
      },
      {
        id: "hostes-marka-aktivasyonu",
        title: "Hostes ve Marka Aktivasyonu",
        description:
          "Fuar standı karşılama, ürün tanıtımı ve marka aktivasyonları için deneyimli hostes ekipleri ve aktivasyon kurguları.",
        photo: "hostess",
      },
    ] satisfies ServiceItem[],
  },
  menus: {
    eyebrow: "Menüler",
    title: "Fuar menüleri ve fuar ikramlıkları",
    lead: "Stant ziyaretçilerinizi ağırlamak, ekibinizi gün boyu beslemek ve standınıza renk katmak için hazırladığımız menüler. Tüm menüler ihtiyacınıza göre özelleştirilebilir.",
    tabsLabel: "Menü seçimi",
    customTitle: "Menünüzü birlikte kurgulayalım",
    customText: "Misafir sayınıza, etkinlik süresine ve konseptinize göre menüleri birleştirebilir veya size özel bir menü hazırlayabiliriz.",
  },
  gallery: {
    eyebrow: "Galeri",
    title: "Lezzet, sunum ve atmosfer",
    lead: "Büfe düzenlerinden bar hizmetlerine, kurumsal toplantılardan özel davetlere sahadan seçtiğimiz kareler.",
    open: "Büyük görüntüle",
    close: "Kapat",
    previous: "Önceki görsel",
    next: "Sonraki görsel",
    items: [
      { photo: "saladBowls", alt: "Cam standda sıralanmış renkli bowl salatalar ve sandviçler" },
      { photo: "dessertStands", alt: "Yeşilliklerle süslenmiş katlı standlarda kurabiye ve brownie sunumu" },
      { photo: "buffet", alt: "Ahşap büfe üzerinde sıcak yemekler ve çatal-bıçak seti" },
      { photo: "fairFingerFood", alt: "Fuar alanında tartlet ve tatlı kuplarıyla kurulmuş finger food büfesi" },
      { photo: "cocktails", alt: "Közlü nane yapraklı alevli kokteyl" },
      { photo: "holidayBuffet", alt: "Yılbaşı süslemeleri eşliğinde dürüm, simit sandviç ve makarna salatasıyla kurulmuş kurumsal büfe" },
      { photo: "canapeTiers", alt: "Katlı tepsilerde mini burger kanepeler ve sandviçler" },
      { photo: "breakfast", alt: "Çay eşliğinde sunulan kahvaltılık tabağı ve mini atıştırmalıklar" },
      { photo: "coolLime", alt: "Buz dolu mavi kovada soğuk limonata şişeleri" },
      { photo: "coffee", alt: "Simit ve çekirdek kahve ile sunulan fincan kahve" },
      { photo: "charcuterie", alt: "Yeşilliklerle süslenmiş ahşap tahtada börek ve dürüm sunumu" },
      { photo: "bowl", alt: "Çilekli kinoa salatası kupları" },
      { photo: "serviceTeam", alt: "Rhythm Group üniformalı servis ekibi tatlı kuplarıyla karşılama yapıyor" },
      { photo: "bar", alt: "Bar tezgâhında buzlu mavi kokteyl servisi" },
      { photo: "sarmaPlatter", alt: "Gümüş tepside nar taneli yaprak sarma" },
      { photo: "chafingDish", alt: "Kırmızı altlıklı chafing dish içinde sıcak yemek" },
      { photo: "dessertCups", alt: "Çubuklu mini sütlü tatlı kupları" },
      { photo: "sandwichRolls", alt: "Biberiye ile süslenmiş somonlu dürüm sandviçler" },
    ] satisfies { photo: PhotoKey; alt: string }[],
  },
  quote: {
    eyebrow: "Teklif Al",
    title: "Etkinliğinize özel teklifinizi hazırlayalım",
    lead: "Formu doldurun; etkinliğinizin detaylarını inceleyip size özel menü ve hizmet teklifimizle en kısa sürede dönüş yapalım.",
    stepsTitle: "Süreç nasıl ilerler?",
    steps: [
      "Formdaki bilgilerle etkinliğinizi değerlendiririz.",
      "Sizi arayarak detayları netleştiririz.",
      "Size özel menü ve hizmet teklifimizi iletiriz.",
    ],
    directTitle: "Acil mi?",
    directText: "Hemen konuşmak için bizi arayabilir veya WhatsApp'tan yazabilirsiniz.",
  },
  contact: {
    eyebrow: "İletişim",
    title: "Konuşalım",
    lead: "Sorularınız, iş birliği talepleriniz veya etkinlik planlarınız için bize dilediğiniz kanaldan ulaşın.",
    phone: "Telefon",
    email: "E-posta",
    hours: "Çalışma saatleri",
    address: "Adres",
    directions: "Yol tarifi alın",
    mapTitle: "Rhythm Catering ofis konumu — Google Haritalar",
    hoursValue: "7 gün 24 saat",
    social: "Sosyal medya",
    formTitle: "Mesaj gönderin",
    formText: "Formu doldurun, en kısa sürede size dönüş yapalım.",
  },
  form: {
    required: "zorunlu",
    name: "Ad Soyad",
    company: "Firma",
    email: "E-posta",
    phone: "Telefon",
    subject: "Konu",
    message: "Mesajınız",
    messagePlaceholder: "Size nasıl yardımcı olabiliriz?",
    eventType: "Etkinlik türü",
    eventTypePlaceholder: "Seçiniz",
    eventTypes: [
      "Fuar",
      "Kongre / Konferans",
      "Konser / Festival",
      "Kurumsal etkinlik / Toplantı",
      "Lansman / Açılış",
      "Özel davet",
      "Diğer",
    ],
    eventDate: "Etkinlik tarihi",
    guests: "Tahmini misafir sayısı",
    location: "Şehir / Mekân",
    servicesNeeded: "İhtiyaç duyduğunuz hizmetler",
    servicesHint: "Birden fazla seçebilirsiniz.",
    details: "Etkinlik detayları",
    detailsPlaceholder: "Konsept, saat aralığı, menü tercihleri, özel istekler…",
    consent: "Kişisel verilerimin talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.",
    submit: "Gönder",
    submitQuote: "Teklif talebini gönder",
    sending: "Gönderiliyor…",
    successTitle: "Talebiniz bize ulaştı",
    successText: "Teşekkür ederiz. Ekibimiz en kısa sürede sizinle iletişime geçecek.",
    sendAnother: "Yeni bir talep gönder",
    errorTitle: "Gönderim tamamlanamadı",
    errorText: "E-posta gönderilirken bir sorun oluştu. Lütfen biraz sonra tekrar deneyin ya da bize telefonla ulaşın:",
    rateLimitTitle: "Çok fazla talep gönderildi",
    rateLimitText: "Bir dakika içinde en fazla 3 talep gönderebilirsiniz. Lütfen biraz bekleyip tekrar deneyin.",
    fixErrors: "Lütfen işaretli alanları kontrol edin.",
    errors: {
      name: "Lütfen adınızı ve soyadınızı yazın.",
      email: "Geçerli bir e-posta adresi yazın (ör. ad@firma.com).",
      phone: "Geçerli bir telefon numarası yazın (ör. 0532 123 45 67).",
      message: "Mesajınız en az 10 karakter olmalı.",
      subject: "Lütfen bir konu yazın.",
      eventType: "Lütfen etkinlik türünü seçin.",
      eventDate: "Lütfen bugünden sonraki bir tarih seçin.",
      guests: "Misafir sayısı 1 ile 100.000 arasında olmalı.",
      consent: "Devam etmek için onay vermeniz gerekiyor.",
    },
  },
  footer: {
    tagline:
      "Fuarlar, kongreler, konserler, kurumsal etkinlikler ve özel davetler için profesyonel catering ve organizasyon hizmetleri.",
    explore: "Keşfedin",
    contact: "İletişim",
    follow: "Bizi takip edin",
    rights: "Tüm hakları saklıdır.",
    group: "Bir Rhythm Group markasıdır.",
  },
  notFound: {
    title: "Aradığınız sayfa bulunamadı",
    text: "Sayfa taşınmış veya kaldırılmış olabilir.",
    back: "Ana sayfaya dönün",
  },
};

export default tr;
export type Dictionary = typeof tr;
