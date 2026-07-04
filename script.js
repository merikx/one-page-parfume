/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== i18n dictionary ===== */
const I18N = {
  uk: {
    docTitle: "ÉLIXIR — Авторська парфумерія",
    metaDesc: "ÉLIXIR — авторська нішева парфумерія ручної роботи. Унікальні аромати, створені незалежним парфумером.",
    nav_collection: "Колекція", nav_about: "Про бренд", nav_process: "Як ми створюємо", nav_contact: "Контакти",
    aria_lang: "Мова", aria_theme: "Перемкнути тему", title_theme: "Світла / темна тема",
    aria_cart: "Відкрити кошик", aria_menu: "Відкрити меню", aria_filter: "Фільтр за родиною аромату",
    aria_cart_close: "Закрити кошик", aria_socials: "Ми в соцмережах", aria_top: "Догори",
    hero_eyebrow: "Авторська нішева парфумерія",
    hero_title: "Аромати,<br />написані<br /><em>вручну</em>",
    hero_sub: "Малі тиражі, натуральні абсолюти й характер у кожному флаконі. Кожен парфум — самостійна історія, створена незалежним майстром.",
    hero_cta1: "Дивитися колекцію", hero_cta2: "Як ми створюємо",
    stat1_label: "авторських композицій", stat2_label: "ручна робота",
    stat3_val: "48 год", stat3_label: "доставка по Україні",
    col_eyebrow: "Колекція", col_title: "Обрані аромати",
    col_lead: "Оберіть свій характер — від димного уду до прохолодного інжиру з росою.",
    f_all: "Усі", f_woody: "Деревні", f_floral: "Квіткові", f_oriental: "Східні", f_fresh: "Свіжі",
    about_eyebrow: "Про бренд",
    about_title: "Парфумерія як<br />авторське висловлювання",
    about_p1: "ÉLIXIR — незалежна майстерня одного парфумера. Тут немає маркетингових комітетів і тисячних партій: лише сировина найвищого класу, час і точність руки.",
    about_p2: "Ми працюємо невеликими тиражами й не женемося за трендами. Наші аромати витримуються тижнями, а формули шліфуються роками — щоб кожен флакон звучав саме так, як задумано.",
    about_li1: "Натуральні абсолюти й ефірні олії",
    about_li2: "Висока концентрація — parfum 20–30%",
    about_li3: "Розлив вручну, номерні партії",
    about_li4: "Без тваринних інгредієнтів, cruelty-free",
    proc_eyebrow: "Як ми створюємо", proc_title: "Шлях одного аромату",
    step1_h: "Ідея", step1_p: "Кожна композиція починається зі спогаду, місця чи настрою, який хочеться втримати.",
    step2_h: "Добір сировини", step2_p: "Добираємо натуральні абсолюти й рідкісні молекули, тестуючи десятки варіантів кожної ноти.",
    step3_h: "Витримка", step3_p: "Готова формула визріває в темному склі від чотирьох тижнів — так розкривається характер.",
    step4_h: "Розлив", step4_p: "Розливаємо вручну невеликими партіями й нумеруємо кожен флакон.",
    contact_eyebrow: "Контакти", contact_title: "Залишайтеся на зв'язку",
    contact_p: "Підберемо аромат саме для вас, відповімо на питання про доставку та склад. Пишіть — відповідаємо впродовж дня.",
    contact_loc: "Київ, за записом",
    form_name: "Ім'я", form_name_ph: "Як до вас звертатися",
    form_email: "E-mail", form_msg: "Повідомлення", form_msg_ph: "Розкажіть, який аромат шукаєте",
    form_submit: "Надіслати заявку",
    footer_tag: "Авторська парфумерія ручної роботи.",
    cart_title: "Кошик", cart_total: "Разом", cart_checkout: "Оформити замовлення",
    add_btn: "У кошик", add_btn_done: "Додано ✓",
    qty_dec: "Зменшити", qty_inc: "Збільшити", cart_remove: "Прибрати",
    cart_empty: "Кошик порожній.<br />Оберіть аромат із колекції.",
    toast_add: "«%s» додано в кошик",
    checkout_empty: "Кошик порожній",
    checkout_ok: "Дякуємо! Ми зв'яжемося з вами для оформлення.",
    form_err: "Вкажіть ім'я та коректний e-mail.",
    form_ok: "Заявку надіслано! Ми напишемо вам упродовж дня.",
    tag_best: "Бестселер", tag_new: "Новинка",
    vol: "50 мл · parfum",
  },
  en: {
    docTitle: "ÉLIXIR — Author Perfumery",
    metaDesc: "ÉLIXIR — handcrafted author niche perfumery. Unique scents created by an independent perfumer.",
    nav_collection: "Collection", nav_about: "About", nav_process: "How we craft", nav_contact: "Contacts",
    aria_lang: "Language", aria_theme: "Toggle theme", title_theme: "Light / dark theme",
    aria_cart: "Open cart", aria_menu: "Open menu", aria_filter: "Filter by scent family",
    aria_cart_close: "Close cart", aria_socials: "Find us on social media", aria_top: "Back to top",
    hero_eyebrow: "Author niche perfumery",
    hero_title: "Scents<br />written<br /><em>by hand</em>",
    hero_sub: "Small batches, natural absolutes and character in every bottle. Each perfume is a story of its own, created by an independent master.",
    hero_cta1: "View collection", hero_cta2: "How we craft",
    stat1_label: "author compositions", stat2_label: "handmade",
    stat3_val: "48 h", stat3_label: "delivery across Ukraine",
    col_eyebrow: "Collection", col_title: "Selected scents",
    col_lead: "Choose your character — from smoky oud to cool, dewy fig.",
    f_all: "All", f_woody: "Woody", f_floral: "Floral", f_oriental: "Oriental", f_fresh: "Fresh",
    about_eyebrow: "About",
    about_title: "Perfumery as an<br />author's statement",
    about_p1: "ÉLIXIR is the independent workshop of a single perfumer. There are no marketing committees or thousand-unit batches here — only top-grade materials, time and a steady hand.",
    about_p2: "We work in small batches and don't chase trends. Our scents mature for weeks and their formulas are refined for years — so every bottle sounds exactly as intended.",
    about_li1: "Natural absolutes and essential oils",
    about_li2: "High concentration — parfum 20–30%",
    about_li3: "Hand-poured, numbered batches",
    about_li4: "Animal-free, cruelty-free",
    proc_eyebrow: "How we craft", proc_title: "The making of one scent",
    step1_h: "Idea", step1_p: "Every composition begins with a memory, a place or a mood worth holding onto.",
    step2_h: "Sourcing", step2_p: "We select natural absolutes and rare molecules, testing dozens of variants of each note.",
    step3_h: "Maturation", step3_p: "The finished formula matures in dark glass for at least four weeks — that's how character unfolds.",
    step4_h: "Bottling", step4_p: "We hand-pour in small batches and number every bottle.",
    contact_eyebrow: "Contacts", contact_title: "Stay in touch",
    contact_p: "We'll help you find the right scent and answer questions about delivery and ingredients. Write to us — we reply within a day.",
    contact_loc: "Kyiv, by appointment",
    form_name: "Name", form_name_ph: "How should we address you",
    form_email: "E-mail", form_msg: "Message", form_msg_ph: "Tell us what scent you're looking for",
    form_submit: "Send request",
    footer_tag: "Handcrafted author perfumery.",
    cart_title: "Cart", cart_total: "Total", cart_checkout: "Checkout",
    add_btn: "Add to cart", add_btn_done: "Added ✓",
    qty_dec: "Decrease", qty_inc: "Increase", cart_remove: "Remove",
    cart_empty: "Your cart is empty.<br />Choose a scent from the collection.",
    toast_add: "“%s” added to cart",
    checkout_empty: "Your cart is empty",
    checkout_ok: "Thank you! We'll contact you to finalize your order.",
    form_err: "Please enter your name and a valid e-mail.",
    form_ok: "Request sent! We'll get back to you within a day.",
    tag_best: "Bestseller", tag_new: "New",
    vol: "50 ml · parfum",
  },
};

