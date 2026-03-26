
let leftMenu = [
    {
        image: "./food1.png",
        name: "LASAL CHEESE",
        price: "$18.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food2.png",
        name: "JUMPO CRAB SHRIMP",
        price: "$24.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food3.png",
        name: "KOKTAIL JUCIE",
        price: "$12.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food4.png",
        name: "CAPO STEAK ",
        price: "$60.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food5.png",
        name: "ORGAINC FRUIT SALAD ",
        price: "$8.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food6.png",
        name: "CHEESE PIZZA",
        price: "$18.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
];
let menu1 = document.getElementById("left-menu");
for (let i of leftMenu) {
    menu1.innerHTML += `  
            <div class="menu-item">
              <div class="img">
                <img
                  src="${i.image}"
                  alt="${i.name}"
                />
              </div>

              <div class="content">
                <h4>${i.name} <span class="primery">${i.price}</span></h4>
                <p>
                 ${i.about} <br>
                </p>
              </div>
            </div>`;
}
let rightMenu = [
    {
        image: "./food7.jpeg",
        name: "KOFTA MEAT",
        price: "$40.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food8.jpeg",
        name: "SPANISH PIES",
        price: "$14.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food9.jpeg",
        name: "CHEESE TOST",
        price: "$6.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food10.jpeg",
        name: "FRUIT SALAD",
        price: "$14.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food11.jpeg",
        name: "CHICKEN SHAWARMA ",
        price: "$20.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
    {
        image: "./food12.jpeg",
        name: "MEGA CHEESE PIZZA",
        price: "$30.00",
        about:
            " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
    },
];
let menu2 = document.getElementById("right-menu");
for (let i of rightMenu) {
    menu2.innerHTML += `
            <div class="menu-item">
              <div class="img">
                <img
                  src="${i.image}"
                  alt="${i.name}"
                />
              </div>

              <div class="content">
                <h4>${i.name} <span class="primery">${i.price}</span></h4>
                <p>
                 ${i.about} 
                </p>
              </div>
            </div>`;
}
function formValidation() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const small1 = document.getElementById("nameError");
    const small2 = document.getElementById("emailError");
    const small3 = document.getElementById("subjectError");
    const small4 = document.getElementById("messageError");

    // reset errors
    small1.style.display = small2.style.display = small3.style.display = small4.style.display = "none";

    let valid = true;
    if (!name.value || name.value.length < 3 || name.value.length > 30) {
        small1.textContent = "Name must be 3-30 characters.";
        small1.style.display = "block";
        small1.style.color = "red";
        small1.style.fontWeight = "bold";
        valid = false;
    }
    if (!email.value) {
        small2.textContent = "Please enter your email";
        small2.style.display = "block";
        small2.style.color = "red";
        small2.style.fontWeight = "bold";
        valid = false;
    } else if (email.value.indexOf("@") === -1 || email.value.indexOf(".") === -1) {
        small2.textContent = "You must include @ and . in the email";
        small2.style.display = "block";
        small2.style.color = "red";
        small2.style.fontWeight = "bold";
        valid = false;
    }
    if (!subject.value) {
        small3.textContent = "Enter your subject";
        small3.style.display = "block";
        small3.style.color = "red";
        small3.style.fontWeight = "bold";
        valid = false;
    }
    if (!message.value) {
        small4.textContent = "Enter your feedback";
        small4.style.display = "block";
        small4.style.color = "red";
        small4.style.fontWeight = "bold";
        valid = false;
    }

    return valid;
}
const offers = document.querySelector("#offers .offers-items");
const carouselPrev = document.querySelector("#offers .prev");
const carouselNext = document.querySelector("#offers .next");
let index = 0;

// Initialize carousel only if elements exist
if (offers && carouselPrev && carouselNext) {
    function slide(to) {
        const total = offers.children.length;
        index = (index + to + total) % total;
        console.log(`Sliding to index ${index} of ${total}`);
        offers.style.transform = `translateX(-${index * 100}%)`;
    }
    carouselNext.addEventListener('click', () => slide(1));
    carouselPrev.addEventListener('click', () => slide(-1));
    setInterval(() => slide(1), 5000);
} else {
    console.warn("Carousel elements not found - offers:", offers, "prev:", carouselPrev, "next:", carouselNext);
}

var boxClose = document.getElementById("box-close");
var boxNext = document.getElementById("box-next");
var boxPrev = document.getElementById("box-prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");
var imagesArr = [];
for (var i = 0; i < images.length; i++) {
    imagesArr.push(images[i]);
}
var currentIndex = 0;
function showImage(index) {
    boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}

for (var j = 0; j < imagesArr.length; j++) {
    (function (j) {
        imagesArr[j].addEventListener("click", function () {
            BoxContainer.style.display = "flex";
            currentIndex = j;
            showImage(currentIndex);
        });
    })(j);
}

if (boxClose) {
    boxClose.addEventListener("click", function () {
        BoxContainer.style.display = "none";
    });
}

if (boxNext) {
    boxNext.addEventListener("click", function () {
        currentIndex++;
        if (currentIndex === imagesArr.length) {
            currentIndex = 0;
        }
        showImage(currentIndex);
    });
}

if (boxPrev) {
    boxPrev.addEventListener("click", function () {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = imagesArr.length - 1;
        }
        showImage(currentIndex);
    });
}

BoxContainer.addEventListener("click", function (event) {
    if (event.target === BoxContainer) {
        BoxContainer.style.display = "none";
    }
});


const navToggle = document.getElementById("nav-toggle");
const nav = document.querySelector(".nav");
const overlay = document.getElementById("nav-overlay");

navToggle.addEventListener("click", function () {
    nav.classList.toggle("open");
    overlay.classList.toggle("active");

    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
});

overlay.addEventListener("click", function () {
    nav.classList.remove("open");
    overlay.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
});