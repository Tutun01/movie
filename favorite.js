const favorite = document.getElementById("favoriteMovies");
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if (favorites.length === 0) {
    favorite.innerHTML = "<p>You do not have any favorite movies.</p>";
} else {
    favorites.forEach(favoriteMovie);
}

function favoriteMovie(movie) {
    const movieHolder = document.createElement("div");
    const title = document.createElement("h3");
    const poster = document.createElement("img");
    const icon = document.createElement("div");
    const removeIcon = document.createElement("span");

    title.innerText = movie.Title;

    poster.src = movie.Poster;
    poster.alt = movie.Title;
    poster.classList.add("favoritePoster");

    removeIcon.innerHTML = "&#10006;";
    removeIcon.classList.add("remove");

    removeIcon.addEventListener("click", (event) => {
        event.preventDefault();

        const currentFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
        const updatedFavorites = currentFavorites.filter(f => f.imdbID !== movie.imdbID);
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
        movieHolder.remove();

        if (updatedFavorites.length === 0) {
            favorite.innerHTML = "<p>You do not have any favorite movies.</p>";
        }
    });

    icon.append(removeIcon);
    movieHolder.append(title, poster, icon);
    favorite.append(movieHolder);
}
