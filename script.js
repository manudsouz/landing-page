// ==========================
// MOBILE MENU
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// ==========================
// FAQ ACCORDION
// ==========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {
            if (faq !== item) {
                faq.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});

// ==========================
// ANIMATED COUNTERS
// ==========================

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let count = 0;

        const increment = target / 100;

        const updateCounter = () => {

            if (count < target) {

                count += increment;

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                if (target === 50000) {
                    counter.innerText = "50,000+";
                } else if (target === 95) {
                    counter.innerText = "95%";
                } else {
                    counter.innerText = target + "+";
                }
            }
        };

        updateCounter();
    });
};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const statsSection = document.querySelector(".stats");

    const sectionTop =
        statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight && !counterStarted) {

        startCounters();
        counterStarted = true;
    }
});

// ==========================
// TESTIMONIAL SLIDER
// ==========================

const testimonials = [

    `"I started painting from scratch and now sell artwork online."`,

    `"The Kathak roadmap helped me build confidence step by step."`,

    `"The guitar lessons were fun, practical and easy to follow."`,

    `"I completed my first certificate within two months."`,

    `"The mentors guided me throughout my learning journey."`

];

const testimonial =
document.getElementById("testimonial");

let currentIndex = 0;

setInterval(() => {

    currentIndex++;

    if(currentIndex >= testimonials.length){
        currentIndex = 0;
    }

    testimonial.style.opacity = "0";

    setTimeout(() => {

        testimonial.textContent =
        testimonials[currentIndex];

        testimonial.style.opacity = "1";

    },300);

},4000);

// ==========================
// HERO FLOATING ANIMATION
// ==========================

const heroCards =
document.querySelectorAll(".hero-card");

heroCards.forEach((card,index) => {

    setInterval(() => {

        card.style.transform =
        `translateY(${Math.sin(Date.now()/700 + index)*10}px)`;

    },30);

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior:"smooth"
        });

        navbar.classList.remove("active");

    });

});

// ==========================
// SCROLL REVEAL
// ==========================

const revealElements = document.querySelectorAll(
    ".feature-card, .hobby-card, .challenge-card, .certificate-card, .testimonial-box, .stat-card"
);

function revealOnScroll(){

    revealElements.forEach(el => {

        const elementTop =
        el.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ==========================
// DEMO FORM SUBMIT
// ==========================

const demoForm =
document.querySelector(".demo-form");

demoForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "🎉 Demo Session Booked Successfully! We will contact you soon."
    );

    demoForm.reset();
});

// ==========================
// HEADER SHADOW ON SCROLL
// ==========================

const header =
document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 8px 25px rgba(0,0,0,.08)";

    }else{

        header.style.boxShadow =
        "0 2px 15px rgba(0,0,0,.05)";
    }

});

// ==========================
// TYPEWRITER EFFECT
// ==========================

const heroTitle =
document.querySelector(".hero-text h1");

const originalText =
heroTitle.textContent;

heroTitle.innerHTML = "";

let i = 0;

function typeWriter(){

    if(i < originalText.length){

        heroTitle.innerHTML +=
        originalText.charAt(i);

        i++;

        setTimeout(typeWriter,40);
    }
}

window.addEventListener("load", typeWriter);

// ==========================
// PRELOADER EFFECT
// ==========================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
        "opacity 1s ease";

        document.body.style.opacity = "1";

    },100);

});

// ==========================
// CONSOLE MESSAGE
// ==========================

console.log(
"🚀 Welcome to HobbyHub - Discover • Practice • Master • Achieve"
);