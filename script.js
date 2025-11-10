
document.getElementById('searchButton').addEventListener('click',
    buscarPelicula
)
let api_key='9987db772bcaa6fa49a7c76b861df7a9'

let url= 'https://api.themoviedb.org/3/search/movie?query='

let urlImg='https://image.tmdb.org/t/p/w500'

let resultContenedor=document.getElementById('results')

function buscarPelicula(){
    let peliInput=document.getElementById('searchInput').value
    resultContenedor.innerHTML='Cargando...'

    fetch(`${url}${peliInput}&api_key=${api_key}`)
        .then(data => data.json())
        .then(data => mostrarPeliculas(data.results))
}
function mostrarPeliculas(pelis){
    
    resultContenedor.innerHTML=''

    if(pelis.lenght===0){
        resultContenedor.innerHTML='<p> No se encontraron resultados de la pelicula</p>'
        return
    }

    pelis.forEach(pelis =>{
        let peliDiv=document.createElement('div')
        peliDiv.classList.add('movie')

        let titulo=document.createElement('h2')
        titulo.textContent=pelis.title

        let fechaLanzamiento=document.createElement('p')
        fechaLanzamiento.textContent='La fecha de lanzamiento fue: ' + pelis.release_date
        
        let descripcion=document.createElement('p')
        descripcion.textContent=pelis.overview

        let posterPath=urlImg+pelis.poster_path
        let poster=document.createElement('img')
        poster.src=posterPath

        peliDiv.appendChild(poster)
        peliDiv.appendChild(titulo)
        peliDiv.appendChild(fechaLanzamiento)
        peliDiv.appendChild(descripcion)
        // peliDiv.appendChild(poster)

        resultContenedor.appendChild(peliDiv)

    })
}
