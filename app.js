let text = document.querySelector('.textDisplay');
let priceText = document.querySelector('.priceDisplay');

let wrapper = document.querySelector("#container");
let p1 = document.querySelector("#container > p:first-child");
let p2 = document.querySelector("#container > p:nth-child(2)");


let button1 = document.querySelector(".btn > button:first-child");
let countValue = 0;
let pricePerPlate = 4200;

/*  UPDATE DISPLAY FUNCTION  */
function updateDisplay() {

    text.innerHTML = countValue;

    let totalPrice = countValue * pricePerPlate;

    priceText.innerHTML = `₦${totalPrice.toLocaleString()}`;
}

/*  INCREASE  */
function increaseCount() {

    countValue++;

    if (countValue >= 3) {

        countValue = 3;

        wrapper.style.backgroundColor = "red";

        p1.style.color = "white";

        p2.style.color = "white";

        p2.textContent = "Out of stock. Check back later.";
        p2.style.fontSize = "30px";
        p2.style.fontWeight = "extra-bold";

        priceText.style.color = "white";

    } else {

        wrapper.style.backgroundColor = "";

        p1.style.color = "rgb(255, 153, 0)";

        p2.style.color = "rgb(255, 153, 0)";

        p2.textContent = "Available";

        priceText.style.color = "#cd7a22";
    }

    updateDisplay();
}

button1.addEventListener("click", increaseCount);


                   /*  RESET  */
let button2 = document.querySelector(".btn > button:nth-child(2)");

function resetCount() {

    countValue = 0;
     
    if (countValue === 0) {
        wrapper.style.backgroundColor = "";
        p1.style.color = "rgb(255, 153, 0)";
        p2.style.color = "rgb(255, 153, 0)";
        p2.textContent = "Available";
        priceText.style.color = "#cd7a22";  
    } else {
        wrapper.style.backgroundColor = "red";
    }

    updateDisplay();
}

button2.addEventListener("click", resetCount);


                /*  DECREASE  */
let button3 = document.querySelector(".btn > button:last-child");
function decreaseCount() {

    countValue = Math.max(0, countValue - 1);

    if (countValue < 3) {
        wrapper.style.backgroundColor = "";
        p1.style.color = "rgb(255, 153, 0)";
        p2.style.color = "rgb(255, 153, 0)";
        p2.textContent = "Available";
        priceText.style.color = "#cd7a22"; 
    } else {
        wrapper.style.backgroundColor = "red";
    }

    updateDisplay();
}

button3.addEventListener("click", decreaseCount);

/*  INITIAL DISPLAY  */
updateDisplay();