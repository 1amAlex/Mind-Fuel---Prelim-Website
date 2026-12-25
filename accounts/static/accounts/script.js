const $ = s => document.querySelector(s);

addEventListener("click", e => {
  const btn = e.target.closest("[data-act='eye']");
  if (!btn) return;
  const input = btn.previousElementSibling;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? "\ue6be" : "\ue6bd";
});

const menu = $("#menu");
if (menu) {
  const setMenu = open => {
    document.body.classList.toggle("closed", !open);
    menu.setAttribute("aria-expanded", open);
  };
  setMenu(innerWidth > 700);
  menu.onclick = () => {
    const open = document.body.classList.contains("closed");
    setMenu(open);
  };
}

const toast = $("#toast");
if (toast) {
  toast.textContent = toast.textContent.trim();
  if (toast.textContent) {
    if (toast.classList.contains("success")) toast.classList.add("ok");
    setTimeout(() => { toast.textContent = ""; }, 3000);
  }
}




