    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("id");

    const apiUrl = 'https://www.omdbapi.com/?apiKey=d85eed5&i='+id;

    const response = await fetch(apiUrl);
    const data = await response.json();

    document.title = data.Title;

    const movieHolder = document.getElementById('movieHolder');
    const movieTitle = document.getElementById('movieTitle');

    const titleMovie = document.createElement("h3");
    titleMovie.innerText = data.Title;

    movieTitle.append(titleMovie);

    const trailerApiUrl = "https://imdb.iamidiotareyoutoo.com/media/"+id;
    document.getElementById('trailer').setAttribute('src', trailerApiUrl);

    if(data.Type === "movie" || data.Type === "series"){
        movieInfo()
    } else {
        alert("The selected item is not a movie.")
    }


    function movieInfo(){
    const type = document.createElement("p");
    type.innerText = `Type: ${data.Type}`;
    type.classList.add("text-content");

    const genre = document.createElement("p");
    genre.innerText = `Genre: ${data.Genre}`;
    genre.classList.add("text-content");

    const actor = document.createElement("p");
    actor.innerText = `Actors: ${data.Actors}`;
    actor.classList.add("text-content");

    const lang = document.createElement("p");
    lang.innerText = `Language: ${data.Language}`;
    lang.classList.add("text-content");


        movieHolder.append(type, genre, actor, lang);
    }