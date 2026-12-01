const burger = document.querySelector("#burger");
const menu = document.querySelector("#nav-links");

burger.onclick = () => {
  const open = burger.classList.toggle("is-active");
  menu.classList.toggle("is-active");
  burger.setAttribute("aria-expanded", open);
};