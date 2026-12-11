let chosenFilm = JSON.parse(localStorage.getItem("chosenFilm"));

const rows = ["A", "B", "C", "D", "E", "F"];
const seatsPerRow = 6;

function renderMovieInfo(){
    document.getElementById("poster").src = chosenFilm.link;
    document.getElementById("poster").alt = chosenFilm.name;
    document.getElementById("movieName").innerText = chosenFilm.name;
    document.getElementById("movieLocation").innerText = chosenFilm.chosenCinema;
}

function renderSeats() {
    let html = "";

    for (let row of rows) {
        html += `<div class="buttonbox"><h3>${row}</h3>`;

        for (let i = 1; i <= seatsPerRow; i++) {
            let seat = row + i;

            let seatClass = "button";
            if (chosenFilm.seatsChosen.includes(seat)) {
                seatClass = "button selected";
            }

            html += `<button class="${seatClass}" onclick="chooseSeat('${seat}')">${seat}</button>`;
        }

        html += `</div>`;
    }

    document.getElementById("seatGrid").innerHTML = html;
}

function renderSummary() {
    document.getElementById("seatCount").innerText = chosenFilm.seatsChosen.length;

    let seatText = "-";
    if (chosenFilm.seatsChosen.length > 0) {
        seatText = chosenFilm.seatsChosen.join(", ");
    }
    document.getElementById("seatList").innerText = seatText;
}

function chooseSeat(seat) {
    if (chosenFilm.seatsChosen.includes(seat)) {
        let index = chosenFilm.seatsChosen.indexOf(seat);
        chosenFilm.seatsChosen.splice(index, 1);
    } else {
        chosenFilm.seatsChosen.push(seat);
    }

    renderSeats();
    renderSummary();
}

function clearSeats() {
    chosenFilm.seatsChosen = [];
    renderSeats();
    renderSummary();
}

function submitSeats() {
    if (chosenFilm.seatsChosen.length === 0) {
        alert("Pilih minimal 1 kursi terlebih dahulu!");
        return;
    }

    localStorage.setItem("chosenFilm", JSON.stringify(chosenFilm));
    window.location.href = "ticketPage.html";
}

function backToBioskop() {
    chosenFilm.seatsChosen = [];
    localStorage.setItem("chosenFilm", JSON.stringify(chosenFilm));
}

function home(){
    localStorage.setItem("chosenFilm", "");
    window.location.href = "homePage.html"
}

function logOut(){
    localStorage.setItem("logUser", "");
    window.location.href = "index.html";
}

function replaceUserName(){
    let user = JSON.parse(localStorage.getItem("logUser"));
    document.getElementById("username").innerText = "Hi, " + user.nama;
}

function loadPage(){
    if (!chosenFilm.seatsChosen){
        chosenFilm.seatsChosen = [];
    }
    renderMovieInfo();
    renderSeats();
    renderSummary();
    replaceUserName();
}


loadPage();