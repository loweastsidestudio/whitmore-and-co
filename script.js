
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("inquiry-form");
    const serviceSelect = document.getElementById("service");
    const confirmation = document.getElementById("inquiry-confirmation");
    const resetButton = document.getElementById("reset-inquiry");

    // Automatically select a service from the URL.

    if (serviceSelect) {

        const params = new URLSearchParams(window.location.search);
        const selectedService = params.get("service");

        const validServices = [
            "architecture",
            "interiors",
            "restoration"
        ];

        if (validServices.includes(selectedService)) {
            serviceSelect.value = selectedService;
        }
    }

    // Demonstration form submission.
    // No information is transmitted or stored.

    if (form && confirmation) {

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            form.reset();
            form.hidden = true;
            confirmation.hidden = false;

            confirmation.focus();
        });
    }

    // Allow visitors to complete another demonstration inquiry.

    if (resetButton && form && confirmation) {

        resetButton.addEventListener("click", () => {

            confirmation.hidden = true;
            form.hidden = false;

            document.getElementById("first-name").focus();
        });
    }

});