/* ===== Product data (language-neutral + per-language notes/tags) ===== */
const PRODUCTS = [
  { id: "noir",   name: "Nuit Noir",     family: "oriental", tag: "best", price: 8900, c1: "#3a2b3f", c2: "#1c1420",
    notes: { uk: "Уд · чорна слива · ладан", en: "Oud · black plum · frankincense" } },
  { id: "figue",  name: "Figue Verte",   family: "fresh",    tag: "new",  price: 7400, c1: "#3f4a35", c2: "#1d2416",
    notes: { uk: "Інжир · роса · зелене листя", en: "Fig · dew · green leaves" } },
  { id: "rose",   name: "Rose Cendrée",  family: "floral",   tag: "",     price: 9600, c1: "#4a2f38", c2: "#24141a",
    notes: { uk: "Дамаська троянда · пачулі · дим", en: "Damask rose · patchouli · smoke" } },
  { id: "santal", name: "Santal Brûlé",  family: "woody",    tag: "",     price: 8200, c1: "#463526", c2: "#231a12",
    notes: { uk: "Сандал · кашемір · крем", en: "Sandalwood · cashmere · cream" } },
  { id: "ambre",  name: "Ambre Solaire", family: "oriental", tag: "",     price: 8700, c1: "#4d3a1f", c2: "#241a0d",
    notes: { uk: "Амбра · ваніль · бензоїн", en: "Amber · vanilla · benzoin" } },
  { id: "cedre",  name: "Cèdre Bleu",    family: "woody",    tag: "",     price: 7900, c1: "#2c3a44", c2: "#141d23",
    notes: { uk: "Кедр · ветивер · холодний мускус", en: "Cedar · vetiver · cold musk" } },
  { id: "neroli", name: "Néroli Blanc",  family: "floral",   tag: "",     price: 8300, c1: "#4a4230", c2: "#241f14",
    notes: { uk: "Неролі · квіти апельсина · мед", en: "Neroli · orange blossom · honey" } },
  { id: "marin",  name: "Sel Marin",     family: "fresh",    tag: "",     price: 7100, c1: "#26404a", c2: "#122026",
    notes: { uk: "Морська сіль · бергамот · мох", en: "Sea salt · bergamot · moss" } },
];

