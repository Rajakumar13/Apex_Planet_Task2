// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMsg = document.getElementById("formMsg");

  // Check empty fields
  if (name === "" || email === "" || message === "") {
    formMsg.style.color = "red";
    formMsg.textContent = "All fields are required!";
    return;
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMsg.style.color = "red";
    formMsg.textContent = "Enter a valid email address!";
    return;
  }

  formMsg.style.color = "green";
  formMsg.textContent = "Form submitted successfully!";
});

// TODO LIST
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value.trim();

  if (taskText === "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    ${taskText}
    <button onclick="this.parentElement.remove()">Delete</button>
  `;

  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}