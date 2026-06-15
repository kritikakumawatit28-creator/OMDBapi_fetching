let movie = document.getElementById("movie")
let submit = document.getElementById("Btn")
let rating = document.getElementById("Rating")
let year = document.getElementById("Year")
let plot = document.getElementById("Plot")
let poster = document.getElementById("poster")

submit.addEventListener("click", () => {
    let OMDBApi = `https://www.omdbapi.com/?t=${movie.value}&apikey=a514b1b`
    fetch(OMDBApi)
    .then(rawData => rawData.json())
    .then(response => {
        rating.innerText = response.imdbRating
        year.innerText = response.Year
        plot.innerText = response.Plot
        poster.innerHTML=`<img src="${response.Poster}" width="333">`
    })

    
   

})