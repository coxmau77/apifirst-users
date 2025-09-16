import { apiCall } from "./api.js";

const signup = async (formData) => {
  try {
    const data = await apiCall("/auth/signup", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    alert("Usuario creado con éxito");
    window.location.href = "signin.html";
  } catch (error) {
    alert("Error: " + error.message);
  }
};

const login = async (formData) => {
  try {
    const data = await apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    localStorage.setItem("token", data.token);
    alert("Inicio de sesión exitoso");
    window.location.href = "/index.html";
  } catch (error) {
    alert("Error: " + error.message);
  }
};

// Event listeners
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      await signup(data);
    });
  }

  const signinForm = document.getElementById("signin-form");
  if (signinForm) {
    signinForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      await login(data);
    });
  }
});

/**
 * Decodes a JWT token to extract its payload.
 * Handles URL-safe base64 encoding.
 * @param {string} token The JWT token.
 * @returns {object|null} The decoded payload object, or null if decoding fails.
 */
function decodeToken(token) {
  try {
    const payloadBase64Url = token.split('.')[1];
    const payloadBase64 = payloadBase64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(payloadBase64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Failed to decode token:', e);
    return null;
  }
}

export { decodeToken };
