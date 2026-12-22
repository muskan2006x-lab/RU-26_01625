const toggleBtn = document.getElementById("toggleBtn");
const extraInfo = document.getElementById("extra-info");

toggleBtn.addEventListener("click", function () {
    if (extraInfo.style.display === "none" || extraInfo.style.display === "") {
        extraInfo.style.display = "block";
        toggleBtn.textContent = "Hide Details";
    } else {
        extraInfo.style.display = "none";
        toggleBtn.textContent = "Show More Details";
    }
});
