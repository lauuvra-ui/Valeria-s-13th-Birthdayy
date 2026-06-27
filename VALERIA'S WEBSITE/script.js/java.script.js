// JavaScript Document
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

const scene = document.querySelector(".invite-scene");

document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 18;
  const y = (e.clientY / window.innerHeight - 0.5) * 18;

  scene.style.transform = `
    rotateY(${x}deg)
    rotateX(${-y}deg)
  `;
});

document.addEventListener("mouseleave", () => {
  scene.style.transform = "rotateY(0deg) rotateX(0deg)";
});

const btn = document.querySelector("button");

btn.addEventListener("mousemove", (e)=>{

    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.background =
    `radial-gradient(circle at ${x}px ${y}px,
    #f6d4e2,
    #dba6bc 60%)`;

});

btn.addEventListener("mouseleave",()=>{

    btn.style.background="#dba6bc";

});

const scene = document.querySelector(".invite-scene");

if (window.innerWidth > 900) {
  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 18;

    scene.style.transform = `
      rotateY(${x}deg)
      rotateX(${-y}deg)
    `;
  });

  document.addEventListener("mouseleave", () => {
    scene.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}