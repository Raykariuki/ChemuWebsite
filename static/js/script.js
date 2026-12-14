/* =========================================================
   CHEMU WEBSITE — INTERACTIVE JAVASCRIPT
   ========================================================= */

// 1. Navigation Scroll Effect & Back to Top Visibility
const navbar = document.querySelector("nav");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 500);
    }
});

// 2. Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById("nav-menu");
    if (menu) menu.classList.toggle("show");
}

document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("nav-menu");
        if (menu) menu.classList.remove("show");
    });
});

// 3. Funny Section — Secret Message Reveal
function revealChemu() {
    const secret = document.getElementById("chemus-secret");
    const btn = document.getElementById("revealBtn");
    if (!secret) return;

    const isShown = secret.classList.toggle("show");
    if (btn) {
        btn.textContent = isShown ? "Hide Secret 🙈" : "One More Thing 👀";
    }
}

// 4. Letter Modal Controls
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

function handleBackdropClick(event) {
    if (event.target.id === "letter") {
        closeLetter();
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLetter();
    }
});

// 5. Smooth Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// 6. Loading Screen Dismissal
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add("hide");
    }, 650);
});

// 7. Audio Player Pulse Animation Sync
const audioPlayer = document.getElementById("chemuAudio");
const musicIcon = document.getElementById("musicIcon");

if (audioPlayer && musicIcon) {
    audioPlayer.addEventListener("play", () => musicIcon.classList.add("playing"));
    audioPlayer.addEventListener("pause", () => musicIcon.classList.remove("playing"));
    audioPlayer.addEventListener("ended", () => musicIcon.classList.remove("playing"));
}

// 8. Scroll-Triggered Reveal Animations
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 9. Custom Cursor (Desktop)
const customCursor = document.querySelector(".custom-cursor");

if (customCursor) {
    document.addEventListener("mousemove", (event) => {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });

    const interactiveElements = document.querySelectorAll(
        "a, button, audio, .memory, .reason-card, .funny-card"
    );

    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-hover");
        });
        element.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-hover");
        });
    });
}