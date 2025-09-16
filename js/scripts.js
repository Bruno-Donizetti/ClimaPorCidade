// Variaveis e seleção de elementos
const apiKey = "a4016bdbb5d3be670f7d96d021758031";
const apiCountryURL = "https://flagcdn.com/w40/";

const cityInput = document.querySelector("#city-input"); 
const searchBtn = document.querySelector("#search");

const cityElement = document.getElementById("city");
const tempElement = document.querySelector("#temperature span");
const descElement = document.querySelector("#description");
const weatherElement = document.querySelector("#weather-icon");
const countryElement = document.querySelector("#country");
const humidityElement = document.querySelector("#humidity span");
const windElement = document.querySelector("#wind span");
const conteudo = document.getElementById("conteudo");

//Funções
//Busca os valores na api e 
const getWeatherData = async(city) => {
    const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`;

    const res = await fetch(apiWeatherURL);
    const data = await res.json();
    const pais = ""+data.sys.country;
    
    console.log(data);
    return data;
};

const showWeatherData = async (city) => {
    const data = await getWeatherData(city);

    cityElement.innerText = data.name;
    tempElement.innerText = parseInt(data.main.temp);
    let txtDescription = getDescription(data.weather[0].description);
    descElement.innerText = txtDescription;
    weatherElement.setAttribute("src", `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`);
    //bandeira
    let pais = ""+data.sys.country;
    pais = pais.toLowerCase();
    countryElement.setAttribute("src", apiCountryURL + `${pais}.webp`);
    humidityElement.innerText = `${data.main.humidity}%`;
    windElement.innerText = `${data.wind.speed}km/h`;
    
    //Mostrando os resultados
    conteudo.style.display = "block"
};

//Essa função serve para apenas deixar a primeira letra em maiuscula na descrição
function getDescription(texto) {
    //separando o texto
    let separado = texto.split("");
    //colocando a primeira letra em maiuscula
    separado[0] = separado[0].toUpperCase();
    //Juntando novamente o texto e retornando
    let novoTxt = "";
    for(let i = 0; i < separado.length; i++){
        novoTxt += separado[i];
    }

    return novoTxt;
}

//Eventos
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const city = cityInput.value;
    
    showWeatherData(city);
});

document.addEventListener("keypress", function enter(event) {
    const city = cityInput.value;
    if (event.key === "Enter") {
        showWeatherData(city);
    }
});