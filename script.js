let products = [];
let currentPage = 1;
const productsPerPage = 6;
let cart = [];

fetch('productos.csv')
  .then(response => response.text())
  .then(data => {
    const rows = data.split('\n').slice(1);
    products = rows.map(row => {
      const cols = row.split(',');
      return {
        codigo: cols[0],
        name: cols[1],
        imageUrl: cols[2],
        price: parseFloat(cols[3]),
        sale: cols[4] === "true",
        salePrice: parseFloat(cols[5])
      };
    });
    renderProducts();
  });

function renderProducts() {
  const start = (currentPage - 1) * productsPerPage;
  const end = start + productsPerPage;
  const pageProducts = products.slice(start, end);

  const container = document.getElementById("products");
  container.innerHTML = "";

  pageProducts.forEach(product => {
    container.innerHTML += `
      <div class="product">
        <img src="${product.imageUrl}">
        <h3>${product.name}</h3>
        ${product.sale 
          ? `<p class="sale">₡${product.price}</p>
             <p class="price">₡${product.salePrice}</p>`
          : `<p class="price">₡${product.price}</p>`}
        <button onclick='addToCart(${JSON.stringify(product)})'>
          Agregar
        </button>
      </div>
    `;
  });

  document.getElementById("page-number").innerText = 
    `Página ${currentPage} de ${Math.ceil(products.length / productsPerPage)}`;
}

function nextPage() {
  if (currentPage < Math.ceil(products.length / productsPerPage)) {
    currentPage++;
    renderProducts();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
}

function addToCart(product) {
  cart.push(product);
  document.getElementById("cart-count").innerText = cart.length;
  renderCart();
}

function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  cartContainer.innerHTML = "";
  cart.forEach(item => {
    cartContainer.innerHTML += `<p>${item.name}</p>`;
  });
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("hidden");
}

function sendWhatsApp() {
  let message = "Hola, quiero pedir:%0A";
  cart.forEach(item => {
    message += `- ${item.name}%0A`;
  });

  const phone = "506XXXXXXXX"; // tu numero
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}