/* ============================================================
   WanderLux - trip cost calculator
   Estimated cost = daily rate x travellers x days x style multiplier
   ============================================================ */

// Daily rate per traveller in Australian dollars
var destinationRates = {
    bali: 220,
    paris: 320,
    tokyo: 290,
    maldives: 420,
    dubai: 310,
    sydney: 250
};

// Friendly names used in the result sentence
var destinationNames = {
    bali: "Bali",
    paris: "Paris",
    tokyo: "Tokyo",
    maldives: "the Maldives",
    dubai: "Dubai",
    sydney: "Sydney"
};

var travelStyleMultipliers = {
    budget: 0.85,
    standard: 1,
    luxury: 1.45
};

var travelStyleNames = {
    budget: "Budget",
    standard: "Standard",
    luxury: "Luxury"
};

var calculatorForm = document.getElementById("calculatorForm");
var resetButton = document.getElementById("resetButton");

if (calculatorForm) {
    calculatorForm.addEventListener("submit", function (event) {
        event.preventDefault();
        calculateTripCost();
    });
}

if (resetButton) {
    resetButton.addEventListener("click", resetCalculator);
}

/* Show an error message under a field */
function showFieldError(fieldId, errorId, message) {
    document.getElementById(fieldId).classList.add("has-error");
    document.getElementById(errorId).textContent = message;
}

/* Clear all calculator error messages before checking again */
function clearCalculatorErrors() {
    var fields = ["destinationField", "travellersField", "daysField", "styleField"];
    var errors = ["destinationError", "travellersError", "daysError", "styleError"];

    for (var i = 0; i < fields.length; i++) {
        document.getElementById(fields[i]).classList.remove("has-error");
        document.getElementById(errors[i]).textContent = "";
    }
}

/* Format a number as Australian currency, for example $2,450 */
function formatCurrency(amount) {
    return "$" + Math.round(amount).toLocaleString("en-AU");
}

/* Calculate estimated trip cost */
function calculateTripCost() {
    clearCalculatorErrors();

    var destination = document.getElementById("destination").value;
    var travellers = parseInt(document.getElementById("travellers").value, 10);
    var days = parseInt(document.getElementById("days").value, 10);
    var travelStyle = document.getElementById("travelStyle").value;

    var isValid = true;

    if (destination === "") {
        showFieldError("destinationField", "destinationError", "Please choose a destination.");
        isValid = false;
    }

    if (isNaN(travellers)) {
        showFieldError("travellersField", "travellersError", "Please enter the number of travellers.");
        isValid = false;
    } else if (travellers < 1) {
        showFieldError("travellersField", "travellersError", "There must be at least 1 traveller.");
        isValid = false;
    } else if (travellers > 12) {
        showFieldError("travellersField", "travellersError", "For groups over 12 please contact us directly.");
        isValid = false;
    }

    if (isNaN(days)) {
        showFieldError("daysField", "daysError", "Please enter the number of days.");
        isValid = false;
    } else if (days < 1) {
        showFieldError("daysField", "daysError", "The trip must be at least 1 day.");
        isValid = false;
    } else if (days > 60) {
        showFieldError("daysField", "daysError", "Please enter 60 days or fewer.");
        isValid = false;
    }

    if (travelStyle === "") {
        showFieldError("styleField", "styleError", "Please choose a travel style.");
        isValid = false;
    }

    if (!isValid) {
        hideResult();
        return;
    }

    // Work out the estimate
    var dailyRate = destinationRates[destination];
    var multiplier = travelStyleMultipliers[travelStyle];
    var baseCost = dailyRate * travellers * days;
    var estimatedCost = baseCost * multiplier;
    var costPerTraveller = estimatedCost / travellers;

    displayResult(destination, travellers, days, travelStyle, dailyRate, baseCost, multiplier, estimatedCost, costPerTraveller);
}

/* Put the numbers into the result card */
function displayResult(destination, travellers, days, travelStyle, dailyRate, baseCost, multiplier, estimatedCost, costPerTraveller) {
    var travellerWord = travellers === 1 ? "traveller" : "travellers";
    var dayWord = days === 1 ? "day" : "days";

    document.getElementById("resultTotal").textContent = formatCurrency(estimatedCost);
    document.getElementById("resultSentence").textContent =
        "Estimated cost for " + travellers + " " + travellerWord + " to " + destinationNames[destination] +
        " for " + days + " " + dayWord + ": " + formatCurrency(estimatedCost) +
        " – " + travelStyleNames[travelStyle] + " Travel Package.";

    document.getElementById("breakdownRate").textContent = formatCurrency(dailyRate);
    document.getElementById("breakdownTravellers").textContent = travellers;
    document.getElementById("breakdownDays").textContent = days;
    document.getElementById("breakdownBase").textContent = formatCurrency(baseCost);
    document.getElementById("breakdownMultiplier").textContent = multiplier.toFixed(2);
    document.getElementById("breakdownPerPerson").textContent = formatCurrency(costPerTraveller);

    document.getElementById("resultPlaceholder").hidden = true;
    document.getElementById("resultDetails").hidden = false;
}

/* Hide the result and show the placeholder text again */
function hideResult() {
    document.getElementById("resultPlaceholder").hidden = false;
    document.getElementById("resultDetails").hidden = true;
}

/* Reset button - clear the form and the result */
function resetCalculator() {
    calculatorForm.reset();
    clearCalculatorErrors();
    hideResult();
    document.getElementById("destination").focus();
}
