document.addEventListener("DOMContentLoaded", () => {
    const blendBtn = document.getElementById("blend-btn");
    blendBtn.addEventListener("click", blendSurname);
});

function blendSurname() {
    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = ""; 

    const surname = document.getElementById("surname").value;
    const fontChoice = document.getElementById("font").value; 
    const colorChoice = document.getElementById("text-color").value;
    const fontSizeChoice = document.getElementById("font-size").value + "px"; 

    
    const positions = document.getElementsByName("pos");
    let selectedPos = "seq";
    for (const pos of positions) {
        if (pos.checked) {
            selectedPos = pos.value;
            break;
        }
    }

    let chars = surname.split("");

    
    if (selectedPos === "rev") {
        chars = chars.reverse();
    }

    
    chars.forEach((char, index) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.className = "char-item";
        
       
        span.style.fontFamily = fontChoice;
        span.style.color = colorChoice;
        span.style.fontSize = fontSizeChoice;

        
        if (selectedPos === "seq" || selectedPos === "rev") {
          
            const coordinate = 15 + (index * 15);
            span.style.left = coordinate + "px";
            span.style.top = coordinate + "px";
        } else if (selectedPos === "rand") {
            
            const randomX = Math.floor(Math.random() * 301);
            const randomY = Math.floor(Math.random() * 101);
            span.style.left = randomX + "px";
            span.style.top = randomY + "px";
        }

        outputDiv.appendChild(span);
    });
}