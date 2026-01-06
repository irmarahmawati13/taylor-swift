document.addEventListener("DOMContentLoaded", () => {

  /* ===== TIME (AMAN DI SEMUA HALAMAN) ===== */
  const timeEl = document.getElementById("time");
  const dayEl  = document.getElementById("day");
  const dateEl = document.getElementById("date");

  if (timeEl && dayEl && dateEl) {
    function updateTime(){
      const n = new Date();
      timeEl.innerText = n.toLocaleTimeString('id-ID');
      dayEl.innerText  = n.toLocaleDateString('id-ID',{weekday:'long'});
      dateEl.innerText = n.toLocaleDateString('id-ID',{
        day:'2-digit',
        month:'long',
        year:'numeric'
      });
    }
    updateTime();
    setInterval(updateTime,1000);
  }

  /* ===== SCROLL REVEAL ===== */
  const sections = document.querySelectorAll('.section');
  if (sections.length) {
    window.addEventListener('scroll', () => {
      sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          sec.classList.add('show');
        }
      });
    });
  }

  /* ===== NAVBAR AUTO HIDE ===== */
  const nav = document.querySelector("nav");
  if (nav) {
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
      const current = window.scrollY;

      if (current > lastScroll && current > 100) {
        nav.classList.add("hide");
      } else {
        nav.classList.remove("hide");
      }

      lastScroll = current;
    });

    window.addEventListener("mousemove", e => {
      if (e.clientY < 60) {
        nav.classList.remove("hide");
      }
    });
  }

});

/* ===== LIGHTBOX (GLOBAL) ===== */
function openLightbox(src){
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("light-img");
  if (!lightbox || !img) return;

  img.src = src;
  lightbox.classList.add("active");
}

function closeLightbox(){
  const lightbox = document.getElementById("lightbox");
  if (lightbox) lightbox.classList.remove("active");
}
