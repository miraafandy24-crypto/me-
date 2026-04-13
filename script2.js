
document.addEventListener("DOMContentLoaded", function () {

  const chips = document.querySelectorAll(".chip");
  const messages = document.querySelectorAll(".chip-message");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {

      // hide all messages
      messages.forEach(m => m.style.display = "none");

      // get target
      const id = chip.getAttribute("data-target");
      const box = document.getElementById(id);

      if (box) {
        box.style.display = "block";
        box.style.animation = "none";
        box.offsetHeight; // force reflow
        box.style.animation = "fadePop 0.3s ease";
      }
    });
  });

});