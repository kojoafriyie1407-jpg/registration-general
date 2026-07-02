const registrationForm = document.querySelector("#registrationForm");
const registrationPage = document.querySelector("#registrationPage");
const programLineup = document.querySelector("#programLineup");
const guestGreeting = document.querySelector("#guestGreeting");
const formMessage = document.querySelector("#formMessage");
const registeredAt = document.querySelector("#registeredAt");

function showLineup(fullName) {
  guestGreeting.textContent = `Welcome, ${fullName}`;
  registrationPage.classList.add("is-hidden");
  programLineup.classList.remove("is-hidden");
  programLineup.classList.add("lineup-reveal");
}

registrationForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.querySelector("#fullName").value.trim();
  const contact = document.querySelector("#contact").value.trim();
  const submitButton = registrationForm.querySelector("button");

  if (!fullName || !contact) {
    formMessage.textContent = "Please enter your name and contact.";
    return;
  }

  registeredAt.value = new Date().toLocaleString();
  formMessage.textContent = "";
  submitButton.disabled = true;
  submitButton.textContent = "Registering...";

  try {
    await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams(new FormData(registrationForm)).toString()
    });

    showLineup(fullName);
  } catch (error) {
    formMessage.textContent = "Registration saves online after you deploy this site on Netlify.";
    submitButton.disabled = false;
    submitButton.textContent = "Register & View Lineup";
  }
});
