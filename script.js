// Runs when a "See more" button is clicked
function toggleMore(button) {
  // The hidden list is the one right before the button
  var moreList = button.previousElementSibling;

  // Add or remove the "hidden" class (hidden = not shown)
  moreList.classList.toggle("hidden");

  // Change the button text depending on whether the list is shown
  if (moreList.classList.contains("hidden")) {
    button.textContent = "See more";
  } else {
    button.textContent = "See less";
  }
}
