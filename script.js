const form = document.getElementById("contactForm");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", function(e){

```
e.preventDefault();

error.textContent = "";
success.textContent = "";

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const phone = document.getElementById("phone").value.trim();
const message = document.getElementById("message").value.trim();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;

if(name === "" || email === "" || phone === "" || message === ""){
    error.textContent = "Please fill in all fields.";
    return;
}

if(!emailPattern.test(email)){
    error.textContent = "Please enter a valid email address.";
    return;
}

if(!phonePattern.test(phone)){
    error.textContent = "Phone number must contain exactly 10 digits.";
    return;
}

success.textContent = "✓ Message submitted successfully!";

form.reset();

setTimeout(() => {
    success.textContent = "";
}, 4000);
```

});

/* Dark / Light Mode Toggle */

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {

```
document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode")){
    toggleBtn.textContent = "☀️";
} else {
    toggleBtn.textContent = "🌙";
}
```

});


