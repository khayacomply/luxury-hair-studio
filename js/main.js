/* main.js */
/* ✅ Replace with your real WhatsApp number when live */
const WHATSAPP_NUMBER = '+1234567890'; // Marketplace placeholder

document.addEventListener('DOMContentLoaded', function () {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 800, once: true });
  }

  // WhatsApp button logic
  const waBtn = document.getElementById('whatsapp-float-btn');
  const waPopup = document.getElementById('whatsapp-popup');

  if (waBtn) {
    waBtn.addEventListener('click', function () {
      const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, ''); // Strips non-digits
      const url = `https://wa.me/${cleanNumber}`; // ✅ NO EXTRA SPACES
      window.open(url, '_blank');
    });
  }

  // Close popup when clicking elsewhere
  document.addEventListener('click', function (e) {
    if (!waPopup || !waPopup.classList.contains('visible')) return;
    if (!waPopup.contains(e.target) && e.target !== waBtn) {
      waPopup.classList.remove('visible');
    }
  });

  // Lightbox (simplified)
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const src = this.tagName === 'IMG' ? this.src : this.querySelector('img').src;
      openLightbox(src);
    });
  });

  // Carousel swipe (Bootstrap 5 compatible)
  document.querySelectorAll('.carousel').forEach(car => {
    let startX = 0;
    car.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
    car.addEventListener('touchend', e => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 50) {
        const bsCarousel = bootstrap.Carousel.getInstance(car) || new bootstrap.Carousel(car);
        bsCarousel[diff > 0 ? 'next' : 'prev']();
      }
    }, { passive: true });
  });

  // Load products with mock data (uses your existing gallery images)
  if (document.getElementById('wigs-container') || document.getElementById('braids-container')) {
    loadProducts();
  }
});

// Simple lightbox with "X" close button
function openLightbox(src) {
  const overlay = document.createElement('div');
  overlay.id = 'simple-lightbox';
  overlay.style.cssText = `
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0, 0, 0, 0.92);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    padding: 20px;
  `;

  const img = document.createElement('img');
  img.src = src;
  img.alt = "Gallery image";
  img.style.cssText = `
    max-width: 90%;
    max-height: 90vh;
    border-radius: 12px;
    box-shadow: 0 12px 40px rgba(106, 13, 173, 0.5);
    object-fit: cover;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.cssText = `
    position: absolute;
    top: 24px;
    right: 24px;
    background: rgba(0, 0, 0, 0.6);
    color: #FF69B4;
    border: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
    z-index: 2001;
  `;
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    overlay.remove();
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  overlay.appendChild(img);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);
}

// Fallback scroll animation
(function () {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-fade]').forEach(el => observer.observe(el));
})();

// ✅ Mock product loader — uses your existing images
function loadProducts() {
  const mockData = {
    wigs: [
      {
        name: "Classic Lace Wig",
        image: "images/wig1.webp",
        alt: "Classic Lace Wig – 16-inch human hair",
        description: "Human hair, 16-inch, natural black. Pre-plucked & bleached knots.",
        price: "R799"
      },
      {
        name: "Curly Synthetic Wig",
        image: "images/wig2.webp",
        alt: "Curly Synthetic Wig – heat resistant",
        description: "Heat-resistant, pre-styled curls. Lightweight & tangle-free.",
        price: "R249"
      },
      {
        name: "Full Lace Wig",
        image: "images/wig3.webp",
        alt: "Full Lace Human Hair Wig",
        description: "100% human hair, 18-inch, free parting. Custom color on request.",
        price: "R1,299"
      }
    ],
    braids: [
      {
        name: "Box Braids (Jumbo)",
        image: "images/braids1.webp",
        alt: "Box Braids – Jumbo, 24-inch",
        description: "24-inch, silky texture, 24 strands per pack.",
        price: "R149/pack"
      },
      {
        name: "Senegalese Twists",
        image: "images/braids2.webp",
        alt: "Senegalese Twists – Medium",
        description: "Medium size, 20-inch, ultra-soft synthetic fiber.",
        price: "R129/pack"
      }
    ]
  };

  const wigsContainer = document.getElementById('wigs-container');
  if (wigsContainer) {
    wigsContainer.innerHTML = mockData.wigs.map(product => `
      <div class="col-md-6 col-lg-4">
        <div class="card p-3 h-100">
          <img src="${product.image}" loading="lazy" class="img-fluid rounded mb-2" alt="${product.alt}">
          <h5 class="card-title">${product.name}</h5>
          <p>${product.description}</p>
          <p><strong class="text-pink">${product.price}</strong></p>
          <a class="btn btn-sm btn-primary w-100" href="contact.html?service=wigs">Order / Enquire</a>
        </div>
      </div>
    `).join('');
  }

  const braidsContainer = document.getElementById('braids-container');
  if (braidsContainer) {
    braidsContainer.innerHTML = mockData.braids.map(product => `
      <div class="col-md-6 col-lg-3">
        <div class="card p-3 h-100">
          <img src="${product.image}" loading="lazy" class="img-fluid rounded mb-2" alt="${product.alt}">
          <h5 class="card-title">${product.name}</h5>
          <p>${product.description}</p>
          <p><strong class="text-pink">${product.price}</strong></p>
          <a class="btn btn-sm btn-primary w-100" href="contact.html?service=braids">Buy Now</a>
        </div>
      </div>
    `).join('');
  }
}