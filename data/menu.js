/* ------------------------------------------------------------------
   SEN VIET MENU: the only file to edit when the menu changes.

   Any number of categories and dishes works. Per dish, only `name`
   is required:

     {
       id: "category-1",                   // short, unique, no spaces
       title: "Category name",             // shown on the tab
       note: "Optional line of text",
       dishes: [
         {
           vi: "Tên món",                  // optional Vietnamese name
           name: "Dish name",
           description: "Optional description",
           price: "0.00",                  // the pound sign is added for you
           image: "assets/menu/file.webp", // optional, 800 x 600
           tags: ["Optional", "Labels"]    // optional
         }
       ]
     }

   Prices are not filled in yet: add `price` to each dish when ready.
   To see the layout with dummy text, open index.html?menu=preview
------------------------------------------------------------------- */
window.SENVIET_MENU = {
  published: true,
  categories: [
    {
      id: "starters",
      title: "Starters",
      dishes: [
        { vi: "Khai vị đặc biệt", name: "House platter to share", image: "assets/menu/platter.webp", tags: ["To share"],
          description: "A mix of our starters: spring rolls, summer rolls, prawns and more, with dipping sauces." },
        { vi: "Gỏi cuốn", name: "Summer rolls", image: "assets/menu/goi-cuon.webp",
          description: "Fresh rice paper rolls with prawn, herbs and vermicelli, with peanut dipping sauce." },
        { vi: "Chả giò tôm lớn", name: "Crispy king prawn spring rolls", image: "assets/menu/cha-gio-tom.webp" },
        { vi: "Chả giò hải sản", name: "Crispy seafood spring rolls", image: "assets/menu/cha-gio-hai-san.webp" },
        { vi: "Chả giò chay", name: "Crispy vegetarian spring rolls", image: "assets/menu/cha-gio-chay.webp", tags: ["Vegetarian"] },
        { vi: "Tôm", name: "King prawns", image: "assets/menu/tom.webp" },
        { vi: "Bánh xèo", name: "Crispy pancake", image: "assets/menu/banh-xeo.webp",
          description: "A crisp, golden pancake folded over prawns, meat and bean sprouts, with herbs and dipping sauce." },
        { vi: "Bánh mì", name: "Vietnamese baguette", image: "assets/menu/banh-mi.webp" }
      ]
    },
    {
      id: "salads",
      title: "Salads",
      dishes: [
        { vi: "Gỏi thập cẩm", name: "Crispy mixed salad", image: "assets/menu/goi-thap-cam.webp" },
        { vi: "Nộm mực nướng", name: "Chargrilled squid and mango salad", image: "assets/menu/nom-muc.webp" }
      ]
    },
    {
      id: "noodle-soups",
      title: "Noodle soups",
      dishes: [
        { vi: "Phở", name: "Pho noodle soup", image: "assets/menu/pho.webp",
          description: "Rice noodles in a slow-simmered broth, with bean sprouts, herbs, lime and chilli on the side." },
        { vi: "Bún bò Huế", name: "Spicy noodle soup", image: "assets/menu/bun-bo-hue.webp", tags: ["Spicy"] },
        { vi: "Bún chả cá", name: "Fish cake noodle soup", image: "assets/menu/bun-cha-ca.webp" }
      ]
    },
    {
      id: "claypots",
      title: "Claypots & curry",
      dishes: [
        { vi: "Cá kho tộ", name: "Caramelised Mekong catfish", image: "assets/menu/ca-kho-to.webp" },
        { vi: "Thịt kho trứng", name: "Caramelised pork belly and egg", image: "assets/menu/thit-kho.webp" },
        { vi: "Cà ri", name: "Coconut curry", image: "assets/menu/cari.webp" }
      ]
    },
    {
      id: "grill-wok",
      title: "Grill, wok & sizzling",
      dishes: [
        { vi: "Món ăn nướng", name: "Chargrilled dish", image: "assets/menu/nuong.webp" },
        { vi: "Thập cẩm hải sản", name: "Sizzling seafood and vegetables", image: "assets/menu/sizzling.webp" },
        { vi: "Phở xào gà", name: "Chicken stir-fried flat rice noodles with vegetables", image: "assets/menu/pho-ga-xao.webp" },
        { vi: "Mì xào hải sản", name: "Seafood egg noodles with vegetables", image: "assets/menu/mi-hai-san.webp" }
      ]
    },
    {
      id: "rice",
      title: "Rice",
      dishes: [
        { vi: "Cơm thập cẩm", name: "Special fried rice", image: "assets/menu/com-thap-cam.webp" },
        { vi: "Cơm trắng", name: "Steamed jasmine rice", image: "assets/menu/com-trang.webp" }
      ]
    }
  ]
};
