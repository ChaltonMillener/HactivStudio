
// REGISTER
document.getElementById("daftar").addEventListener("click",() => {

    let name = document.getElementById("name").value
    console.log("aaaa");
    
    let password = document.getElementById("password").value
    let data = JSON.parse(localStorage.getItem("users"))
    let existingUser = "";

    for (let i = 0; i < data.length; i++) {
        let element = data[i];

        if (element.nama === name && element.pin === password) {
            existingUser = element.nama
        }
    }

    if (existingUser) {
        alert("Nama sudah terdaftar!")
    } else {
        let newUser = {
            nama: name,
            pin: password,
        }

        data.push(newUser)
        localStorage.setItem("users", JSON.stringify(data))

        alert("Register berhasil!")

        document.getElementById("registerForm").reset()

        window.location.href= "index.html"

        // showPage("loginPage")
    }
})

// BACK TO LOGIN
document.getElementById("backToLogin").addEventListener("click", function () {
    window.location.href = "index.html"
})

