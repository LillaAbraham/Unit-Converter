
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lengthOutput = document.getElementById("length-output")
const volumeOutput = document.getElementById("volume-output")
const massOutput = document.getElementById("mass-output")

const meterToFeet = 3.281
const feetToMeter = 1 / meterToFeet
const literToGallon = 0.264
const gallonToLiter = 1 / literToGallon
const kiloToPound = 2.204
const poundToKilo = 1 / kiloToPound

convertBtn.addEventListener("click", convert)

inputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        convert()
    }
})

function convert() {
    const inputValue = Number(inputEl.value)
    convertLength(inputValue)
    convertVolume(inputValue)
    convertMass(inputValue)
}

function convertLength(number) {
    lengthOutput.innerText = `${number} meters = ${(number * meterToFeet).toFixed(3)} feet | ${number} feet = ${(number * feetToMeter).toFixed(3)} meters`
}

function convertVolume(number) {
    volumeOutput.innerText = `${number} liters = ${(number * literToGallon).toFixed(3)} gallons | ${number} gallons = ${(number * gallonToLiter).toFixed(3)} liters`
}

function convertMass(number) {
    massOutput.innerText = `${number} kilos = ${(number * kiloToPound).toFixed(3)} pounds | ${number} pounds = ${(number * poundToKilo).toFixed(3)} kilos`
}

/*
Alternatív, paraméteres megoldás:
A kattintásfigyelőt és az Enter-figyelőt, valamint a paraméter nélküli
convert függvényt kellene lecserélni ezekre.

convertBtn.addEventListener("click", function () {
    const inputValue = Number(inputEl.value)
    convert(inputValue)
})

inputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        const inputValue = Number(inputEl.value)
        convert(inputValue)
    }
})

function convert(number) {
    convertLength(number)
    convertVolume(number)
    convertMass(number)
}
*/