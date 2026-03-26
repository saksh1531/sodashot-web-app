let cart = [];
let total = 0;

/* ✅ Add Item */
function addItem(name, price, card) {
  let item = cart.find((x) => x.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  // ✅ Mark Button Added
  card.classList.add("added");
  card.querySelector(".addBtn").innerText = "Added ✅";

  renderCart();
}

/* ✅ Qty Change */
function changeQty(index, val) {
  cart[index].qty += val;

  if (cart[index].qty <= 0) {
    resetButton(cart[index].name);
    cart.splice(index, 1);
  }

  renderCart();
}

/* ✅ Remove */
function removeItem(index) {
  resetButton(cart[index].name);
  cart.splice(index, 1);
  renderCart();
}

/* ✅ Reset Button */
function resetButton(name) {
  document.querySelectorAll(".card").forEach((card) => {
    if (card.innerText.includes(name)) {
      card.classList.remove("added");
      card.querySelector(".addBtn").innerText = "Add";
    }
  });
}

/* ✅ Render Cart */
function renderCart() {
  let list = document.getElementById("orderList");
  list.innerHTML = "";
  total = 0;

  cart.forEach((item, i) => {
    total += item.qty * item.price;

    list.innerHTML += `
      <li>
        ${item.name} × ${item.qty}
        <button class="qtyBtn" onclick="changeQty(${i},1)">➕</button>
        <button class="qtyBtn" onclick="changeQty(${i},-1)">➖</button>
        <button class="qtyBtn" onclick="removeItem(${i})">❌</button>
      </li>`;
  });

  document.getElementById("total").innerText = "Total ₹" + total;
}

/* ✅ WhatsApp Order */
function sendWhatsApp() {
  if (!cart.length) return alert("Add items first!");

  let customer = document.getElementById("custName").value.trim();
  if (!customer) return alert("Enter your name!");

  let msg = `🥤 TheSodaShot Order%0A👤 Name: ${customer}%0A%0A`;

  cart.forEach((item) => {
    msg += `✅ ${item.name} × ${item.qty} = ₹${item.qty * item.price}%0A`;
  });

  msg += `%0ATotal: ₹${total}%0APickup at Counter ✅`;

  window.open("https://wa.me/919370207754?text=" + msg);

  setTimeout(() => {
    document.getElementById("reviewPopup").style.display = "block";
  }, 4000);
}

/* Popup */
function openReview() {
  window.open(
    "https://www.google.com/maps/search/?api=1&query=TheSodaShot.com+Pune",
  );
}

function closePopup() {
  document.getElementById("reviewPopup").style.display = "none";
}

/* Language Toggle */
let lang = "en";
function toggleLang() {
  lang = lang === "en" ? "mr" : "en";
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.innerText = el.dataset[lang];
  });
}
