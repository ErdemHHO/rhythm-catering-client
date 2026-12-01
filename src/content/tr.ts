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
      "Rhythm Catering; fuar, kongre, konser, lansman ve kurumsal etkinlikler için menü planlamasından personel ve ekipman tedariğine uçtan uca profesyonel catering hizmeti sunar.",
    pages: {
      home: {
        title: "Rhythm Catering | Fuar, Kongre ve Kurumsal Etkinlik Catering",
        description:
          "Fuar, kongre, konser ve kurumsal etkinlikler için kişiselleştirilmiş menüler, profesyonel servis, personel ve ekipman tedariği. Rhythm Catering ile tanışın.",
      },
      about: {
        title: "Hakkımızda | Rhythm Catering",
        description:
          "Gastronomi ve organizasyon deneyimini modern hizmet anlayışıyla birleştiren Rhythm Catering'in hikâyesi, vizyonu ve misyonu.",
      },
      services: {
        title: "Catering Hizmetleri | Fuar, Konser, Kokteyl, Barista",
        description:
          "Fuar ve kurumsal etkinlik catering'i, kokteyl ve finger food, coffee break, bar hizmetleri, personel tedariği ve ekipman kiralama dahil 13 hizmet.",
      },
      menus: {
        title: "Fuar Menüleri | Signature, Select, Starter, Lunch Box",
        description:
          "Rhythm Catering fuar menüleri: Signature, Select ve Starter ikram menüleri, 4 günlük Lunch Box planı ve alkolsüz kokteyllerden oluşan Refreshment Bar.",
      },
      gallery: {
        title: "Galeri | Rhythm Catering Etkinliklerinden Kareler",
        description:
          "Fuarlardan özel davetlere Rhythm Catering sunumları, büfe düzenleri, bar ve barista hizmetlerinden seçilmiş kareler.",
      },
      quote: {
        title: "Teklif Al | Etkinliğinize Özel Catering Teklifi",
        description:
          "Etkinlik türünü, tarihini ve misafir sayısını paylaşın; Rhythm Catering ekibi size özel menü ve hizmet teklifini hızla hazırlasın.",
      },
      contact: {
        title: "İletişim | Rhythm Catering",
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
    available: "7/24 ulaşılabilir",
    backToTop: "Sayfanın başına dön",
    home: "Ana Sayfa",
  },
  home: {
    eyebrow: "Fuar · Kongre · Konser · Kurumsal Etkinlik",
    title: ["Her etkinliğin", "kendine ait bir", "ritmi var."],
    lead: "Menü planlamasından sahadaki son servise kadar; fuarlar, kongreler, konserler ve özel davetler için uçtan uca catering ve organizasyon.",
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
      "Standart catering anlayışının ötesinde; her markanın kurumsal kimliğine ve etkinliğin konseptine uygun, kişiselleştirilmiş hizmetler tasarlıyoruz. Yiyecek ve içecekten personel ve ekipman tedariğine kadar tüm süreci tek çatı altında yönetiyoruz.",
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
    title: "İhtiyacınız olan her şey, tek çatı altında",
    lead: "Etkinliğe özel menü planlaması, yiyecek ve içecek servisi, profesyonel personel ve ekipman tedariği ile uçtan uca operasyon yönetimi.",
    indexLabel: "Hizmet listesi",
    items: [
      {
        id: "fuar-catering",
        title: "Fuar Catering Hizmetleri",
        description:
          "Ulusal ve uluslararası fuarlarda stantlara özel yiyecek, içecek, ikram ve profesyonel servis hizmetleri.",
        photo: "fairFingerFood",
      },
      {
        id: "kurumsal-etkinlik",
        title: "Kurumsal Etkinlik Catering",
        description:
          "Şirket toplantıları, kongreler, seminerler, ürün lansmanları, fabrika açılışları ve kurumsal davetlere özel catering çözümleri.",
        photo: "conference",
      },
      {
        id: "konser-festival",
        title: "Konser ve Festival Catering",
        description:
          "Sanatçı kulisleri, VIP alanları, teknik ekipler ve etkinlik katılımcılarına yönelik yiyecek ve içecek hizmetleri.",
        photo: "concert",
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
        photo: "pour",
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
        photo: "tableFlowers",
      },
      {
        id: "personel-tedarigi",
        title: "Profesyonel Personel Tedariği",
        description:
          "Şef, aşçı, garson, barista, barmen, host, hostes ve tercüman temini; etkinliğinize uygun kıyafet ve eğitimli ekip.",
        photo: "chef",
      },
      {
        id: "ekipman-kiralama",
        title: "Ekipman Kiralama",
        description:
          "Bistro masalar, servis ekipmanları, açık büfe ekipmanları, kahve makineleri ve soğutucu dolapların tedariği.",
        photo: "banquet",
      },
      {
        id: "markaya-ozel-urunler",
        title: "Kurumsal Markaya Özel Ürünler",
        description: "Firmalara özel logolu peçete, şeker, ıslak mendil ve diğer ikram malzemeleri.",
        photo: "tableSetting",
      },
      {
        id: "operasyon-lojistik",
        title: "Operasyon ve Lojistik Yönetimi",
        description:
          "Etkinlik öncesi planlama, kurulum, sevkiyat, saha koordinasyonu ve etkinlik sonrası söküm süreçlerinin yönetimi.",
        photo: "tent",
      },
      {
        id: "hostes-marka-aktivasyonu",
        title: "Hostes ve Marka Aktivasyonu",
        description:
          "Fuar standı karşılama, ürün tanıtımı ve marka aktivasyonları için deneyimli hostes ekipleri ve aktivasyon kurguları.",
        photo: "brandActivation",
      },
    ] satisfies ServiceItem[],
  },
  menus: {
    eyebrow: "Menüler",
    title: "Fuar menülerimiz",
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
      { photo: "hero", alt: "Şık bir masada servis edilen, sebzelerle süslenmiş gurme tabak" },
      { photo: "dessertWall", alt: "Yeşil duvar önünde katlı standlarda sunulan tatlı kupları ve tartlar" },
      { photo: "buffet", alt: "Beyaz çiçeklerle süslenmiş, sıcak yemeklerin yer aldığı açık büfe" },
      { photo: "fairFingerFood", alt: "Fuar standında Türk bayrağı eşliğinde sunulan kürdanlı mini sandviçler" },
      { photo: "cocktails", alt: "Bar tezgâhında sıralanmış meyveli ve naneli üç kokteyl" },
      { photo: "tableFlowers", alt: "Çiçek aranjmanlı, kadehlerin dizildiği uzun davet masası" },
      { photo: "canapeTiers", alt: "Stant içinde katlı tepsilerde dizilmiş kanepeler" },
      { photo: "plated", alt: "Sebze garnitürlü ızgara somon tabağı" },
      { photo: "coolLime", alt: "Buzlu kova içinde servis edilen Cool Lime içecek şişeleri" },
      { photo: "coffee", alt: "Latte art yapılmış kahvelerle tokuşturulan fincanlar" },
      { photo: "charcuterie", alt: "Orkide ve yeşilliklerle süslenmiş ahşap sunum tahtası" },
      { photo: "grill", alt: "Közlenmiş sebzeler ve soslarla sunulan karışık ızgara" },
      { photo: "serviceTeam", alt: "Yelekli üniformalarıyla etkinlik girişinde duran Rhythm servis ekibi" },
      { photo: "pour", alt: "Buzlu bardağa portakal kabuğuyla hazırlanan kokteyl servisi" },
      { photo: "sarmaPlatter", alt: "Orkidelerle süslenmiş stantta yaprak sarma sunumu" },
      { photo: "banquet", alt: "Avizeler altında yuvarlak masalarla kurulmuş balo salonu" },
      { photo: "brownies", alt: "Metal tepsilerde dizilmiş brownie ve tatlı kupları" },
      { photo: "rooftop", alt: "Akşam ışıklarıyla aydınlatılmış teras davet alanı" },
    ] satisfies { photo: PhotoKey; alt: string }[],
  },
  quote: {
    eyebrow: "Teklif Al",
    title: "Etkinliğinize özel teklifinizi hazırlayalım",
    lead: "Formu doldurun; etkinliğinizin detaylarını inceleyip size özel menü ve hizmet teklifimizle en kısa sürede dönüş yapalım.",
    stepsTitle: "Süreç nasıl ilerler?",
    steps: [
      "Formdaki bilgilerle etkinliğinizi değerlendiririz.",
      "Gerekirse sizi arayarak detayları netleştiririz.",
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
    errorText: "Lütfen biraz sonra tekrar deneyin ya da bize telefonla ulaşın.",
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