/* ===== Language state ===== */
const SUPPORTED = ["uk", "en"];
let lang =
  localStorage.getItem("elixir_lang") ||
  (navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "uk");
if (!SUPPORTED.includes(lang)) lang = "uk";

const t = (key) => (I18N[lang] && I18N[lang][key] != null ? I18N[lang][key] : key);
const price = (n) => n.toLocaleString(lang === "en" ? "en-US" : "uk-UA") + " ₴";

/* ===== Render products ===== */
const productsEl = $("#products");
let currentFilter = "all";

function renderProducts(filter = currentFilter) {
  currentFilter = filter;
  const list = PRODUCTS.filter((p) => filter === "all" || p.family === filter);
  productsEl.innerHTML = list
    .map((p) => {
      const tag = p.tag ? t(p.tag === "best" ? "tag_best" : "tag_new") : "";
      return `
    <article class="card" data-family="${p.family}">
      <div class="card-visual">
        ${tag ? `<span class="card-tag">${tag}</span>` : ""}
        <div class="bottle" style="background:linear-gradient(160deg, ${p.c1}, ${p.c2})"></div>
      </div>
      <div class="card-body">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-notes">${p.notes[lang]}</p>
        <span class="card-vol">${t("vol")}</span>
        <div class="card-foot">
          <span class="card-price">${price(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">${t("add_btn")}</button>
        </div>
      </div>
    </article>`;
    })
    .join("");
  $$(".card", productsEl).forEach((c, i) => setTimeout(() => c.classList.add("in"), 60 * i));
}

/* ===== Scent marquee (decorative, perfume names are language-neutral) ===== */
const marqueeTrack = $("#marqueeTrack");
if (marqueeTrack) {
  const seq = PRODUCTS.map(
    (p) => `<span class="marquee-name">${p.name}</span><span class="marquee-dot">✦</span>`
  ).join("");
  // Two identical halves so translateX(-50%) loops seamlessly
  marqueeTrack.innerHTML = seq + seq;
}

