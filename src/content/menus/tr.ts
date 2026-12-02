import type { Menu, MenuSection } from "./types";

const drinks = (extra: string[] = []): MenuSection => ({
  title: "İçecekler",
  items: [
    ...extra,
    "Çay & bitki çayları",
    "Filtre kahve",
    "Türk kahvesi",
    "Kola, Fanta & Sprite",
    "Soda",
    "Su",
  ].map((name) => ({ name })),
});

export const menusTr: Menu[] = [
  {
    id: "signature",
    name: "Signature",
    tagline: "En kapsamlı fuar menümüz: gurme sandviçler, sıcak lezzetler, butik tatlılar ve tam kahve servisi.",
    photo: "breakfast",
    photoAlt: "Sebze garnitürüyle servis edilen ızgara somon tabağı",
    sections: [
      {
        title: "Kahvaltılık & Bowl",
        items: [
          { name: "Gurme kruvasan sandviç", note: "Roast beef & kaşar · Hindi füme & kaşar" },
          { name: "Bazlama tost çeşitleri", note: "Dana kavurma & kaşar · Sucuk, kaşar, cheddar & şefin sosu" },
          { name: "Breakfast bowl", note: "Avokado, mevsim yeşillikleri, kokteyl domates, salatalık, mozzarella, zeytin" },
          { name: "Golden granola bowl", note: "Portakal aromalı süzme yoğurt & çıtır granola" },
        ],
      },
      {
        title: "Sıcak Lezzetler",
        items: [
          { name: "Cheeseburger slider", note: "Cheddar, karamelize soğan & turşu" },
          { name: "Tereyağlı patates püresi & misket köfte" },
          { name: "3 renkli kremalı peynirli tortellini" },
          { name: "Mücver & yoğurt sos" },
          { name: "Sweet chili sos eşliğinde tavuk lokmaları" },
        ],
      },
      {
        title: "Soğuk Başlangıçlar",
        items: [
          { name: "Bruschetta çeşitleri", note: "Humus & roast beef · Domates & taze fesleğen · Mantar & parmesan" },
          { name: "Vişneli yaprak sarma" },
          { name: "Karamelize soğanlı patates salatası" },
          { name: "Narenciye sos eşliğinde kinoa kısır" },
        ],
      },
      {
        title: "Tatlılar",
        items: [
          { name: "Tart çeşitleri", note: "Prenses krema · Limon · Çikolata" },
          { name: "Tiramisu" },
          { name: "Shot mevsim meyveleri" },
          { name: "Kavrulmuş bademli supangle" },
          { name: "Frambuaz sos eşliğinde panna cotta" },
          { name: "Limoncello sos eşliğinde kadayıf roll" },
        ],
      },
      {
        title: "Atıştırmalıklar",
        items: [{ name: "Tatlı kurabiye" }, { name: "Tuzlu kurabiye" }, { name: "Gurme kuruyemiş & kuru meyve" }],
      },
      drinks(["Espresso bazlı kahve çeşitleri", "Limonata"]),
    ],
  },
  {
    id: "select",
    name: "Select",
    tagline: "Gün boyu stant trafiğine uygun, dengeli ve doyurucu bir seçki.",
    photo: "buffet",
    photoAlt: "Beyaz çiçeklerle süslenmiş sıcak yemek büfesi",
    sections: [
      {
        title: "Kahvaltılık & Bowl",
        items: [
          { name: "Gurme baget sandviç", note: "Füme et, roka, cheddar, kaşar & kuru domates / pesto" },
          { name: "Tost dilimleri", note: "Sucuk, kaşar, cheddar & şefin sosu" },
          { name: "Kahvaltı bowl", note: "Mevsim yeşillikleri, kokteyl domates, salatalık, mozzarella, zeytin" },
          { name: "Granola kasesi", note: "Rende portakal & kuru meyve" },
        ],
      },
      {
        title: "Sıcak Lezzetler",
        items: [
          { name: "Mini şef burger (et)", note: "Cheddar, karamelize soğan & turşu" },
          { name: "Tereyağlı patates püresi & köfte topları" },
        ],
      },
      {
        title: "Soğuk Başlangıçlar",
        items: [
          { name: "Vişneli yaprak sarma" },
          { name: "Bruschetta çeşitleri", note: "Köz kapya biber & patlıcan · Humus & roast beef · Domates & taze fesleğen" },
        ],
      },
      {
        title: "Tatlılar",
        items: [
          { name: "Tiramisu" },
          { name: "Rhythm Cup", note: "Krem pâtissière & çikolata sos" },
          { name: "Kavrulmuş bademli supangle" },
        ],
      },
      {
        title: "Atıştırmalıklar",
        items: [{ name: "Tatlı kurabiye" }, { name: "Tuzlu kurabiye" }, { name: "Kokteyl kuruyemiş" }],
      },
      drinks(["Espresso bazlı kahve çeşitleri", "Limonata"]),
    ],
  },
  {
    id: "starter",
    name: "Starter",
    tagline: "Stant ziyaretçilerini ağırlamak için pratik, sıcak ve samimi bir ikram menüsü.",
    photo: "coffee",
    photoAlt: "Latte art yapılmış kahvelerle ikram anı",
    sections: [
      {
        title: "Fırından",
        items: [
          { name: "Mini pizza" },
          { name: "Sakallı poğaça", note: "Kaşar & krem peynir dolgulu" },
          { name: "Mini çikolatalı kek" },
        ],
      },
      {
        title: "Atıştırmalıklar",
        items: [{ name: "Tatlı kurabiye" }, { name: "Tuzlu kurabiye" }, { name: "Kokteyl kuruyemiş" }],
      },
      {
        title: "Bowl & Tatlı",
        items: [
          { name: "Golden granola bowl", note: "Portakal aromalı süzme yoğurt & çıtır granola" },
          { name: "Tiramisu" },
        ],
      },
      drinks(),
    ],
  },
  {
    id: "lunch-box",
    name: "Lunch Box",
    tagline: "Stant ekipleri ve saha personeli için kişiye özel paketlenen 4 günlük öğle yemeği planı.",
    photo: "bowl",
    photoAlt: "Izgara tavuk, sebze ve tahıllarla hazırlanmış öğle yemeği kâsesi",
    sections: [
      {
        title: "1. Gün",
        items: [
          { name: "Domates çorbası", note: "Çorba" },
          { name: "Soya soslu tavuk sote", note: "Ana yemek" },
          { name: "Arpa şehriyeli pirinç pilavı", note: "Yan lezzet" },
          { name: "Mevsim salatası", note: "Salata" },
        ],
      },
      {
        title: "2. Gün",
        items: [
          { name: "Ayran aşı çorbası", note: "Çorba" },
          { name: "Çoban kavurma", note: "Ana yemek" },
          { name: "Tereyağlı patates püresi", note: "Yan lezzet" },
          { name: "Akdeniz salatası", note: "Salata" },
        ],
      },
      {
        title: "3. Gün",
        items: [
          { name: "Tavuk suyu çorbası", note: "Çorba" },
          { name: "Spagetti bolonez", note: "Ana yemek" },
          { name: "Fırın sebzeleri", note: "Yan lezzet" },
          { name: "Akdeniz salatası", note: "Salata" },
        ],
      },
      {
        title: "4. Gün",
        items: [
          { name: "Mercimek çorbası", note: "Çorba" },
          { name: "Tavuk schnitzel", note: "Ana yemek" },
          { name: "Baharatlı fırın patates", note: "Yan lezzet" },
          { name: "Mevsim salatası", note: "Salata" },
        ],
      },
      { title: "İçecekler", items: [{ name: "Kola, Fanta & Sprite" }, { name: "Ayran" }] },
    ],
    footnote:
      "Lunch Box menülerimiz kişiye özel olarak paketlenir. İçerikler 4 günlük öğle yemeği planlaması esas alınarak hazırlanmıştır; talep doğrultusunda eşdeğer değişiklikler yapılabilir ve menüler ihtiyaca göre özelleştirilebilir.",
  },
  {
    id: "refreshment-bar",
    name: "Refreshment Bar",
    tagline: "Standınıza renk katan, taze ve alkolsüz imza kokteyller.",
    photo: "cocktails",
    photoAlt: "Bar tezgâhında sıralanmış meyveli ve naneli alkolsüz kokteyller",
    sections: [
      {
        title: "Alkolsüz Kokteyller",
        items: [
          { name: "Sparkle", note: "Elma suyu, lime, taze nane, maden suyu" },
          { name: "Tropikal Twister", note: "Vişne suyu, ananas suyu, limonlu maden suyu" },
          { name: "Virgin Mojito", note: "Limon suyu, taze nane, şeker şurubu, maden suyu" },
          { name: "Pink Lemonade", note: "Hibiskus, limon, şeker şurubu" },
          { name: "Citrus Mimosa", note: "Portakal suyu, ananas suyu, maden suyu" },
          { name: "Virgin Sangria", note: "Üzüm suyu, portakal suyu, elma suyu, taze meyveler" },
          { name: "Mango Splash", note: "Mango, lime, maden suyu" },
          { name: "Berry Fizz", note: "Orman meyveleri, lime, maden suyu" },
          { name: "Green Detox", note: "Salatalık, elma, ıspanak, fesleğen, maydanoz, zencefil, lime" },
          { name: "Cool Lime", note: "Taze nane, lime, elma suyu, ananas suyu" },
        ],
      },
    ],
  },
];
