const form = document.getElementById("form");
const search = document.getElementById("query");
const section = document.getElementById("section");

async function searchMovie(movieName) {
  const url = `https://api.tvmaze.com/search/shows?q=${movieName}`;
  const res = await fetch(url);
  const data = await res.json();

  section.innerHTML = ""; // clear previous results

  if (data.length > 0) {
    data.forEach(item => {
      const show = item.show;
      const div = document.createElement("div");
      div.classList.add("column");
      div.innerHTML = `
        <div class="card">
          <center>
            <img src="${show.image ? show.image.medium : '#'}" 
                 class="thumbnail" alt="${show.name}" />
          </center>
          <h3>${show.name}</h3>
          <p>Premiered: ${show.premiered ? show.premiered : 'N/A'}</p>
        </div>
      `;
      section.appendChild(div);
    });
  } else {
    section.innerHTML = `<h2>No shows found 😢</h2>`;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const movieName = search.value.trim();
  if (movieName) {
    searchMovie(movieName);
  }
});
