let amout = document.getElementById("bill"),
    Custom = document.getElementById("tip"),
    people = document.getElementById("people"),
    tipOptions = document.querySelectorAll(".tip-option"),
    totalAmount = document.getElementById("total-amount"),
    tipAmount = document.getElementById("tip-amount"),
    resetBtn = document.querySelector(".reset"),
    errorMsg = document.querySelectorAll(".error"),
    tipPercent = 15,
    billAmount = 0,
    numberOfPeople = 1;


function calculateSplit(bill = 0, tipPercent = 0, people = 0) {
    let tip = bill * (tipPercent / 100);

    let perPerson = tip / people;
    let total = bill / people + perPerson;
    return {
        tip: tip.toFixed(2) || "0.00",
        total: total.toFixed(2) || "0.00",
        perPerson: perPerson.toFixed(2) || "0.00",
    };
}
tipOptions.forEach((option) => {
    option.addEventListener("click", () => {
        tipOptions.forEach((option) => {
            option.classList.remove("selected");
        })
        option.classList.add("selected");
        Custom.value = "";
        errorMsg[1].style.display = "none";
        tipPercent = parseFloat(option.getAttribute("data-tip"));

        updateResults();
    });
});
Custom.addEventListener("input", () => {
    tipOptions.forEach((option) => {
        option.classList.remove("selected");
    })
    try {

        if (parseFloat(Custom.value) < 0 || isNaN(+(Custom.value))) {
            throw new Error("Invalid Input");
        }
        errorMsg[1].style.display = "none";
        tipPercent = parseFloat(Custom.value) || 0;
        Custom.style.border = "2px solid hsl(184, 14%, 56%)";

    } catch (error) {
        errorMsg[1].style.display = "block";
        Custom.style.border = "2px solid rgb(235, 76, 32)";
    }
    updateResults();
});
amout.addEventListener("input", () => {
    try {

        if (parseFloat(amout.value) <= 0 || isNaN(+(amout.value))) {
            throw new Error("Invalid Input");
        }
        errorMsg[0].style.display = "none";
        amout.style.border = "2px solid hsl(184, 14%, 56%)";
        billAmount = parseFloat(amout.value.trim()) || 0;

    } catch (error) {
        errorMsg[0].style.display = "block";
        amout.style.border = "2px solid rgb(235, 76, 32)";
    }
    updateResults();
});
people.addEventListener("input", () => {
    try {

        if (parseFloat(people.value) <= 0 || isNaN(+(people.value))) {
            throw new Error("Invalid Input");
        }
        errorMsg[2].style.display = "none";
        people.style.border = "2px solid hsl(184, 14%, 56%)";
        numberOfPeople = parseFloat(people.value) || 1;

    } catch (error) {
        errorMsg[2].style.display = "block";
        people.style.border = "2px solid rgb(235, 76, 32)";
    }
    updateResults();
});
function updateResults() {
    const results = calculateSplit(billAmount, tipPercent, numberOfPeople) || { tip: "0.00", total: "0.00", perPerson: "0.00" };
    tipAmount.textContent = `$${results.perPerson ?? "0.00"}`;
    totalAmount.textContent = `$${results.total || "0.00"}`;
}
resetBtn.addEventListener("click", () => {
    amout.value = "";
    Custom.value = "";
    people.value = "";
    tipPercent = 15;
    billAmount = 0;
    numberOfPeople = 1;
    tipOptions.forEach((option) => {
        option.classList.remove("selected");
    })
    tipOptions[2].classList.add("selected");
    errorMsg.forEach((msg) => {
        msg.style.display = "none";
    }
    )
    updateResults();
})