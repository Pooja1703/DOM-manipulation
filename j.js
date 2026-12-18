
let count = 0;

let counter = document.getElementById("counter");
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");
let clear = document.getElementById("clear");
let error = document.getElementById("error");

clear.style.display = "none";

increment.addEventListener("click", function() {
    count++;
    counter.innerText = count;
    error.innerText = "";
    clear.style.display = "inline-block";
});

decrement.addEventListener("click", function() {
    if (count === 0) {
        error.innerText = "Error: Cannot go below 0";
    } else {
        count--;
        counter.innerText = count;
        error.innerText = "";
    }

    if (count === 0) {
        clear.style.display = "none";
    }
});

clear.addEventListener("click", function() {
    count = 0;
    counter.innerText = count;
    error.innerText = "";
    clear.style.display = "none";
});
