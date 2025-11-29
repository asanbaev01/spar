let weatherApp = document.querySelector('.weather-app')

function renderCity(data) {
    weatherApp.innerHTML = ''
    let weatherCard = document.createElement('div')
    weatherCard.classList.add('weather-card')
    let info = document.createElement('div')
    info.classList.add('info')
    let weatherIcon = document.createElement('div')
    weatherIcon.classList.add('weather-icon')

    let temp = Math.round(data.main.temp)
    let icon = gradus(temp)
    weatherIcon.innerHTML = `<img src="${icon}"/>`
     
    let h2 = `<h2> ${data.name} </h2>` 
    
    let tem = `<p class="tempratura">${temp} °C</p>`

    let clou = `<p class="description"> ${data.weather[0].description}</p>`

    let kmm = `<p class="spead"> ${data.wind.speed + ' km/h'}</p>`
    
    info.innerHTML = h2 + tem + clou + kmm
    
    weatherCard.append(info,weatherIcon)
    weatherApp.append(weatherCard)
}
