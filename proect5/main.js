let apiKey = "d17aafb39e06074ec4d9309c5647c5a6"
let url = "https://api.openweathermap.org/data/2.5/weather"


async function bac( city ) {
    try{
        const res = await fetch(`${url}?q=${city}&units=metric&lang=en&appid=${apiKey}`)
        if(!res.ok){
            alert('город не найден')
        }
        const data = res.json()
        return data
    }
    catch(error){
        console.log('ошибка при запросе данных');
        
    }
}


function gradus ( gr ){
    if( gr < 0 ){
         return './img/snow.svg'
    }

else if(gr >= 0 && gr < 20 ){
    return './img/rain.svg'
}
else{
    return './img/sunny(1).svg'
}
}
