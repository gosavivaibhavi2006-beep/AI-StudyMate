
// =====================================
// AI STUDYMATE - JAVASCRIPT
// =====================================

// 1. Welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to AI StudyMate!");

    // 2. Get Started button functionality
    const startButtons = document.querySelectorAll(
        ".nav-button, .primary-button"
    );

    startButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            console.log("Student is exploring AI StudyMate!");

        });

    });

    // 3. Feature card interaction
    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const featureName = card.querySelector("h3").textContent;

            alert("You selected: " + featureName);

        });

    });

    // 4. Dynamic footer year
    const footer = document.querySelector("footer p");

    if (footer) {

        const currentYear = new Date().getFullYear();

        footer.textContent =
            "© " + currentYear +
            " AI StudyMate | Supporting Quality Education - SDG 4";

    }

});

// =====================================
// AI STUDYMATE - JAVASCRIPT
// =====================================

// 1. Welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to AI StudyMate!");

    // 2. Get Started button functionality
    const startButtons = document.querySelectorAll(
        ".nav-button, .primary-button"
    );

    startButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            console.log("Student is exploring AI StudyMate!");

        });

    });

    // 3. Feature card interaction
    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const featureName = card.querySelector("h3").textContent;

            alert("You selected: " + featureName);

        });

    });

    // 4. Dynamic footer year
    const footer = document.querySelector("footer p");

    if (footer) {

        const currentYear = new Date().getFullYear();

        footer.textContent =
            "© " + currentYear +
            " AI StudyMate | Supporting Quality Education - SDG 4";

    }

});
