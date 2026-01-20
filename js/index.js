// ^ Write your JavaScript code here
//nav-link
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".active-link");
document.addEventListener("scroll", function () {
    let sectinId = "";
    for (let i = 0; i < sections.length; i++) {
        if (scrollY >= sections[i].offsetTop - 100) {
            sectinId = sections[i].getAttribute("id");
        }
    }
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
        if (navLinks[i].getAttribute("href") === `#${sectinId}`) {
            navLinks[i].classList.add("active");
        }
    }
});

//switch dark mood
var button = document.querySelector("#theme-toggle-button");
button.addEventListener('click', function () {
    document.body.classList.toggle("dark");
});

//navs and taps
var buttons = document.querySelectorAll("#portfolio button");
var portfolioItem = document.querySelectorAll(".grid .portfolio-item");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        console.log("clicked");
        let filter = buttons[i].getAttribute("data-filter");
        for (let b = 0; b < buttons.length; b++) {
            buttons[b].classList.remove("active");
        }
        buttons[i].classList.add("active");
        for (let j = 0; j < portfolioItem.length; j++) {
            let item = portfolioItem[j].getAttribute("data-category");
            portfolioItem[j].classList.add("d-none");
            portfolioItem[j].classList.remove("d-block");
            if (filter == "all" || filter === item) {
                portfolioItem[j].classList.remove("d-none");
                portfolioItem[j].classList.add("d-block");
            }
        }
    });
};

//  Carousel Container 
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var testCarousel = document.getElementById("testimonials-carousel");//ءالاب بتاع الكاردز
var testimonialCard = document.querySelectorAll(".testimonial-card"); //كل كارد
var carouselIndicatorBtn = document.querySelectorAll(".carousel-indicator ");
var counter = 0;
// Navigation Buttons 
// Next
nextButton.addEventListener("click", function () {
    counter++;
    if (counter > testimonialCard.length - 4) {
        counter = 0;
    }
    carsoulUpdate();
});
// previous
prevButton.addEventListener("click", function () {
    counter--;
    if (counter < 0) {
        counter = testimonialCard.length - 4
    }
    carsoulUpdate();
});

// Carousel Indicators
for (let j = 0; j < carouselIndicatorBtn.length; j++) {
    carouselIndicatorBtn[j].addEventListener("click", function () {
        counter = j;
        carsoulUpdate();
    })
};
// funcation for indicators and nex,prev
function carsoulUpdate() {
    for (let b = 0; b < carouselIndicatorBtn.length; b++) {
        carouselIndicatorBtn[b].classList.remove("active");
    }
    carouselIndicatorBtn[counter].classList.add("active");
    testCarousel.style.transform = `translatex(${counter * 430}px)`;
};
//scroll to top button
var scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        scrollBtn.classList.remove("opacity-0", "invisible");
    } else {
        scrollBtn.classList.add("opacity-0", "invisible");
    }
});
scrollBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

//gear icon
var toggleBtn = document.getElementById("settings-toggle");
var Sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
toggleBtn.addEventListener("click", function () {
    Sidebar.classList.remove("hidden", "opacity-0", "invisible", "translate-x-full");
});
closeBtn.addEventListener("click", function () {
    Sidebar.classList.add("hidden", "opacity-0", "invisible", "translate-x-full");
});
//Fonts
var fontBtns = document.querySelectorAll(".font-option");
for (let L = 0; L < fontBtns.length; L++) {
    fontBtns[L].addEventListener("click", function () {
        document.body.style.fontFamily = fontBtns[L].getAttribute("data-font");
    })
};
// colors
var colorBtns = document.querySelectorAll(".font-color-btn");

colorBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        // تغيير لون الخط في الصفحة
        document.body.style.color = btn.dataset.color;
        // تفعيل زرار واحد فقط (active)
        colorBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});









// arrow fun
const calcSum = () => `Hiiii`;
console.log(calcSum());


// class Instructor {

//     constructor(name, uAge, salary, friends) {
//         this.name = name;
//         this.age = uAge;
//         this.salary = salary;
//         this.friends = friends;
//     }
//     logout() {
//         return `${this.name}  is logging out`;
//     }
//     login() {
//         return `${this.name} is logging in`;
//     }
// }
// const ahmed = new Instructor("Ahmed", 30, 3000, ["Ali", "Asamaa", "Shahd"]);
// const moh = new Instructor("Mohamed", 40, 4000, ["Ali", "Asamaa", "Shahd"]);

// console.log(ahmed);
// console.log(moh);
// console.log(ahmed.login());
// console.log(moh.login());
// console.log(ahmed.logout());
// console.log(moh.logout());