/* GSAP Animations & Interactions */
window.addEventListener('DOMContentLoaded', () => {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Floating emoji parallax
  const floaters = document.querySelectorAll('.floater');
  floaters.forEach((el, i) => {
    const x = 10 + Math.random()*80;
    const y = 10 + Math.random()*70;
    el.style.left = x + '%';
    el.style.top  = y + '%';
    gsap.to(el, {
      y: '+=20',
      duration: 3 + Math.random()*2,
      yoyo: true, repeat: -1, ease: 'sine.inOut', delay: i * 0.2
    });
    gsap.to(el, {
      rotation: '+=8',
      duration: 6 + Math.random()*3,
      yoyo: true, repeat: -1, ease: 'sine.inOut', delay: i * 0.3
    });
  });

  // Reveal on scroll
  gsap.utils.toArray('.section, .card').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 26, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  // Nutrition Modal
  const modal = document.getElementById('nutritionModal');
  const body  = modal.querySelector('.modal-body');

  function openModal(contentHTML) {
    body.innerHTML = contentHTML;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-nutrition').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const fruit = card.dataset.fruit || 'Fruit';
      const facts = JSON.parse(card.dataset.nutrition || '{}');
      const dl = Object.entries(facts).map(([k,v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
      openModal(`<h4 style="margin-top:0">${fruit}</h4><dl>${dl}</dl>`);
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal-close')) {
      closeModal();
    }
  });
});
