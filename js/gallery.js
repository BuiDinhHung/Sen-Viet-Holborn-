/* Gallery strip and lightbox. Add, remove or reorder photographs in this list.
   [file name in assets/img, description, optional focal point] */
(function () {
  var shots = [
    ["betel", "Grilled leaf-wrapped rolls with peanuts and mint"],
    ["lantern", "A silk lantern glowing over the river in Hoi An, Vietnam", "52% 50%"],
    ["noodle", "Noodle bowl with grilled meat, peanuts and crisp rolls"],
    ["lotus", "A pink lotus in flower"],
    ["roast", "Glazed meat over rice with fried rolls"],
    ["lanterns", "Coloured silk lanterns in Hoi An, Vietnam"],
    ["herbs", "Salad with fresh mint and prawn crackers"],
    ["pancake", "A folded crispy pancake with lettuce, mint and dipping sauce", "38% 50%"],
    ["street", "A street of yellow houses and lanterns in Hoi An, Vietnam"],
    ["sizzle", "Glazed meat, rice and pickles on a green plate"]
  ];
  var track = document.querySelector(".gal__track"), box = document.getElementById("box"), cur = 0;
  var img = box.querySelector("img"), cap = box.querySelector(".box__cap");

  shots.forEach(function (s, i) {
    var b = document.createElement("button"), im = document.createElement("img");
    b.type = "button";
    b.className = "shot";
    b.setAttribute("aria-label", "Enlarge: " + s[1]);
    im.loading = "lazy";
    im.alt = "";
    im.src = "assets/img/" + s[0] + ".webp";
    if (s[2]) im.style.objectPosition = s[2];
    b.append(im);
    b.addEventListener("click", function () { show(i); box.showModal(); });
    track.append(b);
  });

  function show(i) {
    cur = (i + shots.length) % shots.length;
    img.src = "assets/img/" + shots[cur][0] + ".webp";
    img.alt = cap.textContent = shots[cur][1];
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
})();
