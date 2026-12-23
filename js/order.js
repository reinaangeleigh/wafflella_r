// Edit names, prices and pictures here
const products = [
  { id: 1, name: "Choco Strawberry",    price: 145, image: "choco-strawberry", desc: "Chocolate waffles, fresh strawberries and cream" },
  { id: 2, name: "Choco Caramel",       price: 130, image: "choco-caramel",    desc: "Chocolate waffles, caramel drizzle and cream" },
  { id: 3, name: "Original Choco Drip", price: 110, image: "original-choco",   desc: "Golden waffles, chocolate sauce and cream" },
  { id: 4, name: "Berry Caramel",       price: 155, image: "berry-caramel",    desc: "Golden waffles, raspberries, blueberries and caramel" }
];

const cart = {}; // { productId: quantity }
const $ = (id) => document.getElementById(id);

$("products").innerHTML = products.map(p => `
  <article class="card">
    <img src="assets/website-images/${p.image}.png" alt="${p.name} waffle">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <strong>₱${p.price}</strong>
    <button class="btn" data-add="${p.id}">Add to cart</button>
  </article>`).join("");

function showCart() {
  let total = 0, count = 0, rows = "";
  for (const p of products) {
    const qty = cart[p.id];
    if (!qty) continue;
    total += p.price * qty;
    count += qty;
    rows += `<li><span>${p.name}<br><small>₱${p.price * qty}</small></span>
      <span><button data-remove="${p.id}" aria-label="Remove one">−</button>
      ${qty}
      <button data-add="${p.id}" aria-label="Add one">+</button></span></li>`;
  }
  $("items").innerHTML = rows || "<li>Your cart is empty.</li>";
  $("total").textContent = "₱" + total;
  $("count").textContent = count;
}

document.addEventListener("click", (e) => {
  const { add, remove } = e.target.dataset;
  if (add) cart[add] = (cart[add] || 0) + 1;
  else if (remove) cart[remove]--;
  else return;
  $("message").textContent = "";
  showCart();
});

$("checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!Object.values(cart).some(q => q > 0)) {
    $("message").textContent = "Please add a waffle first.";
    return;
  }
  const name = e.target.customer.value;
  const total = $("total").textContent;
  $("message").textContent = `Thank you, ${name}! Your ${total} order is confirmed (demo).`;
  for (const id in cart) delete cart[id];
  e.target.reset();
  showCart();
});

showCart();
