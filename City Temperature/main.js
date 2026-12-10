const form = document.querySelector('.form-js')
const messageDiv = document.querySelector('.message-js')
const regionNames = new Intl.DisplayNames(["en"], {
    type: "region"
})

form.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData = new FormData(form)
    const city = formData.get('city')
    getTempData(city)
})

function getTempData(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=e4f8c3f62bac28a98ade61343296b3ad`;
    fetch(url)
    .then((response) => {
        if(!response.ok){
            error()
        }
        return response.json()
    })
    .then((data) => showTemp(data))
}

function showTemp(data){
    const city = data.name
    const country = regionNames.of(data.sys.country)
    const temperature = data.main.temp
    messageDiv.innerHTML = `
        <h2>City: ${city}, ${country}</h2>
        <h2>Temperature (in Celsius): ${temperature}</h2>
    `
}

function error(){
    messageDiv.innerHTML = '<h2 class="red">Error: City not found.</h2>'
}