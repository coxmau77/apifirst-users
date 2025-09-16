import { apiCall } from "./api.js";
import { decodeToken } from "./auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const user = token ? decodeToken(token) : null;

  // Security Guard: Check for admin/super role
  if (!user || (user.role !== 'admin' && user.role !== 'super')) {
    document.body.innerHTML = `
      <div class="container" style="text-align: center; padding-top: 50px;">
          <header>
              <h1>Acceso Denegado</h1>
          </header>
          <main>
              <p>No tienes los permisos necesarios para ver esta página.</p>
              <p>Por favor, <a href="/pages/signin.html">inicia sesión</a> como administrador.</p>
          </main>
      </div>
    `;
    return;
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
            <button onclick="editUser('${user.id}')">Editar</button>
            <button onclick="deleteUser('${user.id}')">Eliminar</button>
          </td>
        </tr>`;
        tbody.innerHTML += row;
      });
    } catch (error) {
      alert("Error al cargar usuarios: " + error.message);
    }
  };

  const createUser = async (formData) => {
    try {
      await apiCall("/admin/users", {
        method: "POST",
        headers,
        body: JSON.stringify(formData),
      });
      alert("Usuario creado con éxito");
      loadUsers();
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  window.deleteUser = async (id) => {
    if (confirm("¿Estás seguro de que quieres eliminar este usuario?")) {
      try {
        await apiCall(`/admin/users/${id}`, {
          method: "DELETE",
          headers,
        });
        alert("Usuario eliminado con éxito");
        loadUsers();
      } catch (error) {
        alert("Error: " + error.message);
      }
    }
  };

  window.editUser = (id) => {
    alert(`La funcionalidad para editar el usuario ${id} aún no está implementada.`);
  };

  loadUsers();
  document
    .getElementById("create-user-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      await createUser(data);
    });
});
