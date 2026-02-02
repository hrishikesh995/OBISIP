const getStartedBtn = document.getElementById("getStartedBtn");
const emailInput = document.getElementById("email");

if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
        alert("Welcome to NexaWeb 🚀 Let’s build something great!");
    });
}

function subscribe() {
    const email = emailInput.value.trim();

    if (!email) {
        alert("Please enter your email address");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address");
        return;
    }

    alert("Thank you for contacting NexaWeb!");
    emailInput.value = "";
}
