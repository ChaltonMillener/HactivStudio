
let users = []

// MENAMPILKAN HALAMAN
function showPage(pageId) {
    document.getElementById("loginPage").hidden = true
    document.getElementById("registerPage").hidden = true
    document.getElementById("usersPage").hidden = true

    document.getElementById(pageId).hidden = false
}

// GET USERS
function getUsers() {
    return users
}

// DISPLAY USERS
function displayUsers() {
    let userList = document.getElementById("userList")
    let data = getUsers()

    userList.innerHTML = ""

    if (data.length === 0) {
        alert("Belum ada user!")
        return
    }

    for (let i = 0; i < data.length; i++) {
        let li = document.createElement("li")

        li.textContent = data[i].name

        userList.appendChild(li)
    }
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault()

    let name = document.getElementById("name").value
    let password = document.getElementById("password").value

    let existingUser = users.find(function (user) {
        return user.name === name
    })

    if (existingUser) {
        alert("Nama sudah terdaftar!")
    } else {
        let newUser = {
            name: name,
            password: password,
            isLogin: false
        }

        users.push(newUser)

        alert("Register berhasil!")

        document.getElementById("registerForm").reset()

        showPage("loginPage")
    }
})

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault()

    let name = document.getElementById("loginName").value
    let password = document.getElementById("loginPassword").value

    let userFound = users.find(function (user) {
        return user.name === name && user.password === password
    })

    if (userFound) {
        userFound.isLogin = true

        alert("Login berhasil! Selamat datang " + userFound.name)

        document.getElementById("loginForm").reset()
    } else {
        alert("Nama atau password salah!")
    }
})

// PINDAH KE REGISTER
document.getElementById("goRegister").addEventListener("click", function () {
    showPage("registerPage")
})

// BACK TO LOGIN
document.getElementById("backToLogin").addEventListener("click", function () {
    showPage("loginPage")
})

// GET USERS BUTTON
document.getElementById("goUsers").addEventListener("click", function () {
    displayUsers()
    showPage("usersPage")
})

// BACK FROM USERS
document.getElementById("backFromUsers").addEventListener("click", function () {
    showPage("loginPage")
})
