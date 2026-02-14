const container = document.getElementById("movies-container");

function displayMovies() {
  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${movie.poster}" alt="Affiche de ${movie.title}" />
      <div class="content">
        <h3>${movie.title}</h3>
        <p>${movie.overview}</p>
        <div class="rating">⭐ ${movie.rating}</div>
      </div>
    `;

    container.appendChild(card);
  });
}

displayMovies();
