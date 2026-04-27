function numberValue(id) {
    return Number(document.getElementById(id).value) || 0;
}

function initCalculator() {
    const button = document.getElementById("calculateSum");
    if (!button) {
        return;
    }

    button.addEventListener("click", function () {
        const sum = numberValue("firstNumber") + numberValue("secondNumber");
        document.getElementById("sumResult").textContent = sum;
    });
}

function initPetrol() {
    const button = document.getElementById("countPetrol");
    if (!button) {
        return;
    }

    button.addEventListener("click", function () {
        const kilometers = numberValue("kilometers");
        const litres = kilometers * 7 / 100;
        document.getElementById("petrolResult").textContent = "Consumption is " + litres.toFixed(2) + " litres";
    });
}

function initTravel() {
    const button = document.getElementById("countTravel");
    if (!button) {
        return;
    }

    const dailyCosts = {
        Finland: 30,
        Sweden: 40,
        Norway: 50
    };

    button.addEventListener("click", function () {
        const kilometers = numberValue("travelKilometers");
        const days = numberValue("travelDays");
        const country = document.getElementById("country").value;
        const total = kilometers * 0.5 + days * dailyCosts[country];
        document.getElementById("travelResult").textContent = "Sum of expenses is " + total + "€";
    });
}

function initCurrency() {
    const firstAmount = document.getElementById("firstAmount");
    const secondAmount = document.getElementById("secondAmount");
    if (!firstAmount || !secondAmount) {
        return;
    }

    const firstCurrency = document.getElementById("firstCurrency");
    const secondCurrency = document.getElementById("secondCurrency");
    const euroRates = {
        EUR: 1,
        USD: 0.9,
        GBP: 1.2
    };

    function convert(amount, fromCurrency, toCurrency) {
        const euros = amount * euroRates[fromCurrency];
        return euros / euroRates[toCurrency];
    }

    function roundMoney(value) {
        return Math.round(value * 100) / 100;
    }

    function updateSecond() {
        secondAmount.value = roundMoney(convert(Number(firstAmount.value) || 0, firstCurrency.value, secondCurrency.value));
    }

    function updateFirst() {
        firstAmount.value = roundMoney(convert(Number(secondAmount.value) || 0, secondCurrency.value, firstCurrency.value));
    }

    firstAmount.addEventListener("input", updateSecond);
    firstCurrency.addEventListener("change", updateSecond);
    secondAmount.addEventListener("input", updateFirst);
    secondCurrency.addEventListener("change", updateFirst);
}

function initMathGame() {
    const sendButton = document.getElementById("sendAnswer");
    if (!sendButton) {
        return;
    }

    const first = document.getElementById("mathFirst");
    const second = document.getElementById("mathSecond");
    const answer = document.getElementById("answer");
    const task = document.getElementById("taskNumber");
    const points = document.getElementById("points");
    const gameArea = document.getElementById("gameArea");
    const finalResult = document.getElementById("finalResult");
    let currentTask = 1;
    let score = 0;
    let correctAnswer = 0;

    function nextTask() {
        first.textContent = Math.floor(Math.random() * 10) + 1;
        second.textContent = Math.floor(Math.random() * 10) + 1;
        correctAnswer = Number(first.textContent) + Number(second.textContent);
        task.textContent = currentTask;
        points.textContent = score;
        answer.value = "";
        answer.focus();
    }

    sendButton.addEventListener("click", function () {
        if (Number(answer.value) === correctAnswer) {
            score++;
        }

        if (currentTask === 5) {
            gameArea.classList.add("hidden");
            finalResult.classList.remove("hidden");
            finalResult.textContent = "Final result: " + score + " / 5 points";
            return;
        }

        currentTask++;
        nextTask();
    });

    answer.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendButton.click();
        }
    });

    nextTask();
}

initCalculator();
initPetrol();
initTravel();
initCurrency();
initMathGame();
