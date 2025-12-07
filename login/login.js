import { 
  validarEmailInstitucional, 
  validarPassword 
} from '../utils/validaciones.js';

let login = [
  {id: 1, email: 'ana@uleam.edu.ec', password: '123456'}
];

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById("loginForm");
  
  if (!loginForm) {
    console.error('Error: No se encontró el formulario de login');
    return;
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    try {
      const emailInput = document.getElementById("email");
      const passwordInput = document.getElementById("password");

      if (!emailInput || !passwordInput) {
        alert("❌ Error: No se encontraron los campos del formulario");
        return;
      }

      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();

      // Validaciones
      const validacionEmail = validarEmailInstitucional(email);
      if (!validacionEmail.valido) {
        return alert(`⚠️ ${validacionEmail.mensaje}`);
      }

      const validacionPassword = validarPassword(password, 6);
      if (!validacionPassword.valido) {
        return alert(`⚠️ ${validacionPassword.mensaje}`);
      }

      // Aquí puedes agregar la lógica de autenticación real
      // Por ahora solo redirige
      alert("✅ Inicio de sesión exitoso. Redirigiendo al panel...");
      window.location.href = "../dashboard/dashboard.html";
    } catch (error) {
      console.error('Error en el login:', error);
      alert("❌ Error al procesar el inicio de sesión. Por favor, intente nuevamente.");
    }
  });
});
