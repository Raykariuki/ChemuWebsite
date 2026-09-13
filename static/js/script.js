/* =========================================================
   CHEMU WEBSITE — FINAL JAVASCRIPT
   ========================================================= */


/* =========================================================
   NAVIGATION SCROLL EFFECT
   ========================================================= */

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =========================================================
   MOBILE MENU
   ========================================================= */

function toggleMenu() {

    const menu = document.getElementById("nav-menu");

    menu.classList.toggle("show");

}


const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        document
            .getElementById("nav-menu")
            .classList.remove("show");

    });

});


/* =========================================================
   FUNNY SECTION — SECRET MESSAGE
   ========================================================= */

function revealChemu() {

    const secret =
        document.getElementById("chemus-secret");

    if (secret) {

        secret.classList.toggle("show");

    }

}


/* =========================================================
   LETTER
   ========================================================= */

function openLetter() {
    const letter = document.getElementById("letter");

    if (letter) {
        letter.classList.add("show");
        document.body.style.overflow = "hidden";
    }
}

function closeLetter() {
    const letter = document.getElementById("letter");

    if (letter) {
        letter.classList.remove("show");
        document.body.style.overflow = "";
    }
}


/* =========================================================
   BACK TO TOP
   ========================================================= */

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   LOADING SCREEN
   ========================================================= */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.classList.add("hide");

    }, 800);

});


/* =========================================================
   CUSTOM CURSOR
   ========================================================= */

const customCursor =
    document.querySelector(".custom-cursor");


if (customCursor) {

    document.addEventListener("mousemove", (event) => {

        customCursor.style.left =
            event.clientX + "px";

        customCursor.style.top =
            event.clientY + "px";

    });


    const interactiveElements =
        document.querySelectorAll(
            "a, button, audio, .memory, .reason-card"
        );


    interactiveElements.forEach(element => {

        element.addEventListener("mouseenter", () => {

            document.body.classList.add(
                "cursor-hover"
            );

        });


        element.addEventListener("mouseleave", () => {

            document.body.classList.remove(
                "cursor-hover"
            );

        });

    });

}


/* =========================================================
   CLOSE LETTER WITH ESCAPE KEY
   ========================================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeLetter();

    }

});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLetter();
    }
});