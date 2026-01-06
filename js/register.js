const form = document.querySelector("form");

const firstNameOutput = document.querySelector("#first_name_output");
const lastNameOutput = document.querySelector("#last_name_output");
const emailOutput = document.querySelector("#email_output");
const malOutput = document.querySelector("#maloutput");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(form);

  firstNameOutput.textContent = formData.get("first_name");
  lastNameOutput.textContent = formData.get("last_name");
  emailOutput.textContent = formData.get("email");
  malOutput.textContent = formData.get("mal");

  form.reset();
}
