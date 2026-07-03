/* ===== Product data ===== */
const PRODUCTS = [
  { id: "noir",   name: "Nuit Noir",     family: "oriental", notes: "Уд · чёрная слива · ладан",        vol: "50 мл · parfum",  price: 8900,  tag: "Бестселлер", c1: "#3a2b3f", c2: "#1c1420" },
  { id: "figue",  name: "Figue Verte",   family: "fresh",    notes: "Инжир · роса · зелёные листья",     vol: "50 мл · parfum",  price: 7400,  tag: "Новинка",    c1: "#3f4a35", c2: "#1d2416" },
  { id: "rose",   name: "Rose Cendrée",  family: "floral",   notes: "Дамасская роза · пачули · дым",     vol: "50 мл · parfum",  price: 9600,  tag: "",           c1: "#4a2f38", c2: "#24141a" },
  { id: "santal", name: "Santal Brûlé",  family: "woody",    notes: "Сандал · кашемир · крем",           vol: "50 мл · parfum",  price: 8200,  tag: "",           c1: "#463526", c2: "#231a12" },
  { id: "ambre",  name: "Ambre Solaire", family: "oriental", notes: "Амбра · ваниль · бензоин",          vol: "50 мл · parfum",  price: 8700,  tag: "",           c1: "#4d3a1f", c2: "#241a0d" },
  { id: "cedre",  name: "Cèdre Bleu",    family: "woody",    notes: "Кедр · ветивер · холодный мускус",  vol: "50 мл · parfum",  price: 7900,  tag: "",           c1: "#2c3a44", c2: "#141d23" },
  { id: "neroli", name: "Néroli Blanc",  family: "floral",   notes: "Нероли · апельсиновый цвет · мёд",  vol: "50 мл · parfum",  price: 8300,  tag: "",           c1: "#4a4230", c2: "#241f14" },
  { id: "marin",  name: "Sel Marin",     family: "fresh",    notes: "Морская соль · бергамот · мох",     vol: "50 мл · parfum",  price: 7100,  tag: "",           c1: "#26404a", c2: "#122026" },
];

const RUB = (n) => n.toLocaleString("ru-RU") + " ₽";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ===== Render products ===== */
const productsEl = $("#products");

function bottleSVG(p) {
  return `<div class="bottle" style="background:linear-gradient(160deg, ${p.c1}, ${p.c2})"></div>`;
}

function renderProducts(filter = "all") {
  const list = PRODUCTS.filter((p) => filter === "all" || p.family === filter);
  productsEl.innerHTML = list
    .map(
      (p) => `
    <article class="card" data-family="${p.family}">
      <div class="card-visual">
        ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
        ${bottleSVG(p)}
      </div>
      <div class="card-body">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-notes">${p.notes}</p>
        <span class="card-vol">${p.vol}</span>
        <div class="card-foot">
          <span class="card-price">${RUB(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">В корзину</button>
        </div>
      </div>
    </article>`
    )
    .join("");
  // stagger reveal
  $$(".card", productsEl).forEach((c, i) => {
    setTimeout(() => c.classList.add("in"), 60 * i);
  });
}
renderProducts();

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
    const raw = JSON.parse(localStorage.getItem("elixir_cart") || "[]");
    raw.forEach(([id, qty]) => cart.set(id, qty));
  } catch (_) {}
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();
  saveCart();
  const p = PRODUCTS.find((x) => x.id === id);
  showToast(`«${p.name}» добавлен в корзину`);
}

function updateCart() {
  const count = [...cart.values()].reduce((a, b) => a + b, 0);
  cartCountEl.textContent = count;
  cartCountEl.classList.toggle("show", count > 0);

  if (cart.size === 0) {
    cartBodyEl.innerHTML = `<p class="cart-empty">Корзина пуста.<br />Выберите аромат из коллекции.</p>`;
    cartTotalEl.textContent = RUB(0);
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
          <div class="cart-item-meta">${p.vol}</div>
          <div class="qty">
            <button data-dec="${id}" aria-label="Уменьшить">−</button>
            <span>${qty}</span>
            <button data-inc="${id}" aria-label="Увеличить">+</button>
          </div>
        </div>
        <div>
          <div class="cart-item-price">${RUB(p.price * qty)}</div>
          <button class="cart-remove" data-rm="${id}">Убрать</button>
        </div>
      </div>`;
    })
    .join("");
  cartTotalEl.textContent = RUB(total);
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    addToCart(add.dataset.add);
    add.classList.add("added");
    add.textContent = "Добавлено ✓";
    setTimeout(() => {
      add.classList.remove("added");
      add.textContent = "В корзину";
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
  if (cart.size === 0) { showToast("Корзина пуста"); return; }
  cart.clear(); updateCart(); saveCart();
  closeCart();
  showToast("Спасибо! Мы свяжемся с вами для оформления.");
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

/* ===== Header scroll state ===== */
const header = $("#siteHeader");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== Reveal on scroll ===== */
$$(".section-head, .about-copy, .about-media, .step, .contact-form, .contact-copy").forEach((el) =>
  el.classList.add("reveal")
);
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  },
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => io.observe(el));

/* ===== Contact form ===== */
const form = $("#contactForm");
const note = $("#formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk) {
    note.textContent = "Укажите имя и корректный e-mail.";
    note.className = "form-note err";
    return;
  }
  note.textContent = "Заявка отправлена! Мы напишем вам в течение дня.";
  note.className = "form-note ok";
  form.reset();
});

/* ===== Init ===== */
$("#year").textContent = new Date().getFullYear();
loadCart();
updateCart();
