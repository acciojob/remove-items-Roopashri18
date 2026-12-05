const colorSelect = document.getElementById("colorSelect");
const removeButton = document.querySelector('input[type="button"]');

removeButton.addEventListener("click", function () {
    // Remove the currently selected option
    if (colorSelect.selectedIndex >= 0) {
        colorSelect.remove(colorSelect.selectedIndex);
    }
});