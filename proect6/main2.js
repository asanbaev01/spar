let cartBtn2 = document.querySelector('.heart')
let cartModal2 = document.querySelector('#cartModal2')
let closeCart2 = document.querySelector('#closeCart2')
let cartItems2 = document.querySelector('#cartItems2')
let cartTotal2 = document.querySelector('#cartTotal2')

function clickIzb(event) {
  let index = Number(event.target.getAttribute('data-izb'))
  addCard2(index)
}

let cart2 = []

function addCard2(index){
    let secondPro = produc[index]
    cart2.push(secondPro)
    renderCart2()
} 

function renderCart2(){
  if(cart2.length === 0){
    cartItems2.innerHTML = '<p>Избранное пусто</p>'
    cartTotal2.innerHTML = '<p>0 som</p>'
    return
  }

  let count = 0
  cartItems2.innerHTML = cart2.map((el, index) => {
    count += el.price
    return `
      <div class="cart-item">
        <p>${el.title} - ${el.gr} gr</p>
        <button class="cart-btn" onclick="removeItem2(${index})">&times;</button>
      </div>
    `
  }).join('')
  cartTotal2.innerHTML = `<p>Итого: ${count} сом</p>`
}

function removeItem2(index) {
   cart2.splice(index, 1)
   renderCart2()
}

cartBtn2.addEventListener('click', () => {
  cartModal2.style.display = 'block'
})

closeCart2.addEventListener('click', () =>{
  cartModal2.style.display = 'none'
})

function removeItem2(index) {
   cart2.splice(index, 1)
   renderCart2()
}

loadCart();
renderCart();
