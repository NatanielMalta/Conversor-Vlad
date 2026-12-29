const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencyFrom = document.querySelector(".currency-from")
const currencyFromImg = document.querySelector(".currency-from-img")
//-------------------------------------------------------// oque faz tudo acontecer o começo de todo inicio
function convertValues() {
    const inputCurrencyValue = Number(document.querySelector(".input-currency").value)
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueToConverted = document.querySelector(".currency-value")
    //-------------------------------------------------------// ---- oque eu entendo por ação
    const dolarToday = 5.2
    const euroToday = 6.2
    const realToday = 1
    const bitcoinToday = 350000

    //-------------------------------------------------------// { ( 2 )] ____ começo de poder e aqui
    let valueInReal = inputCurrencyValue


    if (currencyFrom.value == "dolar") {
        valueInReal = inputCurrencyValue * dolarToday
    }

    if (currencyFrom.value == "euro") {
        valueInReal = inputCurrencyValue * euroToday
    }

    if (currencyFrom.value == "bitcoin") {
        valueInReal = inputCurrencyValue * bitcoinToday
    }

    //-------------------------------------------------------// 2


    //-------------------------------------------------------// 3

    let convertedValue = valueInReal

    if (currencySelect.value == "dolar") {
        convertedValue = valueInReal / dolarToday
    }

    if (currencySelect.value == "euro") {
        convertedValue = valueInReal / euroToday
    }

    if (currencySelect.value == "bitcoin") {
        convertedValue = valueInReal / bitcoinToday
    }

    currencyValueToConvert.innerHTML = inputCurrencyValue.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })

    currencyValueToConverted.innerHTML = convertedValue.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })
}
//-------------------------------------------------------// 3
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dolar americano"
        currencyImage.src = "./assets/dolar.png"
    }
    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }
    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real brasileiro"
        currencyImage.src = "./assets/brasil 2.png"
    }
    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin 1.png"
    }
    convertValues()
}
//-------------------------------------------------------// 4
function changecurrencyFrom() {
    if (currencyFrom.value == "real") {
        currencyFromImg.src = "./assets/brasil 2.png"
    }

    if (currencyFrom.value == "dolar") {
        currencyFromImg.src = "./assets/dolar.png"
    }
}
//-------------------------------------------------------// 4
currencyFrom.addEventListener("change", changecurrencyFrom)
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)