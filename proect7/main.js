let post = document.querySelector('#post')
let blockCards = document.querySelector('#blockCards')

function createData (post){
    let card = document.createElement('div')
    card.classList = 'card'
    card.innerHTML = `
    <h3> ${post.title}</h3>
    <p>${post.body}</p>
    <button class="deleteBtn">delete</buttton>
    `
    blockCards.append(card)

    function deletData(){
     fetch( `https://jsonplaceholder.typicode.com/posts/${post.id}`, {
        method: 'DELETE'
     })
     .then(() =>{
        card.remove()
     })
     .catch((err) => console.error(err))
     
} 
card.querySelector('.deleteBtn').addEventListener('click', deletData)
}

// get запрос колдонгон болобуз

fetch ('https://jsonplaceholder.typicode.com/posts?_limit=2')
.then((res )=> res.json())
.then((result) => result.forEach(createData))
.catch((err) => console.error(err))

// post запрос 

post.addEventListener( 'submit', (e) =>{
    e.preventDefault()
    let title = document.querySelector('#title').value
    let body = document.querySelector('#body').value

    fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {'Content-Type' : 'application/json'},
    body: JSON.stringify({title, body, userId: 1})
    })

    .then((res) => res.json())
    .then((post) => {
        createData(post)
        post.reset()
    })
   .catch((err) => console.error(err));
})
