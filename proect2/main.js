
let menuList = document.querySelector('#menuList')
let itemsCount = document.querySelector('#itemsCount')
let summa = document.querySelector('#summa')
let orderList = document.querySelector('#orderList')

function creteMenu(pro) {    // bac end данныйдын вёрскасы
    return `
      <div class="foodCard" onclick=" clickFood(event)" data-pro='${JSON.stringify(pro)}'>
                        <img src="${pro.img}" class="foodImg">
                             <div>
                                <div> ${pro.title} </div>
                                <div> ${pro.price} som  </div>
                             </div>
                    </div>
    `
}
function renderMenu(menu) {
    let items = []
    menu.map((el) => {
        items.push(creteMenu(el))
    })
    menuList.innerHTML = items.join('')
}
renderMenu(menuFood)


function clickFood(event) {
    let card = JSON.parse(event.currentTarget.dataset.pro)

    let index = food2.findIndex((el) => el.id === card.id)

    if (index == -1) {
        food2.push({ ...card, count: 1 })
    }
    else {
        food2[index].count++
        food2[index].price += card.price
    }
    renderList(food2)
    azai()
    kovo()

}

function createList(fut) {
    return `
     <li>
        <div> ${fut.title} </div>
        <div> ${fut.count} </div>
        <div> ${fut.price} </div>
        <div onclick="deleteFood(event)" data-order='${JSON.stringify(fut)}' class="clear"> X </div>
    </li>
    `
}


function renderList(top) {
    let items = []
    top.map((el) => {
        items.push(createList(el))
    })
    orderList.innerHTML = items.join('')
}

function azai() {
    summa.innerHTML = food2.reduce((el, { price }) => el + price, 0)
}

function kovo() {
    itemsCount.innerHTML = food2.reduce((el, { count }) => el + count, 0)
}

function deleteFood(event) {
    let item = JSON.parse(event.currentTarget.dataset.order)
    let index = food2.findIndex(el => el.id === item.id)

    if (index !== -1) {
        if (food2[index].count > 1) {
            food2[index].count--
            food2[index].price -= item.price / item.count
        } else {
            food2.splice(index, 1)
        }
    }

    renderList(food2)
    azai()
    kovo()
}
