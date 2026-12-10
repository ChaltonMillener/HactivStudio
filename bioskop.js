// ==== array of object untuk testing ====

// const movies = [
//   {
//     name: "THE HUNGER GAMES SUNRISE ON THE REAPING",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26HGSR.jpg",
//     rating: 4,
//     tag: "now-playing",
//     bioskop: ["PIM", "CP"],
//   },
//   {
//     name: "GODZILLA MINUS ZERO",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26GMZO.jpg",
//     rating: 3,
//     tag: "now-playing",
//     bioskop: ["PIM", "Sency"],
//   },
//   {
//     name: "BABY SHARK CHRISTMAS SPECIAL THE SANTA CONTEST",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26BSCS.jpg",
//     rating: 5,
//     tag: "now-playing",
//     bioskop: ["CP", "Sency"],
//   },
//   {
//     name: "AVENGERS DOOMSDAY",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26ADOY.jpg",
//     tag: "coming-soon",
//   },
//   {
//     name: "DUNE PART THREE",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26DPTE.jpg",
//     tag: "coming-soon",
//   },
//   {
//     name: "DESEMBER JANI",
//     link: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/16DJAI.jpg",
//     tag: "coming-soon",
//   },
// ];

// let cinemaList = {
//   PIM: {
//     name: "PIM",
//     reName: "Pondok Indah Mall",
//     image:
//       "https://awsimages.detik.net.id/community/media/visual/2021/02/04/dev-pondok-indah-mall-bertabur-acara-seru-saat-liburan-sekolah.jpeg?w=1200",
//   },
//   CP: {
//     name: "CP",
//     reName: "Central Park",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/5/59/Central_Park_Mall_Jakarta.jpg",
//   },
//   Sency: {
//     name: "Sency",
//     reName: "Senayan City",
//     image:
//       "https://media-cdn.tripadvisor.com/media/photo-s/04/59/52/26/senayan-city-mall.jpg",
//   },
// };

// Function menampilkan rating dengan bintang
function displayRating(rating) {
  let bintang = "";

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      bintang += "★";
    } else {
      bintang += "☆";
    }
  }

  return bintang;
}

// Dummy testing
// let filmTerpilih = movies[2];

// ==== real testing dari homePage ====
let filmTerpilih = JSON.parse(localStorage.getItem("chosenFilm") || "null");

// Function display bioskop
function display(film) {
  let result = [];

  if (!film || !film.bioskop) {
    alert("Film tidak tersedia");
    return result;
  }

  for (let cinema of film.bioskop) {
    if (cinemaList[cinema]) {
      result.push(cinemaList[cinema]);
    }
  }

  return result;
}

// Function ChosenCinema
function chosenCinema(film, cinema) {
  if (!film) {
    alert("Film tidak ditemukan!");
    return;
  }

  if (film.tag !== "now-playing") {
    alert("Film belum tersedia untuk pemesanan!");
    return;
  }

  let selectedCinema = cinemaList[cinema];

  if (!selectedCinema) {
    alert("Bioskop tidak ditemukan!");
    return;
  }

  if (!film.bioskop || !film.bioskop.includes(cinema)) {
    alert("Bioskop tidak tersedia untuk film ini!");
    return;
  }

  // Menambahkan bioskop yang dipilih ke object film
  film.chosenCinema = selectedCinema.reName;

  // Menyimpan kembali object film ke localStorage
  localStorage.setItem("chosenFilm", JSON.stringify(film));

  console.log("Bioskop berhasil dipilih!");
  console.log(film);

  window.location.href = "seating.html";

  return film;
}

// Function back to Homepage
function kembali() {
  window.location.href = "homePage.html";
}

let movieContainer = document.getElementById("movieContainer");
let cinemaContainer = document.getElementById("cinemaContainer");

if (!filmTerpilih) {
  alert("Silakan pilih film terlebih dahulu!");
  window.location.href = "homePage.html";
} else {
  // Menampilkan film terpilih
  movieContainer.innerHTML = `
    <img src="${filmTerpilih.link}" alt="${filmTerpilih.name}" />

    <div>
      <h3>${filmTerpilih.name}</h3>
      <p class="rating">${displayRating(filmTerpilih.rating)}</p>
      <p class="movie-status">${filmTerpilih.tag}</p>
    </div>
  `;

  // Menampilkan daftar bioskop
  let cinemas = display(filmTerpilih);

  for (let cinema of cinemas) {
    cinemaContainer.innerHTML += `
      <div class="cinema-card">
      <img src="${cinema.image}" alt="${cinema.reName}">
        <h3>${cinema.reName}</h3>

        <button onclick="chosenCinema(filmTerpilih, '${cinema.name}')">
          Pilih Bioskop
        </button>
      </div>
    `;
  }
}
