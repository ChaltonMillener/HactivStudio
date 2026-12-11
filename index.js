const { use } = ("react");
const users = [
    {nama: "jack", pin: "1234567"},
    {nama: "kris", pin: "1234567"},
    {nama: "chalton", pin: "1234567"},
    {nama: "faiz", pin: "1234567"},
    {nama: "jaka", pin: "1234567"}
]

if (localStorage.getItem("users") === null) {
    
    localStorage.setItem("users", JSON.stringify(users) )
}

function log_user() {
    let nama = document.getElementById("nama").value

    let pin = document.getElementById("pin").value
    let data = JSON.parse(localStorage.getItem("users"))
   
    for (let i = 0; i < data.length; i++) {
        let user = data[i];

        if (user.nama === nama && user.pin === pin ) {
        
            localStorage.setItem("logUser", JSON.stringify({nama, pin}) )
         
            window.location.href = "homePage.html";
          
        }
    }
    return "nama atau pasword salah, silahkan coba lagi !"
};




