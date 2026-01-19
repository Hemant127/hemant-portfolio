const toast = document.getElementById("toast");
const year = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

year.textContent = new Date().getFullYear();

function showToast(msg){
  if(!toast) return;
  toast.textContent = msg;
  setTimeout(() => { toast.textContent = ""; }, 2000);
}

async function copyToClipboard(text){
  try{
    await navigator.clipboard.writeText(text);
    showToast("Copied!");
  }catch(e){
    showToast("Copy failed — please copy manually.");
  }
}

document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy));
});

menuBtn?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

function openMail(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  const email = "hemant.gudade@gmail.com";
  const fullSubject = encodeURIComponent(subject);
  const body = encodeURIComponent(`Hi Hemant,\n\n${message}\n\nRegards,\n${name}`);
  window.location.href = `mailto:${email}?subject=${fullSubject}&body=${body}`;
  return false;
}
