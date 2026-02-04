// Save form data to LocalStorage
function saveFormData() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return false;
  }

  let submissions = JSON.parse(localStorage.getItem("submissions"));
  if (!submissions) {
    submissions = [];
  }

  submissions.push({
    name,
    email,
    message
  });

  localStorage.setItem("submissions", JSON.stringify(submissions));

  alert("Form submitted and saved successfully!");

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";

  return false; // page reload stop
}

// Load submissions on submissions.html
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("submissions");
  if (!container) return;

  const submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  if (submissions.length === 0) {
    container.innerHTML = "<p>No submissions yet.</p>";
    return;
  }

  let html = "";
  submissions.forEach((item, index) => {
    html += `
      <div style="background:#fff;padding:15px;margin:15px auto;max-width:600px;border-radius:10px;">
        <strong>${index + 1}. ${item.name}</strong><br>
        <small>${item.email}</small>
        <p>${item.message}</p>
      </div>
    `;
  });

  container.innerHTML = html;
});
