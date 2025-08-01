const apiUrl = 'https://www.omdbapi.com/';
let apiKey = "d85eed5";

let topMovies = document.getElementById('movies-container');
let searchInput = document.getElementById('searchMovie');
let searchBtn = document.getElementById("searchMovieButton");
let searchMovie = document.getElementById("displaySearchMovies");
let favoriteMovie = document.getElementById("favorite");

const TopMoviesList = [
    "The Godfather",
    "Inception",
    "The Dark Knight",
    "Pulp Fiction",
    "The Matrix"
];

async function callOmdbApi(params) {
    const url = `${apiUrl}?apiKey=${apiKey}&${params}`;
    const response = await fetch(url);
    return await response.json();
}

window.addEventListener("scroll", () => {
    const banner = document.getElementById("banner-container");
    const scrollY = window.scrollY;

    const fadeStart = 0;
    const fadeEnd = 300;
    const opacity = Math.max(1 - (scrollY - fadeStart) / (fadeEnd - fadeStart), 0);

    banner.style.opacity = opacity;
});

function TopMovies(movie) {
    let topMoviesHolder = document.createElement("div");
    topMoviesHolder.classList.add("movie");

    let movieTitle = document.createElement("h4");
    movieTitle.innerText = movie.Title;

    let moviePoster = document.createElement("img");
    moviePoster.setAttribute('src', movie.Poster);

    topMoviesHolder.append(movieTitle, moviePoster);
    topMovies.appendChild(topMoviesHolder);
}

async function loadTopMovies() {
    for (let title of TopMoviesList) {
        const movieData = await callOmdbApi(`t=${encodeURIComponent(title)}`);
        if (movieData.Response === "True") {
            TopMovies(movieData);
        } else {
            console.warn(`Film is not exist: ${title}`);
        }
    }
}

loadTopMovies();

searchBtn.addEventListener("click", function(event) {
    event.preventDefault();

    let searchInputvalue = searchInput.value.trim();
    searchInput.value = "";

    if (searchInputvalue === "") {
        alert("Please enter a movie");
        return;
    }

    const fullUrl = `${apiUrl}?s=${encodeURIComponent(searchInputvalue)}&apikey=${apiKey}`;

    fetch(fullUrl)
        .then(response => response.json())
        .then(function(movies) {
            if (movies.Response === "True") {
                displayMovies(movies.Search);
            } else {
                searchMovie.innerText = "Film not exist";
            }
        });
});

function displayMovies(movies) {
    searchMovie.innerHTML = "";

    movies.forEach(function(movie) {
        const movieDisplayHolder = document.createElement("a");
        movieDisplayHolder.href = "movie.html?id=" + movie.imdbID;

        let tileMovie = document.createElement("h3");
        tileMovie.innerText = movie.Title;

        let posterMovie = document.createElement("img");
        posterMovie.setAttribute('src', movie.Poster);
        posterMovie.classList.add("zoom-img");

        let iconWrapper = document.createElement("div");
        iconWrapper.classList.add("icon-wrapper");

        let favoriteIcon = document.createElement("span");
        favoriteIcon.innerHTML = "&#9825;";
        favoriteIcon.classList.add("favorite");

        let removeIcon = document.createElement("span");
        removeIcon.innerHTML = "&#10006;";
        removeIcon.classList.add("remove");

        iconWrapper.append(favoriteIcon, removeIcon);

        favoriteIcon.addEventListener("click", function(event) {
            event.preventDefault();
            favoriteIcon.innerHTML = "&#9829;";

            const favorite = {
                imdbID: movie.imdbID,
                Title: movie.Title,
                Poster: movie.Poster
            };

            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

            const alreadyExists = favorites.some(f => f.imdbID === favorite.imdbID);
            if (!alreadyExists) {
                favorites.push(favorite);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                alert(`${favorite.Title} has been added to favorites`);
            } else {
                alert(`${favorite.Title} is already in favorites`);
            }
        });

        removeIcon.addEventListener("click", function(event) {
            event.preventDefault();
            movieDisplayHolder.remove();
        });

        movieDisplayHolder.append(tileMovie, posterMovie, iconWrapper);
        searchMovie.append(movieDisplayHolder);
    });
}

favoriteMovie.addEventListener("click", function(event) {
    event.preventDefault();
    window.location.href = "myFavorite.html";
});
