let container = document.querySelector('.container')
function menulee (das){
   return `
        <div class="cour">
            <img src="${das.img}" alt="">
            <h4>${das.title}</h4>
        </div>
   `
}

function renderlee (menu) {
    let itemss = []
    menu.map((el) =>{
        itemss.push(menulee(el))
    })
    container.innerHTML = itemss.join('')
}
renderlee(menukaa)
