/* Gallery grid, filters and lightbox. Add, remove or reorder photographs in this list.
   [file name in assets/photos, "food" or "room", description, optional focal point]
   Each needs name.webp (1800px wide) and name-s.webp (900px wide).
   The grid makes every fifth photograph (1st, 6th, 11th...) large, so lists of
   5, 10, 15... photographs fill the grid exactly. */
(function () {
  var shots = [
    ["spread", "food", "A table spread with Sen Viet's dishes: soups, claypots, rolls and grills"],
    ["pho", "food", "Phở: beef noodle soup with bean sprouts, herbs and lime", "32% 50%"],
    ["room-booth", "room", "The dining room, with its long banquette and wooden chairs", "40% 50%"],
    ["banh-xeo", "food", "Bánh xèo: crispy pancake with prawns, chicken, herbs and dipping sauce", "43% 50%"],
    ["goi-cuon", "food", "Gỏi cuốn: summer rolls with peanut dipping sauce", "47% 50%"],
    ["shopfront", "room", "The Sen Viet shopfront at 37 Eagle Street"],
    ["bun-bo-hue", "food", "Bún bò Huế: spicy beef noodle soup", "37% 50%"],
    ["room-bar", "room", "The counter and dining room under the string lights"],
    ["ca-kho-to", "food", "Cá kho tộ: caramelised Mekong catfish in a claypot, with jasmine rice", "35% 50%"],
    ["sizzling", "food", "Thập cẩm hải sản: sizzling seafood and vegetables"],
    ["platter", "food", "Khai vị đặc biệt: the house platter to share"],
    ["room-window", "room", "Tables by the window, under paper lanterns"],
    ["thit-kho", "food", "Thịt kho trứng: caramelised pork belly and egg, with rice", "40% 50%"],
    ["nom-muc", "food", "Nộm mực nướng: chargrilled squid with mango salad"],
    ["claypot-close", "food", "A claypot, fresh from the kitchen"],
    ["room-lights", "room", "The dining room, looking towards the counter"],
    ["banh-mi", "food", "Bánh mì: Vietnamese baguette"],
    ["cha-gio-tom", "food", "Chả giò tôm lớn: crispy prawn spring rolls", "42% 50%"],
    ["tom", "food", "King prawns with salad and sweet chilli sauce"],
    ["dessert", "food", "A dessert at Sen Viet, served in a glass coupe"],
    ["room-front", "room", "Tables at the front of the restaurant"],
    ["spread-2", "food", "The whole menu on one table, seen from above"]
  ];
  var FIRST = 10; // photographs shown before "Show all"

  var grid = document.querySelector(".gal__grid"), more = document.querySelector(".gal__more");
  var filters = [].slice.call(document.querySelectorAll(".gal__filters button"));
  var box = document.getElementById("box"), img = box.querySelector("img"), cap = box.querySelector(".box__cap");
  var kind = "all", open = false, list = [], cur = 0;

  function render() {
    var all = shots.filter(function (s) { return kind === "all" || s[1] === kind; });
    list = open ? all : all.slice(0, FIRST);
    var full = list.length - list.length % 5, rest = list.length - full;
    grid.replaceChildren.apply(grid, list.map(function (s, i) {
      var b = document.createElement("button"), im = document.createElement("img");
      b.type = "button";
      b.className = "shot";
      // Groups of five: one large photograph (alternating sides) and four small ones.
      // Photographs left over after the last full group grow to close the final row.
      if (i < full && i % 5 === 0) b.classList.add("shot--big", (i / 5) % 2 ? "shot--right" : "shot--left");
      if (i >= full) {
        if (rest === 1) b.classList.add("shot--w4");
        if (rest === 2) b.classList.add("shot--big", i === full ? "shot--left" : "shot--right");
        if (rest === 3 && i === full) b.classList.add("shot--w2");
      }
      b.setAttribute("aria-label", "Enlarge: " + s[2]);
      im.loading = "lazy";
      im.alt = "";
      im.sizes = "(max-width: 800px) 100vw, 50vw";
      im.srcset = "assets/photos/" + s[0] + "-s.webp 900w, assets/photos/" + s[0] + ".webp 1800w";
      im.src = "assets/photos/" + s[0] + "-s.webp";
      if (s[3]) im.style.objectPosition = s[3];
      b.append(im);
      b.addEventListener("click", function () { show(i); box.showModal(); });
      return b;
    }));
    more.hidden = list.length === all.length;
    more.textContent = "Show all " + all.length + " photos";
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      kind = f.dataset.kind;
      open = false;
      filters.forEach(function (g) { g.setAttribute("aria-pressed", g === f); });
      render();
    });
  });
  more.addEventListener("click", function () {
    var n = list.length;
    open = true;
    render();
    if (grid.children[n]) grid.children[n].focus(); // keep keyboard users where the new photographs start
  });

  function show(i) {
    cur = (i + list.length) % list.length;
    img.src = "assets/photos/" + list[cur][0] + ".webp";
    img.alt = cap.textContent = list[cur][2];
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b && b.dataset.step) show(cur + Number(b.dataset.step));
    else if (b) box.close();
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });

  render();
})();
