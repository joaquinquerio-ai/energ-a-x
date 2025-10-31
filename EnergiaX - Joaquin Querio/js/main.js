
// EnergíaX - main.js (v2)
// product dataset
const PRODUCTS = [
  {id:1, title:'Energy Ice', price:1200, img:'assets/img/Energy Ice.jpg'},
  {id:2, title:'Hammer', price:1300, img:'assets/img/hammer.webp'},
  {id:3, title:'Hyper Energy', price:1250, img:'assets/img/hype energy.jpg'},
  {id:4, title:'Monster negra', price:300, img:'assets/img/monster negra.jpg'},
  {id:5, title:'Predator Energy', price:250, img:'assets/img/predator energy.webp'},
  {id:6, title:'Rockstar Energy', price:330, img:'assets/img/rockstar energy.png'}
];


// helper: determine base path (root vs /pages)
function getBase(){ return window.location.pathname.includes('/pages/') ? '..' : '.'; }
const base = getBase();

// Mini cart state (localStorage)
function getCart(){ return JSON.parse(localStorage.getItem('cart')||'[]'); }
function saveCart(cart){ localStorage.setItem('cart', JSON.stringify(cart)); updateCartUI(); }
function addToCart(id){ const p = PRODUCTS.find(x=>x.id===id); if(!p){ alert('Producto no encontrado'); return; } let cart = getCart(); const it = cart.find(i=>i.id===id); if(it) it.qty++; else cart.push({id:p.id,title:p.title,price:p.price,qty:1}); saveCart(cart); alert(p.title+' agregado al carrito'); }
function removeFromCart(id){ let cart=getCart(); cart = cart.filter(i=>i.id!==id); saveCart(cart); }
function clearCart(){ localStorage.removeItem('cart'); updateCartUI(); }

// Updates cart icon and dropdown content
function updateCartUI(){
  const cart = getCart();
  const count = cart.reduce((s,i)=>s+i.qty,0);
  const badge = document.getElementById('cart-count'); if(badge) badge.innerText = count;
  const dropdown = document.getElementById('cart-dropdown'); if(!dropdown) return;
  if(cart.length===0){ dropdown.innerHTML = '<div class="px-3 py-2">Carrito vacío</div>'; return; }
  let html = '<div class="px-2 py-2">';
  let total=0;
  cart.forEach(i=>{ html+=`<div class="d-flex justify-content-between align-items-center mb-2"><div>${i.title} x${i.qty}</div><div>$${i.price*i.qty}</div></div>`; total+=i.price*i.qty; });
  html += `<hr><div class="d-flex justify-content-between align-items-center"><strong>Total:</strong><strong>$${total}</strong></div>`;
  html += `<div class="mt-2"><button class="btn btn-sm btn-primary w-100" onclick="checkout()">Pagar (simulado)</button></div>`;
  html += `<div class="mt-2"><button class="btn btn-sm btn-secondary w-100" onclick="clearCart()">Vaciar carrito</button></div>`;
  html += '</div>';
  dropdown.innerHTML = html;
}

// Checkout flow with confirm + prompt for name
function checkout(){ const cart = getCart(); if(cart.length===0){ alert('El carrito está vacío'); return; } let summary = 'Resumen:\\n'; let total=0; cart.forEach(i=>{ summary+= `${i.title} x${i.qty} - $${i.price*i.qty}\\n`; total+=i.price*i.qty; }); summary += `\\nTotal: $${total}`; if(confirm(summary + '\\n\\n¿Desea simular el pago?')){ const name = prompt('Ingrese su nombre para la compra:'); if(name){ clearCart(); alert('Gracias '+name+'! Pago simulado.'); } else { alert('Compra cancelada: se requiere nombre.'); } } }

// Render product cards into container id 'catalog' or 'featured'
function renderProducts(list=PRODUCTS){
  const container = document.getElementById('catalog') || document.getElementById('featured');
  if(!container) return;
  container.innerHTML='';
  list.forEach(p=>{
    const col = document.createElement('div'); col.className='col-12 col-sm-6 col-md-4';
    col.innerHTML = `
      <div class="card h-100">
        <img src="${base}/${p.img}" class="card-img-top product-img" alt="${p.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.title}</h5>
          <p class="card-text">Energizante sabor único. Ideal para estudiar y jugar.</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <strong>$${p.price}</strong>
            <div>
              <button class="btn btn-sm btn-outline-light me-2" onclick="openProduct(${p.id})">Ver</button>
              <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Agregar</button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Simple product "ver" - opens modal-like alert (or could be page)
function openProduct(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  alert(p.title + '\\nPrecio: $' + p.price + '\\nDescripción: Bebida energética.');
}

// Search filter (by title)
function filterProducts(term){
  term = term.trim().toLowerCase();
  if(!term) { renderProducts(); return; }
  const filtered = PRODUCTS.filter(p => p.title.toLowerCase().includes(term));
  renderProducts(filtered);
}

// Only show welcome prompt on index page
function showWelcomeIfIndex(){
  const path = window.location.pathname;
  const isIndex = path.endsWith('/') || path.endsWith('/index.html') || (path.endsWith('.html') && !path.includes('/pages/'));
  if(isIndex){
    const nombre = prompt('¡Bienvenido a EnergíaX! ¿Cómo te llamás?');
    
    if(nombre){
      // Caso especial para la palabra clave
      if(nombre.toLowerCase() === 'berni'){
        alert('¡Hola Berni! Has desbloqueado el acceso secreto ⚡');
        window.location.href = 'pages/admin.html'; // Redirige a la página secreta
      } else {
        alert('Hola ' + nombre + ', gracias por visitarnos ⚡');
      }
    } else {
      alert('¡Bienvenido a EnergíaX!');
    }
  }
}




// Init on DOMContentLoaded
window.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  updateCartUI();
  // attach search input if present
  const search = document.getElementById('product-search');
  if(search){ search.addEventListener('input', e=>filterProducts(e.target.value)); }
  // show welcome on index only
  showWelcomeIfIndex();
});
