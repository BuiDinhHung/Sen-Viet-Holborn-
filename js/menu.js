/* Renders data/menu.js into #menu-root. No dependencies. */
(function () {
  var root = document.getElementById("menu-root");
  var menu = window.SENVIET_MENU || {};
  var preview = new URLSearchParams(location.search).get("menu") === "preview";
  if (preview) menu = sample();
  var cats = (menu.categories || []).filter(function (c) { return c.dishes && c.dishes.length; });
  if ((!menu.published && !preview) || !cats.length) return; // keep the "coming soon" markup

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function dish(d) {
    var li = el("li", "dish"), body = el("div", "dish__body"), head = el("div", "dish__head"), name = el("h4", "dish__name");
    if (d.vi) {
      var vi = el("span", "dish__vi", d.vi);
      vi.lang = "vi";
      name.append(vi, " ");
    }
    name.append(d.name);
    head.append(name);
    if (d.price) head.append(el("span", "dish__price", "£" + String(d.price).replace(/^£/, "")));
    body.append(head);
    if (d.description) body.append(el("p", "dish__desc", d.description));
    if (d.tags && d.tags.length) body.append(el("p", "dish__tags", d.tags.join(", ")));
    if (d.image) {
      var img = el("img", "dish__img");
      img.src = d.image;
      img.alt = (d.vi ? d.vi + ": " : "") + d.name;
      img.loading = "lazy";
      img.width = 800;
      img.height = 600;
      li.classList.add("dish--img");
      li.append(img);
    }
    li.append(body);
    return li;
  }

  var tabs = el("div", "menu__tabs"), panels = el("div", "menu__panels"), btns = [], secs = [];
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Menu categories");

  cats.forEach(function (c, i) {
    var id = c.id || "cat-" + (i + 1);
    var b = el("button", "menu__tab", c.title);
    b.type = "button";
    b.id = "tab-" + id;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "panel-" + id);
    b.addEventListener("click", function () { select(i); });
    b.addEventListener("keydown", function (e) {
      var t = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: cats.length - 1 }[e.key];
      if (t == null) return;
      e.preventDefault();
      t = (t + cats.length) % cats.length;
      select(t);
      btns[t].focus();
    });
    var p = el("div", "menu__panel");
    p.id = "panel-" + id;
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", b.id);
    p.append(el("h3", "menu__title", c.title));
    if (c.note) p.append(el("p", "menu__note", c.note));
    var ul = el("ul", "dishes");
    c.dishes.forEach(function (d) { ul.append(dish(d)); });
    p.append(ul);
    tabs.append(b);
    panels.append(p);
    btns.push(b);
    secs.push(p);
  });

  function select(n) {
    btns.forEach(function (b, i) {
      b.setAttribute("aria-selected", i === n);
      b.tabIndex = i === n ? 0 : -1;
      secs[i].hidden = i !== n;
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  root.replaceChildren(tabs, panels);
  select(0);

  function sample() {
    var slot = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><path fill="#dccbae" d="M0 0h4v3H0z"/></svg>');
    return { categories: [1, 2, 3].map(function (c) {
      return { id: "sample-" + c, title: "Category " + c, note: "Optional category note", dishes: [1, 2, 3, 4, 5, 6].map(function (d) {
        return { name: "Dish name " + d, description: d % 3 ? "Dish description goes here." : "", price: "00.00", image: d === 1 ? slot : "" };
      }) };
    }) };
  }
})();
