
let int = document.querySelector('input')
let btn = document.querySelector('button')

async function ssw (){
   let int2 = int.value
   if(!int2 ){
     alert('ведите название города')
   }
    else{
    let result = await bac (int2)
    renderCity(result)
   }
   int.value = ''
}
btn.addEventListener('click', ssw)

int.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    ssw();
  }
});

