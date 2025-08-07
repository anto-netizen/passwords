    const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthMsg = document.getElementById("strength-msg");

password.addEventListener("input", () => {
    const val = password.value;
    let strength = 0;

    // Criteria
    if (val.length >= 6) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    if (val.length >= 10) strength++;

    // Update UI
    if (val === "") {
    strengthBar.style.width = "0";
    strengthMsg.textContent = "";
    } else if (strength <= 2) {
    strengthBar.className = "strength weak";
    strengthMsg.textContent = "Weak Password ❌";
    strengthMsg.style.color = "red";
    } else if (strength === 3 || strength === 4) {
    strengthBar.className = "strength medium";
    strengthMsg.textContent = "Medium Strength ⚠️";
    strengthMsg.style.color = "orange";
    } else {
    strengthBar.className = "strength strong";
    strengthMsg.textContent = "Strong Password ✅";
    strengthMsg.style.color = "green";
    }
});
