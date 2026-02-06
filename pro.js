// selecting elements
var addPopupButton = document.getElementById("addpopupbutton")
var popupOverlay = document.querySelector(".popupoverlay")
var popupBox = document.querySelector(".popupbox")

var cancelButton = document.getElementById("cancelpopuop")
var addBookButton = document.getElementById("addBook")

var bookTitleInput = document.getElementById("Booktitleinput")
var bookAuthorInput = document.getElementById("BookAuthorinput")
var bookDesInput = document.getElementById("Bookdesinput")

var container = document.querySelector(".container")

// hide popup initially
popupOverlay.style.display = "none"
popupBox.style.display = "none"

// show popup when + button clicked
addPopupButton.addEventListener("click", function () {
    popupOverlay.style.display = "block"
    popupBox.style.display = "block"
})

// hide popup when cancel clicked
cancelButton.addEventListener("click", function (event) {
    event.preventDefault()
    popupOverlay.style.display = "none"
    popupBox.style.display = "none"
})

// add book
addBookButton.addEventListener("click", function (event) {
    event.preventDefault()

    var div = document.createElement("div")
    div.setAttribute("class", "bookcontainer")

    div.innerHTML = `
        <h2>${bookTitleInput.value}</h2>
        <h3>${bookAuthorInput.value}</h3>
        <p>${bookDesInput.value}</p>
        <button onclick="deleteBook(event)">Delete</button>
    `

    container.append(div)

    // clear input fields
    bookTitleInput.value = ""
    bookAuthorInput.value = ""
    bookDesInput.value = ""

    // close popup
    popupOverlay.style.display = "none"
    popupBox.style.display = "none"
})

// delete book
function deleteBook(event) {
    event.target.parentElement.remove()
}
