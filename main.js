console.log("Connected");

const API_TOKEN = "";

const headerOptions = {
  accept: "application/json",
  Authorization: `Bearer ${API_TOKEN}`,
};

function getGenresList() {
  fetch("https://api.themoviedb.org/3/genre/movie/list?language=en", {
    method: "GET",
    headers: headerOptions,
  })
    .then((res) => {
      console.log(res);
      res.json().then((data) => {
        console.log(data);
        if (!res.ok) {
          alert(data.status_message);
          return;
        }
        renderGenresBtns(data.genres);
      });
    })
    .catch((err) => {
      console.log(err);
    });
}

// Render Genres Btns into Header List
function renderGenresBtns(genresArray) {
  const genresContainerEl = document.getElementById("genresList");
  for (let i = 0; i < genresArray.length; i++) {
    genresContainerEl.innerHTML =
      genresContainerEl.innerHTML +
      `<button><a href="./genres-movies.html?gid=${genresArray[i].id}&gname=${genresArray[i].name}">${genresArray[i].name}</a></button>`;
  }
}

function updatePageTitle(title) {
  const headTitleEl = document.querySelector("title");
  headTitleEl.innerText = title;
}

window.addEventListener("load", () => {
  getGenresList();
});
