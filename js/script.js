// Search events by title
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase().trim();
        const eventCards = document.querySelectorAll(".event-card");
        const noResults = document.getElementById("noResults");
        let visibleCount = 0;

        for (let i = 0; i < eventCards.length; i++) {
            const title = eventCards[i].querySelector(".card-title").textContent.toLowerCase();

            if (title.includes(searchText)) {
                eventCards[i].style.display = "flex";
                visibleCount++;
            } else {
                eventCards[i].style.display = "none";
            }
        }

        if (visibleCount === 0) {
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }
    });
}

//  Add or remove favourite events using the heart button
const favButtons = document.querySelectorAll(".fav-btn");

for (let i = 0; i < favButtons.length; i++) {
    favButtons[i].addEventListener("click", function () {
        if (this.classList.contains("saved")) {
            this.classList.remove("saved");
            this.textContent = "\u2661 Favourite";
        } else {
            this.classList.add("saved");
            this.textContent = "\u2665 Saved";
        }
    });
}

//  Registration form validation
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const selectedEvent = document.getElementById("eventSelect").value;
        const message = document.getElementById("formMessage");

        if (fullName === "" || email === "" || studentId === "" || selectedEvent === "") {
            message.className = "form-message error";
            message.textContent = "Please fill in all required fields.";
            return;
        }

        const atIndex = email.indexOf("@");
        const dotIndex = email.lastIndexOf(".");

        if (email.indexOf(" ") !== -1 || atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === email.length - 1) {
            message.className = "form-message error";
            message.textContent = "Please enter a valid email address.";
            return;
        }

        message.className = "form-message success";
        message.textContent = "Registration successful! We look forward to seeing you at " + selectedEvent + ".";
        registerForm.reset();
    });
}