/* ===== 3D tilt on product cards (fine pointers only) ===== */
const canTilt = !reducedMotion && window.matchMedia("(pointer: fine)").matches;
if (canTilt) {
  const MAX_TILT = 5;
  productsEl.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card || !card.classList.contains("in")) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transition = "border-color 0.3s, box-shadow 0.35s";
    card.style.transform =
      `perspective(900px) translateY(-6px) rotateX(${(-py * MAX_TILT).toFixed(2)}deg) rotateY(${(px * MAX_TILT).toFixed(2)}deg)`;
  });
  productsEl.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".card");
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.transition = "";
    card.style.transform = "";
  });
}

/* ===== Filters ===== */
$("#filters").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  $$(".chip").forEach((c) => {
    c.classList.remove("is-active");
    c.setAttribute("aria-selected", "false");
  });
  chip.classList.add("is-active");
  chip.setAttribute("aria-selected", "true");
  renderProducts(chip.dataset.filter);
});

/* ===== Cart ===== */
const cart = new Map();
const cartCountEl = $("#cartCount");
const cartBodyEl = $("#cartBody");
const cartTotalEl = $("#cartTotal");

function saveCart() {
  localStorage.setItem("elixir_cart", JSON.stringify([...cart.entries()]));
}
function loadCart() {
  try {
    JSON.parse(localStorage.getItem("elixir_cart") || "[]").forEach(([id, qty]) => cart.set(id, qty));
  } catch (_) {}
}

const cartBtnEl = $("#cartBtn");
function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();
  saveCart();
  if (!reducedMotion) {
    cartBtnEl.classList.remove("bump");
    void cartBtnEl.offsetWidth; // restart the animation
    cartBtnEl.classList.add("bump");
  }
  const p = PRODUCTS.find((x) => x.id === id);
  showToast(t("toast_add").replace("%s", p.name));
}

function updateCart() {
  const count = [...cart.values()].reduce((a, b) => a + b, 0);
  cartCountEl.textContent = count;
  cartCountEl.classList.toggle("show", count > 0);

  if (cart.size === 0) {
    cartBodyEl.innerHTML = `<p class="cart-empty">${t("cart_empty")}</p>`;
    cartTotalEl.textContent = price(0);
    return;
  }

  let total = 0;
  cartBodyEl.innerHTML = [...cart.entries()]
    .map(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      total += p.price * qty;
      return `
      <div class="cart-item">
        <div class="cart-thumb" style="background:linear-gradient(160deg, ${p.c1}, ${p.c2})"></div>
        <div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-meta">${t("vol")}</div>
          <div class="qty">
            <button data-dec="${id}" aria-label="${t("qty_dec")}">−</button>
            <span>${qty}</span>
            <button data-inc="${id}" aria-label="${t("qty_inc")}">+</button>
          </div>
        </div>
        <div>
          <div class="cart-item-price">${price(p.price * qty)}</div>
          <button class="cart-remove" data-rm="${id}">${t("cart_remove")}</button>
        </div>
      </div>`;
    })
    .join("");
  cartTotalEl.textContent = price(total);
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    addToCart(add.dataset.add);
    add.classList.add("added");
    add.textContent = t("add_btn_done");
    setTimeout(() => {
      add.classList.remove("added");
      add.textContent = t("add_btn");
    }, 1200);
    return;
  }
  const inc = e.target.closest("[data-inc]");
  if (inc) { cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1); updateCart(); saveCart(); return; }
  const dec = e.target.closest("[data-dec]");
  if (dec) {
    const id = dec.dataset.dec;
    const q = cart.get(id) - 1;
    if (q <= 0) cart.delete(id); else cart.set(id, q);
    updateCart(); saveCart(); return;
  }
  const rm = e.target.closest("[data-rm]");
  if (rm) { cart.delete(rm.dataset.rm); updateCart(); saveCart(); return; }
});

/* ===== Cart drawer ===== */
const drawer = $("#cartDrawer");
const overlay = $("#drawerOverlay");

