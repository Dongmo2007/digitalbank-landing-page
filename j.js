let nav = document.querySelector("nav");
let ul = document.querySelector("nav ul");
let item = document.querySelectorAll("nav ul li");
let items = document.querySelectorAll("nav ul li a");
let anim = document.querySelector(".anim");
let hamb = document.querySelector(".hamb");
let isOpen = false;
hamb.addEventListener("click", function () {
  if (!isOpen) {
    console.log("click");
    anim.classList.add("enter");
    ul.style.display = "flex";
    ul.className = "uli";
    item.forEach((li) => {
      li.className = "lii";
    });
    items.forEach((its) => {
      its.className = "lia";
    });
    document.body.className = "noscroll";
    hamb.src = "images/icon-close.svg";
  } else {
    anim.classList.remove("enter");
    ul.style.display = "none";
    document.body.className = "scroll";
    hamb.src = "images/icon-hamburger.svg";
    console.log("remove click");
  }
  isOpen = !isOpen;
});
