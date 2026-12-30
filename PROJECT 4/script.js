const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  $("#count").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  showCart();
}
function showCart() {
  if (!$("#cart")) return;
  $("#cart").innerHTML = cart.map((item, i) =>
    `<div class="row"><b>${item.name}</b><span>₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span><button data-remove="${i}">Remove</button></div>`
  ).join("") || '<p>Your cart is empty. <a href="products.html">Browse products</a></p>';
  $("#total").textContent = "Total: ₹" + cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function addToCart(data) {
  const found = cart.find(item => item.name === data.name);
  if (found) found.qty++;
  else cart.push({ name: data.name, price: Number(data.price), qty: 1 });
  saveCart();
  $("#toast").textContent = data.name + " added to cart";
  setTimeout(() => $("#toast").textContent = "", 2000);
}
function showDetails(card) {
  const d = card.dataset;
  $("#popup").innerHTML = `<img src="images/${d.id}.svg" alt="${d.name}"><h3>${d.name}</h3><p>${d.desc}</p><p><b>₹${d.price}</b></p><button class="close">Close</button>`;
  $("#popup").showModal();
}
document.addEventListener("click", e => {
  const t = e.target;
  if (t.matches(".add")) addToCart(t.closest(".card").dataset);
  if (t.matches(".view")) showDetails(t.closest(".card"));
  if (t.matches(".close")) $("#popup").close();
  if (t.dataset.remove) { cart.splice(Number(t.dataset.remove), 1); saveCart(); }
  if (t.id === "shop") $("#featured").scrollIntoView({ behavior: "smooth" });
});

let category = new URLSearchParams(location.search).get("cat") || "All";
function filterProducts() {
  const text = $("#search").value.toLowerCase();
  let shown = 0;
  $$(".card").forEach(card => {
    const match = card.dataset.name.toLowerCase().includes(text) &&
      (category === "All" || card.dataset.cat === category);
    card.hidden = !match;
    if (match) shown++;
  });
  $("#none").hidden = shown > 0;
}
if ($("#search")) {
  $("#search").addEventListener("input", filterProducts);
  $$("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
    category = btn.dataset.filter;
    filterProducts();
  }));
  filterProducts();
}

if ($("#contact")) {
  $("#contact").addEventListener("submit", e => {
    e.preventDefault();
    const empty = ["name", "email", "phone", "subject", "message"].some(id => !$("#" + id).value.trim());
    let msg = "Message sent. Thank you!";
    if (empty) msg = "Please fill in every field.";
    else if (!/^\S+@\S+\.\S+$/.test($("#email").value.trim())) msg = "Enter an email like name@example.com.";
    else e.target.reset();
    $("#status").textContent = msg;
  });
}

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("#theme").textContent = dark ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", dark ? "dark" : "light");
}
$("#theme").addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));
setTheme(localStorage.getItem("theme") === "dark");
saveCart();