function openCart() {
  overlay.hidden = false;
  if (!reducedMotion) {
    cartBodyEl.classList.add("cascade");
    setTimeout(() => cartBodyEl.classList.remove("cascade"), 900);
  }
  requestAnimationFrame(() => {
    overlay.classList.add("show");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });
}
function closeCart() {
  overlay.classList.remove("show");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  setTimeout(() => (overlay.hidden = true), 300);
}
$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.size === 0) { showToast(t("checkout_empty")); return; }
  cart.clear(); updateCart(); saveCart();
  closeCart();
  showToast(t("checkout_ok"));
});

/* ===== Toast ===== */
let toastTimer;
const toastEl = $("#toast");
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ===== Language switch ===== */
function applyLang(l) {
  lang = SUPPORTED.includes(l) ? l : "uk";
  localStorage.setItem("elixir_lang", lang);
  document.documentElement.lang = lang;
  document.title = t("docTitle");
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("metaDesc"));

  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-placeholder]").forEach((el) => el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-i18n-title]").forEach((el) => el.setAttribute("title", t(el.dataset.i18nTitle)));

  $$(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

  renderProducts();
  updateCart();
}
$("#langSwitch").addEventListener("click", (e) => {
  const btn = e.target.closest(".lang-btn");
  if (btn) applyLang(btn.dataset.lang);
});

/* ===== Theme toggle ===== */
const root = document.documentElement;
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("elixir_theme");
if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;

function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
let themeAnimTimer;
themeToggle.addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  if (!reducedMotion) {
    root.classList.add("theme-anim");
    clearTimeout(themeAnimTimer);
    themeAnimTimer = setTimeout(() => root.classList.remove("theme-anim"), 450);
  }
  root.dataset.theme = next;
  localStorage.setItem("elixir_theme", next);
});

/* ===== Mobile menu ===== */
const nav = $("#nav");
const menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$(".nav-link").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

/* ===== Header scroll state, progress bar & back-to-top ===== */
const header = $("#siteHeader");
const progressEl = $("#scrollProgress");
const backTopEl = $("#backTop");
const heroInner = $(".hero-inner");
const onScroll = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressEl.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  backTopEl.classList.toggle("show", window.scrollY > 600);
  // Hero content drifts down and fades as you scroll past it
  if (!reducedMotion && window.scrollY < window.innerHeight) {
    heroInner.style.transform = `translateY(${(window.scrollY * 0.16).toFixed(1)}px)`;
    heroInner.style.opacity = Math.max(1 - window.scrollY / (window.innerHeight * 0.85), 0).toFixed(3);
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backTopEl.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
);

/* ===== Scrollspy — highlight the nav link of the section in view ===== */
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$(".nav-link").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
["hero", "collection", "about", "process", "contact"].forEach((id) => {
  const s = document.getElementById(id);
  if (s) spy.observe(s);
});

/* ===== Reveal on scroll ===== */
$$(".section-head, .about-copy, .about-media, .step, .contact-form, .contact-copy").forEach((el) =>
  el.classList.add("reveal")
);
/* Steps cascade in one after another */
$$(".step").forEach((el, i) => (el.style.transitionDelay = `${i * 110}ms`));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
        // Drop the stagger delay once revealed so hover transitions stay snappy
        if (en.target.style.transitionDelay)
          setTimeout(() => (en.target.style.transitionDelay = ""), 1000);
      }
    });
  },
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => io.observe(el));

/* ===== Hero stats count-up ===== */
function animateStats() {
  if (reducedMotion) return;
  $$(".hero-stats strong").forEach((el) => {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = +m[1];
    const suffix = m[2];
    const dur = 1300;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ===== Contact form ===== */
const form = $("#contactForm");
const note = $("#formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk) {
    note.textContent = t("form_err");
    note.className = "form-note err";
    return;
  }
  note.textContent = t("form_ok");
  note.className = "form-note ok";
  form.reset();
});

/* ===== Init ===== */
$("#year").textContent = new Date().getFullYear();
loadCart();
applyLang(lang); // sets all text, renders products, updates cart
setTimeout(animateStats, 750); // start counting as the stats fade in
