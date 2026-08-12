document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("app-form");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        // Evitamos que se recargue la página por defecto
        event.preventDefault();

        // Obtenemos los valores de los campos principales
        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const company = document.getElementById("company").value.trim();
        const teamSize = document.getElementById("team-size").value;

        // Validaciones básicas
        if (!fullname || !email || !company || !teamSize) {
            alert("Por favor, completa todos los campos obligatorios del formulario.");
            return;
        }

        // Validación sencilla de formato de correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, introduce un correo electrónico corporativo válido.");
            return;
        }

        // Si todo es correcto, simulamos el envío exitoso
        alert(`¡Gracias por postularte, ${fullname}! Tu solicitud para Trackflow ha sido enviada con éxito.`);
        
        // Limpiamos el formulario tras el éxito
        form.reset();
    });
});