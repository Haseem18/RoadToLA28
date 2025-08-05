const daysElement = document.querySelector(".day");
const hoursElement = document.querySelector(".hours");
const minutesElement = document.querySelector(".minutes");
const secondsElement = document.querySelector(".seconds");

const updateOlypicTime = () => {
    const todayDate = new Date();
    const olympicDate = new Date("2028-07-14T00:00:00Z");

    const date = olympicDate - todayDate;

    const days = Math.floor(date / (1000 * 60 * 60 * 24));
    const hours = Math.floor((date / (1000 * 60 * 60) % 24));
    const minutes = Math.floor((date / (1000 * 60) % 60));
    const seconds = Math.floor((date / (1000) % 60));    

    daysElement.innerHTML = days;
    hoursElement.innerHTML = hours;
    minutesElement.innerHTML = minutes;
    secondsElement.innerHTML = seconds;
}

updateOlypicTime();

setInterval(updateOlypicTime, 1000);

const olympicsGradients = ["linear-1", "linear-2", "linear-3", "linear-4", "linear-5", "linear-6", "linear-7", "linear-8"];

let index = 0;
const changeBackground = () => {
    if (index === olympicsGradients.length) {
        index = 0;
    }
     const selectedGradient = olympicsGradients[index];
     document.body.style.backgroundImage = `url(${selectedGradient}.avif)`;
     document.body.style.backgroundSize = `cover`;
     document.body.style.backgroundRepeat = `no-repeat`;
     index++;
}

changeBackground();

setInterval(changeBackground, 2000);