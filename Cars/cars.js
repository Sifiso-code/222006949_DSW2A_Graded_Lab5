const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"]; 

const cars = [
    { name: "Cabriolet", type: "Cars", make: "Ford", img: "https://i.pinimg.com/1200x/37/c5/56/37c5562312e9a284420115015944330b.jpg" },
    { name: "Beetle", type: "Cars", make: "VW", img: "https://i.pinimg.com/736x/0e/b0/57/0eb057a6b1baa305c3d940e8c52b9fd4.jpg" },
    {name:"Audi", type:"Cars", make: "Audi", img: "https://i.pinimg.com/1200x/37/c5/56/37c5562312e9a284420115015944330b.jpg" },
    { name: "Corolla AE86", type: "Cars", make: "Toyota", img: " https://i.pinimg.com/1200x/e1/be/db/e1bedb1961d24f351ac9993957926f8e.jpg " },
    { name: "E30 M3", type: "Cars", make: "BMW", img: "https://i.pinimg.com/736x/df/4f/3e/df4f3ed45011dd8742bab5d76ede3412.jpg" }
];

let currentCar = null;
let correctCount = 0;
let totalCount = 0;

document.addEventListener("DOMContentLoaded", () => {
    const makeList = document.getElementById("make-list");
    makes.forEach(make => {
        const option = document.createElement("option");
        option.value = make; 
        option.textContent = make;
        makeList.appendChild(option);
    });

    loadRandomCar(); 

    const guessBtn = document.getElementById("guess-btn");
    guessBtn.addEventListener("click", processGuess);
});

function loadRandomCar() {
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];


    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;
    
    const imgElement = document.getElementById("car-img");
    imgElement.src = currentCar.img; 
    imgElement.classList.remove("hidden"); 

    const guessBtn = document.getElementById("guess-btn");
    guessBtn.disabled = false;
    guessBtn.classList.remove("disabled");
}

function processGuess() {
    const guessBtn = document.getElementById("guess-btn");
    guessBtn.disabled = true;
    guessBtn.classList.add("disabled");

    const selectedMake = document.getElementById("make-list").value; // [cite: 44]

   
    if (selectedMake === currentCar.make) {
        correctCount++; 
        document.getElementById("correct").textContent = correctCount;
    }

    totalCount++;
    document.getElementById("total").textContent = totalCount;


    loadRandomCar();
}