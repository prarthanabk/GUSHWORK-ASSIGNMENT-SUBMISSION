const header = document.getElementById("mainHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.style.top = "0";
  } else {
    header.style.top = "-80px";
  }
});


let index = 0;
const imgs = document.querySelectorAll(".carousel img");

document.querySelector(".next").onclick = () => {
  imgs[index].classList.remove("active");
  index = (index + 1) % imgs.length;
  imgs[index].classList.add("active");
};

document.querySelector(".prev").onclick = () => {
  imgs[index].classList.remove("active");
  index = (index - 1 + imgs.length) % imgs.length;
  imgs[index].classList.add("active");
};