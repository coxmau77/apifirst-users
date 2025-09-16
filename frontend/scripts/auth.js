import { apiCall } from "./api.js";

const signup = async (formData) => {
  try {
    const data = await apiCall("/auth/signup", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    // Show success message
    alert("User created successfully");
    // Redirect to signin
    window.location.href = "signin.html";
  } catch (error) {
    // Show error message
    alert("Error: " + error.message);
  }
};

const login = async (formData) => {
  try {
    const data = await apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    // Store token
    localStorage.setItem("token", data.token);
    // Show success message
    alert("Login successful");
    // Redirect to profile or dashboard (for now, back to signin or a new page)
    window.location.href = "profile.html"; // Assuming we'll create this later
  } catch (error) {
    // Show error message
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
