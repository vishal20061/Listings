let bar = document.querySelector(".fa-bars");
let nav = document.getElementById("nav-down");
bar.addEventListener("click", () => {
  if (nav.style.display == "inline") {
    nav.style.display = "none";
  }
  else {
    nav.style.display = "inline";
  }
})