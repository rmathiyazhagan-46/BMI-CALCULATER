function applyBmiStyle(element, color, bgColor, borderColor) {
    element.style.color = color;
    element.style.backgroundColor = bgColor;
    element.style.padding = "14px 24px";
    element.style.borderRadius = "12px";
    element.style.display = "inline-block";
    element.style.fontWeight = "600";
    element.style.marginTop = "1.5rem";
    element.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
    element.style.fontFamily = "inherit";
    element.style.border = `1px solid ${borderColor}`;
    element.style.width = "100%";
    element.style.textAlign = "center";
}

function bmiform() {
    let weightInput = prompt("Enter your weight in kilograms (kg):");
    let heightInput = prompt("Enter your height in centimeters (cm):");
    
    let weight = parseFloat(weightInput);
    let height = parseFloat(heightInput) / 100;
    
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Please enter valid positive numbers for weight and height.");
        return;
    }

    let bmi = weight / (height * height);
    let bmiElement = document.getElementById("bmi");
    
    bmiElement.innerHTML = "Your BMI is: " + bmi.toFixed(2);
    
    if (bmi < 18.5) {
        bmiElement.innerHTML += "<br>You are underweight.";
        // Yellow/orange theme
        applyBmiStyle(bmiElement, "#fbbf24", "rgba(251, 191, 36, 0.1)", "rgba(251, 191, 36, 0.3)");
    }
    else if (bmi >= 18.5 && bmi < 25) {
        bmiElement.innerHTML += "<br>You have a normal weight.";
        // Green theme
        applyBmiStyle(bmiElement, "#34d399", "rgba(52, 211, 153, 0.1)", "rgba(52, 211, 153, 0.3)");
    }
    else {
        bmiElement.innerHTML += "<br>You are overweight.";
        // Red theme
        applyBmiStyle(bmiElement, "#f87171", "rgba(248, 113, 113, 0.1)", "rgba(248, 113, 113, 0.3)");
    }
}

