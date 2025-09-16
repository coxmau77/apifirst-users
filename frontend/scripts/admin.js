import { apiCall } from "./api.js";

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "signin.html";
}

const headers = { Authorization: `Bearer ${token}` };

const loadUsers = async () => {
  try {
    const users = await apiCall("/admin/users", { headers });
    const tbody = document.getElementById("users-tbody");
    tbody.innerHTML = "";
    users.forEach((user) => {
      const row = `<tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>${user.role}</td>
        <td>${user.status}</td>
        <td>
          <button onclick="editUser('${user.id}')">Edit</button>
          <button onclick="deleteUser('${user.id}')">Delete</button>
        </td>
      </tr>`;
      tbody.innerHTML += row;
    });
  } catch (error) {
    alert("Error loading users: " + error.message);
  }
};

const createUser = async (formData) => {
  try {
    await apiCall("/admin/users", {
      method: "POST",
      headers,
      body: JSON.stringify(formData),
    });
    alert("User created");
    loadUsers();
  } catch (error) {
    alert("Error: " + error.message);
  }
};

const deleteUser = async (id) => {
  if (confirm("Are you sure?")) {
    try {
      await apiCall(`/admin/users/${id}`, {
        method: "DELETE",
        headers,
      });
      alert("User deleted");
      loadUsers();
    } catch (error) {
      alert("Error: " + error.message);
    }
  }
};

const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "signin.html";
};

document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
  document
    .getElementById("create-user-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      await createUser(data);
    });
  document.getElementById("logout-btn").addEventListener("click", logout);
});
