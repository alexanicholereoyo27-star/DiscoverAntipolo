// =======================================================
// 🏥 Discover Antipolo — HospitalInteractions (with Inheritance)
// =======================================================

// 🌿 Base Class: InteractionBase
// This defines shared functionality for interactive pages
class InteractionBase {
  constructor() {
    this.scrollReveal();
  }

  // ✨ Smooth scroll animation for any page
  scrollReveal() {
    if (typeof ScrollReveal !== "undefined") {
      ScrollReveal().reveal('.hospital-card', {
        duration: 1000,
        distance: '60px',
        origin: 'bottom',
        interval: 200,
        easing: 'ease-out'
      });
    }
  }

  // Shared utility function for creating comment elements
  createCommentElement(text) {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.textContent = `💭 ${text}`;
    return div;
  }
}

// 🏥 Child Class: HospitalInteractions (inherits from InteractionBase)
class HospitalInteractions extends InteractionBase {
  constructor() {
    super(); // inherits scrollReveal() + shared utilities
    this.toggleDetails();
    this.initRatings();
    this.initComments();
  }

  // 🩺 Show/Hide More Details
  toggleDetails() {
    document.querySelectorAll('.show-details-btn').forEach(button => {
      button.addEventListener('click', () => {
        const card = button.closest('.hospital-card');
        const extra = card.querySelector('.hospital-extra');
        extra.classList.toggle('hidden');
        button.textContent = extra.classList.contains('hidden')
          ? '🏥 Click here for more details'
          : '⬆️ Hide details';
      });
    });
  }

  // ⭐ Hospital Rating System
  initRatings() {
    document.querySelectorAll('.hospital-stars').forEach(starGroup => {
      const stars = starGroup.querySelectorAll('.star');
      const result = starGroup.parentElement.querySelector('.rating-result');

      stars.forEach(star => {
        star.addEventListener('click', () => {
          const value = star.dataset.value;
          stars.forEach(s => s.classList.remove('active'));
          for (let i = 0; i < value; i++) stars[i].classList.add('active');
          result.textContent = `You rated this hospital ${value} ★`;
        });
      });
    });
  }

  // 💬 Hospital Comment System
  initComments() {
    document.querySelectorAll('.post-comment').forEach(btn => {
      btn.addEventListener('click', () => {
        const textarea = btn.previousElementSibling;
        const list = btn.nextElementSibling;
        const comment = textarea.value.trim();

        if (!comment) {
          alert('Please write a comment before posting!');
          return;
        }

        const newComment = this.createCommentElement(comment);
        list.appendChild(newComment);
        textarea.value = '';
      });
    });
  }
}

// ⚙️ Initialize on page load
document.addEventListener('DOMContentLoaded', () => new HospitalInteractions());

// 🧩 Optional: Smooth reveal for fallback browsers
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".hospital-card");

  const reveal = () => {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        card.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", reveal);
  reveal();
});
