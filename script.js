
// BUTTON CLICK COUNTER
let numButtonClicks = 0;

function buttonClicked() {
    numButtonClicks++;

    document.getElementById("mainDiv").textContent =
        "Button Clicked times: " + numButtonClicks;
}


// DIGITAL CLOCK
function updateClock() {
    const now = new Date();

    const clock = document.getElementById("clock");
    const date = document.getElementById("date");

    if (clock) {
        clock.textContent = now.toLocaleTimeString("en-MY");
    }

    if (date) {
        date.textContent = now.toLocaleDateString("en-MY", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }
}

updateClock();
setInterval(updateClock, 1000);


// SLIDESHOW
let slideIndex = 1;
let slideTimer;

function showSlides(n) {
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    if (n > slides.length) {
        slideIndex = 1;
    }

    if (n < 1) {
        slideIndex = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";

    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add("active");
    }
}


// NEXT AND PREVIOUS BUTTONS
function plusSlides(n) {
    slideIndex += n;
    showSlides(slideIndex);
    resetTimer();
}


// SLIDESHOW DOTS
function currentSlide(n) {
    slideIndex = n;
    showSlides(slideIndex);
    resetTimer();
}


// AUTOMATIC SLIDESHOW
function startSlideshow() {
    clearInterval(slideTimer);

    slideTimer = setInterval(function() {
        slideIndex++;
        showSlides(slideIndex);
    }, 4000);
}


// RESET SLIDESHOW TIMER
function resetTimer() {
    startSlideshow();
}


// START SLIDESHOW
showSlides(slideIndex);
startSlideshow();


// WELCOME MESSAGE
window.addEventListener("load", function() {
    console.log("Welcome to Pages Of His Life!");
});


// SMOOTH SCROLLING
document.documentElement.style.scrollBehavior = "smooth";

