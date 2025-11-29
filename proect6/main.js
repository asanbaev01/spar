let pro = document.querySelector('.pro')
let cartBtn = document.querySelector('#cartBtn')
let cartModal = document.querySelector('#cartModal')
let closeCart = document.querySelector('#closeCart')
let cartItems = document.querySelector('#cartItems')
let cartTotal = document.querySelector('#cartTotal')

function cretB (bac , index){
   return `
        <div class="pro-card">
          <img src="${bac.img}" class="pro-img" />
          <p class="pro-title">${bac.title}</p>
          <span class="pro-price"> ${bac.price} </span>
          <span class="pro-gramm"> ${bac.gr} </span>
          <button class="pro-btn" data-index='${index}' onclick="clickPro(event)">В корзину</button>
           <button class="pro-btn" data-izb='${index}' onclick="clickIzb(event)">Избранное</button>
        </div>
   `
}

function renderlee(menu){
  let itemss = []
     menu.map((el, index) => {
      itemss.push(cretB(el, index))
     })
     pro.innerHTML = itemss.join( '' )
}
renderlee(produc)

function clickPro(event) {
  let index = Number(event.target.getAttribute('data-index'))
  addCard(index)
}


let cartCount = document.createElement('span');
cartCount.classList.add('cart-count');
let refNode = document.querySelector('#cartBtn');
if (refNode) refNode.after(cartCount);
cartCount.innerText = '0';


let cart = [];

let favourites = []; 

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }

function loadCart() {
  let saved = localStorage.getItem('cart');
  if (saved) cart = JSON.parse(saved);
}

function saveFav() { localStorage.setItem('favourites', JSON.stringify(favourites)); }

function loadFav() {
  let saved = localStorage.getItem('favourites');
  if (saved) favourites = JSON.parse(saved);
}


function addCard(index) {
  let secondPro = produc[index];
  cart.push(secondPro);
  saveCart();             
  renderCart();
}



function renderCart() {
  loadCart(); 
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Корзина пусто</p>';
    cartTotal.innerHTML = '<p>0 som</p>';
    cartCount.innerText = '0';     
    return;
  }

  let count = 0;
  cartItems.innerHTML = cart.map((el, index) => {
    count += el.price;
    return `
      <div class="cart-item">
        <p>${el.title} - ${el.price} som, ${el.gr} gr</p>
        <button class="cart-btn" onclick="removeItem(${index})">&times;</button>
      </div>
    `;
  }).join('');  

  cartTotal.innerHTML = `<p>Итого: ${count} сом</p>`;
  cartCount.innerText = cart.length;   
}

cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block'
})

closeCart.addEventListener('click', () =>{
  cartModal.style.display = 'none'
})

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();             
  renderCart();
}
