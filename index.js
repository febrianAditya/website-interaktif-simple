const buttonTrigger = document.getElementById("buttonChangeColor")
const inputText = document.getElementById("teksInput")
const resultText = document.getElementById("resultTeks")


inputText.addEventListener('input', () => {
    const newText = inputText.value;
    resultText.textContent = newText
})



buttonTrigger.addEventListener("click", () => {
    const colorButton = buttonTrigger.style.backgroundColor

    if (colorButton === "blue") {
        buttonTrigger.style.backgroundColor = "red"
    }else {
        buttonTrigger.style.backgroundColor = "blue"
    }
})