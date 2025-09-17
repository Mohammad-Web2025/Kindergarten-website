const menutree = document.getElementById("menu-tree");
const textmenu = document.querySelector("#text-menu");
const close = document.querySelector("#close");
menutree.addEventListener("click", () => {
  if ((textmenu.style.display = "none")) {
    textmenu.style.display = "block";
  }
});
close.addEventListener("click", () => {
  textmenu.style.display = "none";
});
