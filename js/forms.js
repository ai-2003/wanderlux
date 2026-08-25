/* ============================================================
   WanderLux - form validation
   Used by the appointment request form and the contact form.
   ============================================================ */

/* ---------- Small helpers shared by both forms ---------- */

function setError(fieldId, errorId, message) {
    document.getElementById(fieldId).classList.add("has-error");
    document.getElementById(errorId).textContent = message;
}

function clearError(fieldId, errorId) {
    document.getElementById(fieldId).classList.remove("has-error");
    document.getElementById(errorId).textContent = "";
}

function isValidEmail(email) {
    // Something before the @, something after it, then a dot and at least two letters
    var pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
}

function isValidPhone(phone) {
    // Allow spaces, brackets, dashes and an optional leading +
    var digitsOnly = phone.replace(/[\s()\-+]/g, "");
    return /^[0-9]{8,15}$/.test(digitsOnly);
}

function showFormMessage(elementId, text, type) {
    var box = document.getElementById(elementId);
    box.textContent = text;
    box.className = "form-message " + type;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
}

function hideFormMessage(elementId) {
    var box = document.getElementById(elementId);
    box.textContent = "";
    box.className = "form-message";
}

/* ============================================================
   Appointment request form
   ============================================================ */
var appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    // Stop people picking a date that has already been
    var dateInput = document.getElementById("apptDate");
    dateInput.min = todayAsText();

    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (validateAppointmentForm()) {
            showFormMessage("appointmentMessage",
                "Thank you. Your appointment request has been received and a consultant will confirm your time within one business day.",
                "success");
            appointmentForm.reset();
        }
    });
}

/* Return today's date as yyyy-mm-dd, which is what a date input expects */
function todayAsText() {
    var today = new Date();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var day = String(today.getDate()).padStart(2, "0");
    return today.getFullYear() + "-" + month + "-" + day;
}

function validateAppointmentForm() {
    hideFormMessage("appointmentMessage");

    var fields = [
        ["apptNameField", "apptNameError"],
        ["apptEmailField", "apptEmailError"],
        ["apptPhoneField", "apptPhoneError"],
        ["apptDateField", "apptDateError"],
        ["apptMessageField", "apptMessageError"]
    ];
    for (var i = 0; i < fields.length; i++) {
        clearError(fields[i][0], fields[i][1]);
    }

    var name = document.getElementById("apptName").value.trim();
    var email = document.getElementById("apptEmail").value.trim();
    var phone = document.getElementById("apptPhone").value.trim();
    var date = document.getElementById("apptDate").value;
    var message = document.getElementById("apptMessage").value.trim();

    var isValid = true;

    if (name === "") {
        setError("apptNameField", "apptNameError", "Please enter your full name.");
        isValid = false;
    } else if (name.length < 2) {
        setError("apptNameField", "apptNameError", "Please enter at least 2 characters.");
        isValid = false;
    }

    if (email === "") {
        setError("apptEmailField", "apptEmailError", "Please enter your email address.");
        isValid = false;
    } else if (!isValidEmail(email)) {
        setError("apptEmailField", "apptEmailError", "Please enter a valid email address, for example name@example.com.");
        isValid = false;
    }

    if (phone === "") {
        setError("apptPhoneField", "apptPhoneError", "Please enter a phone number.");
        isValid = false;
    } else if (!isValidPhone(phone)) {
        setError("apptPhoneField", "apptPhoneError", "Please enter a phone number with 8 to 15 digits.");
        isValid = false;
    }

    if (date === "") {
        setError("apptDateField", "apptDateError", "Please choose a preferred date.");
        isValid = false;
    } else if (date < todayAsText()) {
        setError("apptDateField", "apptDateError", "Please choose today's date or a date in the future.");
        isValid = false;
    }

    if (message === "") {
        setError("apptMessageField", "apptMessageError", "Please tell us a little about your trip.");
        isValid = false;
    } else if (message.length < 10) {
        setError("apptMessageField", "apptMessageError", "Please write at least 10 characters.");
        isValid = false;
    }

    return isValid;
}

/* ============================================================
   Contact form - validated here, then sent with Web3Forms
   ============================================================ */
var contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateContactForm()) {
            return;
        }

        var accessKey = contactForm.querySelector('input[name="access_key"]').value;

        // The project ships without a key so nobody else's inbox is used by mistake
        if (accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
            showFormMessage("contactMessage",
                "Your message passed validation, but the contact form is not connected to an inbox yet. Add a free Web3Forms access key in contact.html to start receiving messages (see README.md).",
                "failure");
            return;
        }

        sendContactForm();
    });
}

function validateContactForm() {
    hideFormMessage("contactMessage");

    var fields = [
        ["contactNameField", "contactNameError"],
        ["contactEmailField", "contactEmailError"],
        ["contactSubjectField", "contactSubjectError"],
        ["contactMessageField", "contactMessageError"]
    ];
    for (var i = 0; i < fields.length; i++) {
        clearError(fields[i][0], fields[i][1]);
    }

    var name = document.getElementById("contactName").value.trim();
    var email = document.getElementById("contactEmail").value.trim();
    var subject = document.getElementById("contactSubject").value.trim();
    var message = document.getElementById("contactMessageText").value.trim();

    var isValid = true;

    if (name === "") {
        setError("contactNameField", "contactNameError", "Please enter your name.");
        isValid = false;
    }

    if (email === "") {
        setError("contactEmailField", "contactEmailError", "Please enter your email address.");
        isValid = false;
    } else if (!isValidEmail(email)) {
        setError("contactEmailField", "contactEmailError", "Please enter a valid email address.");
        isValid = false;
    }

    if (subject === "") {
        setError("contactSubjectField", "contactSubjectError", "Please enter a subject.");
        isValid = false;
    }

    if (message === "") {
        setError("contactMessageField", "contactMessageError", "Please write your message.");
        isValid = false;
    } else if (message.length < 10) {
        setError("contactMessageField", "contactMessageError", "Please write at least 10 characters.");
        isValid = false;
    }

    return isValid;
}

/* Send the form data to Web3Forms and show the result on the page */
function sendContactForm() {
    var submitButton = document.getElementById("contactSubmit");
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    var formData = new FormData(contactForm);

    fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.success) {
                showFormMessage("contactMessage",
                    "Thank you for your message. It has been sent to our team and we will reply within one business day.",
                    "success");
                contactForm.reset();
            } else {
                showFormMessage("contactMessage",
                    "Sorry, your message could not be sent. Please try again or email us at hello@wanderlux.example.com.",
                    "failure");
            }
        })
        .catch(function () {
            showFormMessage("contactMessage",
                "Sorry, we could not reach the mail service. Please check your internet connection and try again.",
                "failure");
        })
        .then(function () {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        });
}
