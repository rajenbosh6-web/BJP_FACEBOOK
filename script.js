const btn = document.getElementById("checkBtn");
const statusText = document.getElementById("status");

btn.addEventListener("click", () => {

    statusText.textContent = "Checking account status...";

    setTimeout(() => {
        statusText.textContent = "No issues found. Your account is active.";
    }, 2000);

});