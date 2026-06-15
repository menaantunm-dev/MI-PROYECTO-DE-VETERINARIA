document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    const confirmModalElement = document.getElementById("confirmModal");
    const confirmModal = new bootstrap.Modal(confirmModalElement);
    let formSubmittedFlag = false;

    // Validación interactiva y captura del submit del formulario
    contactForm.addEventListener("submit", function (event) {
        // Detiene el comportamiento si el formulario nativo de Bootstrap detecta invalidez
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            contactForm.classList.add("was-validated");
            return;
        }

        // Activamos la bandera indicando que el usuario procedió con un envío válido
        formSubmittedFlag = true;
    });

    // Evento global enfocado en detectar el retorno de foco al navegador
    window.addEventListener("focus", function () {
        // Si el formulario fue procesado y el usuario vuelve a la ventana, gatillamos el modal simulado
        if (formSubmittedFlag) {
            confirmModal.show();
            
            // Limpieza del estado del formulario de manera limpia y segura
            contactForm.reset();
            contactForm.classList.remove("was-validated");
            formSubmittedFlag = false;
        }
    });
});