
let block1 = document.querySelector('.block1')
let block2 = document.querySelector('.block2')
let btn = document.querySelector('#btn')
let btn1 = document.querySelector('#btn1')

function del () {
   block1.remove()
}

btn.addEventListener('click', del)

function del2 () {
   block2.remove()
}

btn1.addEventListener('click', del2)
