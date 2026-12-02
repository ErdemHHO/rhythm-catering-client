import type { Menu, MenuSection } from "./types";

const drinks = (extra: string[] = []): MenuSection => ({
  title: "Beverages",
  items: [
    ...extra,
    "Tea & herbal teas",
    "Filter coffee",
    "Turkish coffee",
    "Coca-Cola, Fanta & Sprite",
    "Sparkling water",
    "Still water",
  ].map((name) => ({ name })),
});

export const menusEn: Menu[] = [
  {
    id: "signature",
    name: "Signature",
    photo: "breakfast",
    tagline: "Our most complete trade fair menu: gourmet sandwiches, hot bites, boutique desserts and full coffee service.",
    photoAlt: "Grilled salmon served with a vegetable garnish",
    sections: [
      {
        title: "Breakfast & Bowls",
        items: [
          { name: "Gourmet croissant sandwich", note: "Roast beef & kashar · Smoked turkey & kashar" },
          { name: "Bazlama toasties", note: "Braised beef & kashar · Sucuk, kashar, cheddar & chef's sauce" },
          { name: "Breakfast bowl", note: "Avocado, seasonal greens, cherry tomatoes, cucumber, mozzarella, olives" },
          { name: "Golden granola bowl", note: "Orange-scented strained yoghurt & crunchy granola" },
        ],
      },
      {
        title: "Hot Bites",
        items: [
          { name: "Cheeseburger slider", note: "Cheddar, caramelised onion & pickles" },
          { name: "Buttery mashed potatoes & mini meatballs" },
          { name: "Tri-colour tortellini in cheese cream" },
          { name: "Courgette fritters & yoghurt sauce" },
          { name: "Chicken bites with sweet chilli sauce" },
        ],
      },
      {
        title: "Cold Starters",
        items: [
          { name: "Bruschetta selection", note: "Hummus & roast beef · Tomato & fresh basil · Mushroom & parmesan" },
          { name: "Vine leaves stuffed with sour cherries" },
          { name: "Potato salad with caramelised onion" },
          { name: "Quinoa kısır with citrus dressing" },
        ],
      },
      {
        title: "Desserts",
        items: [
          { name: "Tartlets", note: "Princess cream · Lemon · Chocolate" },
          { name: "Tiramisu" },
          { name: "Seasonal fruit shots" },
          { name: "Supangle with roasted almonds" },
          { name: "Panna cotta with raspberry sauce" },
          { name: "Kadayıf roll with limoncello sauce" },
        ],
      },
      {
        title: "Snacks",
        items: [{ name: "Sweet cookies" }, { name: "Savoury cookies" }, { name: "Gourmet nuts & dried fruit" }],
      },
      drinks(["Espresso-based coffees", "Lemonade"]),
    ],
  },
  {
    id: "select",
    name: "Select",
    photo: "buffet",
    tagline: "A balanced, satisfying selection built for all-day stand traffic.",
    photoAlt: "A hot buffet decorated with white flowers",
    sections: [
      {
        title: "Breakfast & Bowls",
        items: [
          { name: "Gourmet baguette sandwich", note: "Smoked beef, rocket, cheddar, kashar & sun-dried tomato / pesto" },
          { name: "Toast slices", note: "Sucuk, kashar, cheddar & chef's sauce" },
          { name: "Breakfast bowl", note: "Seasonal greens, cherry tomatoes, cucumber, mozzarella, olives" },
          { name: "Granola bowl", note: "Grated orange & dried fruit" },
        ],
      },
      {
        title: "Hot Bites",
        items: [
          { name: "Mini chef's burger (beef)", note: "Cheddar, caramelised onion & pickles" },
          { name: "Buttery mashed potatoes & meatballs" },
        ],
      },
      {
        title: "Cold Starters",
        items: [
          { name: "Vine leaves stuffed with sour cherries" },
          { name: "Bruschetta selection", note: "Roasted pepper & aubergine · Hummus & roast beef · Tomato & fresh basil" },
        ],
      },
      {
        title: "Desserts",
        items: [
          { name: "Tiramisu" },
          { name: "Rhythm Cup", note: "Crème pâtissière & chocolate sauce" },
          { name: "Supangle with roasted almonds" },
        ],
      },
      {
        title: "Snacks",
        items: [{ name: "Sweet cookies" }, { name: "Savoury cookies" }, { name: "Cocktail nuts" }],
      },
      drinks(["Espresso-based coffees", "Lemonade"]),
    ],
  },
  {
    id: "starter",
    name: "Starter",
    photo: "coffee",
    tagline: "A practical, warm and welcoming hospitality menu for stand visitors.",
    photoAlt: "Coffees with latte art raised in a toast",
    sections: [
      {
        title: "From the Oven",
        items: [
          { name: "Mini pizza" },
          { name: "Sakallı poğaça", note: "Filled with kashar & cream cheese" },
          { name: "Mini chocolate cake" },
        ],
      },
      {
        title: "Snacks",
        items: [{ name: "Sweet cookies" }, { name: "Savoury cookies" }, { name: "Cocktail nuts" }],
      },
      {
        title: "Bowl & Dessert",
        items: [
          { name: "Golden granola bowl", note: "Orange-scented strained yoghurt & crunchy granola" },
          { name: "Tiramisu" },
        ],
      },
      drinks(),
    ],
  },
  {
    id: "lunch-box",
    name: "Lunch Box",
    photo: "bowl",
    tagline: "A four-day lunch plan, individually packed for stand teams and field staff.",
    photoAlt: "A lunch bowl with grilled chicken, vegetables and grains",
    sections: [
      {
        title: "Day 1",
        items: [
          { name: "Tomato soup", note: "Soup" },
          { name: "Chicken sauté with soy sauce", note: "Main" },
          { name: "Rice pilaf with orzo", note: "Side" },
          { name: "Seasonal salad", note: "Salad" },
        ],
      },
      {
        title: "Day 2",
        items: [
          { name: "Ayran aşı (yoghurt) soup", note: "Soup" },
          { name: "Shepherd's sautéed lamb", note: "Main" },
          { name: "Buttery mashed potatoes", note: "Side" },
          { name: "Mediterranean salad", note: "Salad" },
        ],
      },
      {
        title: "Day 3",
        items: [
          { name: "Chicken broth soup", note: "Soup" },
          { name: "Spaghetti bolognese", note: "Main" },
          { name: "Roasted vegetables", note: "Side" },
          { name: "Mediterranean salad", note: "Salad" },
        ],
      },
      {
        title: "Day 4",
        items: [
          { name: "Lentil soup", note: "Soup" },
          { name: "Chicken schnitzel", note: "Main" },
          { name: "Spiced roast potatoes", note: "Side" },
          { name: "Seasonal salad", note: "Salad" },
        ],
      },
      { title: "Beverages", items: [{ name: "Coca-Cola, Fanta & Sprite" }, { name: "Ayran" }] },
    ],
    footnote:
      "Lunch Box meals are packed individually. The menu is based on a four-day lunch plan; equivalent substitutions can be made on request and menus can be tailored to your needs.",
  },
  {
    id: "refreshment-bar",
    name: "Refreshment Bar",
    photo: "cocktails",
    tagline: "Fresh, alcohol-free signature cocktails that bring colour to your stand.",
    photoAlt: "Fruit and mint alcohol-free cocktails lined up on a bar counter",
    sections: [
      {
        title: "Alcohol-free Cocktails",
        items: [
          { name: "Sparkle", note: "Apple juice, lime, fresh mint, sparkling water" },
          { name: "Tropical Twister", note: "Sour cherry juice, pineapple juice, lemon sparkling water" },
          { name: "Virgin Mojito", note: "Lemon juice, fresh mint, sugar syrup, sparkling water" },
          { name: "Pink Lemonade", note: "Hibiscus, lemon, sugar syrup" },
          { name: "Citrus Mimosa", note: "Orange juice, pineapple juice, sparkling water" },
          { name: "Virgin Sangria", note: "Grape juice, orange juice, apple juice, fresh fruit" },
          { name: "Mango Splash", note: "Mango, lime, sparkling water" },
          { name: "Berry Fizz", note: "Forest berries, lime, sparkling water" },
          { name: "Green Detox", note: "Cucumber, apple, spinach, basil, parsley, ginger, lime" },
          { name: "Cool Lime", note: "Fresh mint, lime, apple juice, pineapple juice" },
        ],
      },
    ],
  },
];
