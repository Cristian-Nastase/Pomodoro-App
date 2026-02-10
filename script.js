const timer = document.getElementById("timer");
const settingsButton = document.getElementById("settings");
const settingsDialog = document.getElementById("settings-dialog");


let progress = 20;

console.log(timer);
timer.style.setProperty("--progress", progress + "%");

settingsButton.addEventListener("click", function()
{
    settingsDialog.showModal();
});