/* ------------------------------------------------------------------
   SEN VIET MENU: the only file to edit when the menu arrives.

   1. Add categories and dishes to `categories`.
   2. Change `published` to true.

   Any number of categories and dishes works. Per dish, only `name`
   is required:

     {
       id: "category-1",                   // short, unique, no spaces
       title: "Category name",             // shown on the tab
       note: "Optional line of text",
       dishes: [
         {
           name: "Dish name",
           description: "Optional description",
           price: "0.00",                  // the pound sign is added for you
           image: "assets/img/file.webp",  // optional
           tags: ["Optional", "Labels"]    // optional
         }
       ]
     }

   To see the finished layout with dummy text, open index.html?menu=preview
------------------------------------------------------------------- */
window.SENVIET_MENU = {
  published: false,
  categories: []
};
