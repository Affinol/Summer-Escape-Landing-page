"use strict";

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const endDate = new Date("2027-08-31T23:59:59");

function updateTimer () {
    const now = new Date();
    const difference = endDate - now;

    if ( difference <=0) {
    days.textContent = "00";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "00";

    return;
    }

    const totalSeconds = Math.floor(difference/1000);
    const currentSeconds = totalSeconds%60;

    const currentMinutes = Math.floor(totalSeconds/60)%60;
    const currentHours = Math.floor(totalSeconds/60/60)%24;
    const currentDays = Math.floor(totalSeconds/60/60/24);

    days.textContent = String(currentDays).padStart(2, "0");
    hours.textContent =  String(currentHours).padStart(2, "0");
    minutes.textContent =  String(currentMinutes).padStart(2, "0");
    seconds.textContent =  String(currentSeconds).padStart(2, "0");
};

updateTimer();

 setInterval(updateTimer, 1000);

const buyButton = document.querySelectorAll(".buyButton");
const discountButton = document.querySelector(".discountButton");
const order = document.querySelector("#order");

buyButton.forEach(function(button){
    button.addEventListener("click", function(){
        event.preventDefault();
        order.scrollIntoView({
            behavior: "smooth"
        });
    });
});

discountButton.addEventListener("click", function(event){
    event.preventDefault();
        order.scrollIntoView({
            behavior: "smooth"
        });
});

const orderForm = document.querySelector(".formArea form");
const phoneInput = document.querySelector("#phone");

orderForm.addEventListener("submit", function(event){
    event.preventDefault();

    const phoneValue = phoneInput.value.trim();
    if (!/^\+380\d{9}$/.test(phoneValue)) {
        phoneInput.setCustomValidity("Номер повинен починатися з +380");
        phoneInput.reportValidity();
        return;
    }
    phoneInput.setCustomValidity("");
    successMessage.classList.add("show");
    orderForm.reset();
});

phoneInput.addEventListener("input", function(){
    phoneInput.setCustomValidity("");
});

const successMessage = document.querySelector(".successMessage");
const closeMessage = document.querySelector(".closeMessage");

closeMessage.addEventListener("click",function(){
    successMessage.classList.remove("show");
});

const clientWrapper = document.querySelector(".clientWrapper");
const originalClients = [...clientWrapper.children];

originalClients.forEach((client) => {
    const clone = client.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clientWrapper.append(clone);
});

let isPause = false;
let animationld;
let lastTime = 0;

const speed = 40;

function animateCarousel(currentTime) {
    if(!lastTime) {
        lastTime = currentTime;
    }

    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;

    if(!isPause) {
        clientWrapper.scrollLeft += speed * deltaTime /1000;

        const originalWidth = clientWrapper.scrollWidth / 2;

        if(clientWrapper.scrollLeft >=originalWidth) {
            clientWrapper.scrollLeft -= originalWidth;
        }
    }

    animationld = requestAnimationFrame(animateCarousel);
};

clientWrapper.addEventListener("mouseenter", function(){
    isPause = true;
});

clientWrapper.addEventListener("mouseleave", function() {
    isPause = false;
    lastTime = performance.now();
});

animationld = requestAnimationFrame(animateCarousel);
