<<<<<<< HEAD
const mobile_bars = document.querySelector(".mobile_bars");
const main_menu = document.querySelector(".main_menu");
const menu_links = document.querySelectorAll(".main_menu a"); 

// الوظيفة الخاصة بفتح وغلق المنيو
mobile_bars.addEventListener("click", () => {
  main_menu.classList.toggle("open");
});

menu_links.forEach(link => {
  link.addEventListener("click", () => {
    main_menu.classList.remove("open");
  });
});



window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  
  preloader.classList.add("hidden");
  
  setTimeout(() => {
    preloader.style.display = "none";
  }, 500); 
=======
const mobile_bars = document.querySelector(".mobile_bars");
const main_menu = document.querySelector(".main_menu");
const menu_links = document.querySelectorAll(".main_menu a"); 

// الوظيفة الخاصة بفتح وغلق المنيو
mobile_bars.addEventListener("click", () => {
  main_menu.classList.toggle("open");
});

menu_links.forEach(link => {
  link.addEventListener("click", () => {
    main_menu.classList.remove("open");
  });
});



window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  
  preloader.classList.add("hidden");
  
  setTimeout(() => {
    preloader.style.display = "none";
  }, 500); 
>>>>>>> 9fd786e2bf343004c56462f3dc02499dcf13bb22
});