/**
 * Lily Nail - Premium Nail Tips Kit Store
 * Interactive Logic: Bundle Calculator, WhatsApp Order Generator, COD Modal, Gallery Lightbox
 */

// State Management
const STATE = {
  selectedBoxes: 1,
  unitPrice: 500,
  deliveryFee: 150,
  activeBundle: 1,
  whatsappNumber: '923241147998',
  storeCity: 'Multan, Pakistan'
};

document.addEventListener('DOMContentLoaded', () => {
  initGallery();
  initMobileDrawer();
  initQuantityControls();
  recalculateOrder();
});

/* ==========================================================================
   1. Gallery & Image Viewer
   ========================================================================== */
function initGallery() {
  const thumbBtns = document.querySelectorAll('.thumb-btn');
  const mainImg = document.getElementById('heroMainImage');
  const zoomBtn = document.getElementById('zoomMainBtn');

  thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      thumbBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const newSrc = btn.getAttribute('data-img');
      if (mainImg && newSrc) {
        mainImg.src = newSrc;
      }
    });
  });

  if (zoomBtn && mainImg) {
    zoomBtn.addEventListener('click', () => {
      openLightbox(mainImg.src, 'Lily Nail Premium Tips Kit - 500+ Pcs 12 Sizes Box');
    });
  }
}

function openLightbox(src, caption) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImage');
  const cap = document.getElementById('lightboxCaption');

  if (modal && img) {
    img.src = src;
    if (cap) cap.textContent = caption || 'Lily Nail Premium Tips';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox(event) {
  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function closeLightboxDirect() {
  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   2. Bundle Deals & Dynamic Price Calculator
   ========================================================================== */
function selectBundle(boxes, price, delivery) {
  STATE.selectedBoxes = parseInt(boxes, 10);
  STATE.activeBundle = STATE.selectedBoxes;

  // Highlight selected deal card
  const cards = document.querySelectorAll('.deal-card');
  cards.forEach(c => c.classList.remove('active-deal'));

  const activeCard = document.querySelector(`.deal-card[data-boxes="${boxes}"]`);
  if (activeCard) {
    activeCard.classList.add('active-deal');
  }

  // Update input
  const qtyInput = document.getElementById('boxQtyInput');
  if (qtyInput) {
    qtyInput.value = STATE.selectedBoxes;
  }

  recalculateOrder();

  // Smooth scroll to order section
  const orderSec = document.getElementById('order-section');
  if (orderSec) {
    orderSec.scrollIntoView({ behavior: 'smooth' });
  }

  showToast(`Selected ${boxes} Box${boxes > 1 ? 'es' : ''} Deal!`);
}

function updateCustomQty(delta) {
  const qtyInput = document.getElementById('boxQtyInput');
  let val = parseInt(qtyInput.value, 10) || 1;
  val += delta;
  if (val < 1) val = 1;
  if (val > 50) val = 50;
  qtyInput.value = val;
  onQtyInputChange();
}

function onQtyInputChange() {
  const qtyInput = document.getElementById('boxQtyInput');
  let val = parseInt(qtyInput.value, 10) || 1;
  if (val < 1) val = 1;
  STATE.selectedBoxes = val;
  recalculateOrder();
}

function onCityChange() {
  recalculateOrder();
}

function recalculateOrder() {
  const boxes = STATE.selectedBoxes;
  let subtotal = 0;
  let discount = 0;
  let delivery = 150;

  // Pricing rules
  if (boxes === 1) {
    subtotal = 500;
    discount = 0;
    delivery = 150;
  } else if (boxes === 2) {
    subtotal = 1000;
    discount = 50; // Total 950
    delivery = 150;
  } else if (boxes === 3) {
    subtotal = 1500;
    discount = 150; // Total 1350
    delivery = 0; // FREE DELIVERY
  } else if (boxes === 4) {
    subtotal = 2000;
    discount = 200; // Total 1800
    delivery = 0; // FREE DELIVERY
  } else if (boxes >= 5) {
    subtotal = boxes * 500;
    discount = (boxes * 500) - (boxes === 5 ? 2150 : (boxes * 430)); // Bulk discount
    delivery = 0; // FREE DELIVERY
  }

  const grandTotal = subtotal - discount + delivery;

  // DOM Updates
  const qtyPriceBadge = document.getElementById('qtyPriceBadge');
  const summaryQtyDisplay = document.getElementById('summaryQtyDisplay');
  const summaryItemPrice = document.getElementById('summaryItemPrice');
  const calcSubtotal = document.getElementById('calcSubtotal');
  const discountRow = document.getElementById('discountRow');
  const calcDiscount = document.getElementById('calcDiscount');
  const calcDelivery = document.getElementById('calcDelivery');
  const calcGrandTotal = document.getElementById('calcGrandTotal');
  const deliveryPill = document.getElementById('deliveryPill');

  if (qtyPriceBadge) qtyPriceBadge.textContent = `Rs. ${subtotal - discount}`;
  if (summaryQtyDisplay) summaryQtyDisplay.textContent = `${boxes} Box${boxes > 1 ? 'es' : ''} (${boxes * 500}+ Tips)`;
  if (summaryItemPrice) summaryItemPrice.textContent = `Rs. ${subtotal - discount}`;
  if (calcSubtotal) calcSubtotal.textContent = `Rs. ${subtotal}`;

  if (discountRow && calcDiscount) {
    if (discount > 0) {
      discountRow.style.display = 'flex';
      calcDiscount.textContent = `- Rs. ${discount}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  if (calcDelivery) {
    calcDelivery.textContent = delivery === 0 ? 'FREE' : `Rs. ${delivery}`;
    if (delivery === 0) {
      calcDelivery.style.color = 'var(--success-color)';
    } else {
      calcDelivery.style.color = 'inherit';
    }
  }

  if (calcGrandTotal) calcGrandTotal.textContent = `Rs. ${grandTotal}`;

  if (deliveryPill) {
    if (boxes >= 3) {
      deliveryPill.innerHTML = '<i class="fa-solid fa-gift"></i> Congratulations! You unlocked <strong>FREE Delivery</strong>!';
      deliveryPill.style.background = '#DCFCE7';
      deliveryPill.style.color = '#15803D';
    } else {
      const remaining = 3 - boxes;
      deliveryPill.innerHTML = `<i class="fa-solid fa-truck-ramp-box"></i> Add ${remaining} more box${remaining > 1 ? 'es' : ''} for <strong>FREE Delivery</strong>!`;
      deliveryPill.style.background = '#FEF3C7';
      deliveryPill.style.color = '#92400E';
    }
  }

  STATE.currentSubtotal = subtotal;
  STATE.currentDiscount = discount;
  STATE.currentDelivery = delivery;
  STATE.currentGrandTotal = grandTotal;
}

function initQuantityControls() {
  const qtyInput = document.getElementById('boxQtyInput');
  if (qtyInput) {
    qtyInput.addEventListener('input', onQtyInputChange);
  }
}

/* ==========================================================================
   3. WhatsApp Order Integration
   ========================================================================== */
function submitOrderViaWhatsApp() {
  const name = document.getElementById('custName')?.value.trim() || 'Valued Customer';
  const phone = document.getElementById('custPhone')?.value.trim() || 'Not Provided';
  const city = document.getElementById('custCity')?.value || 'Multan';
  const address = document.getElementById('custAddress')?.value.trim() || 'Delivery on COD';
  const payment = document.getElementById('custPayment')?.value || 'COD';
  const notes = document.getElementById('custNotes')?.value.trim() || '';

  const boxes = STATE.selectedBoxes;
  const productPrice = STATE.currentSubtotal - STATE.currentDiscount;
  const delivery = STATE.currentDelivery === 0 ? 'FREE (0 Rs)' : `Rs. ${STATE.currentDelivery}`;
  const grandTotal = STATE.currentGrandTotal;

  const textMessage = `*🌸 NEW ORDER - LILY NAIL PAKISTAN 🌸*
----------------------------------
*📦 Product:* Lily Nail Premium Tips Kit (500+ Pcs)
*🔢 Quantity:* ${boxes} Box${boxes > 1 ? 'es' : ''} (${boxes * 500}+ Tips)
*💰 Product Price:* Rs. ${productPrice}
*🚚 Delivery Charges:* ${delivery}
*✨ Grand Total:* *Rs. ${grandTotal}*
*💳 Payment Method:* ${payment}

*👤 Customer Details:*
*• Name:* ${name}
*• Phone:* ${phone}
*• City:* ${city}
*• Address:* ${address}
${notes ? `*• Note:* ${notes}\n` : ''}----------------------------------
_Order sent from Lily Nail Official Website (Multan Hub)_`;

  const encodedUrl = `https://wa.me/${STATE.whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
  window.open(encodedUrl, '_blank');
}

/* ==========================================================================
   4. Cash On Delivery (COD) Form Submission & Modal
   ========================================================================== */
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const city = document.getElementById('custCity').value;
  const address = document.getElementById('custAddress').value.trim();
  const paymentSelect = document.getElementById('custPayment');
  const paymentText = paymentSelect.options[paymentSelect.selectedIndex].text;
  const notes = document.getElementById('custNotes').value.trim();

  if (!name || !phone || !address) {
    showToast('Please fill all required fields!');
    return;
  }

  // Generate a random tracking ID
  const randomId = 'LN-' + Math.floor(10000 + Math.random() * 90000);

  // Populate Invoice
  document.getElementById('invoiceOrderId').textContent = randomId;
  document.getElementById('invCustName').textContent = name;
  document.getElementById('invCustPhone').textContent = phone;
  document.getElementById('invCustCity').textContent = city;
  document.getElementById('invCustPayment').textContent = paymentText;
  document.getElementById('invCustAddress').textContent = address;

  const boxes = STATE.selectedBoxes;
  const itemTotal = STATE.currentSubtotal - STATE.currentDiscount;
  document.getElementById('invItemLabel').textContent = `Lily Nail Kit (${boxes} Box${boxes > 1 ? 'es' : ''}):`;
  document.getElementById('invItemTotal').textContent = `Rs. ${itemTotal}`;
  document.getElementById('invDeliveryTotal').textContent = STATE.currentDelivery === 0 ? 'FREE' : `Rs. ${STATE.currentDelivery}`;
  document.getElementById('invGrandTotal').textContent = `Rs. ${STATE.currentGrandTotal}`;

  // WhatsApp Sync Link
  const invoiceWhatsAppBtn = document.getElementById('invoiceWhatsAppBtn');
  if (invoiceWhatsAppBtn) {
    const waText = `*🌸 CONFIRMED ORDER (${randomId}) - LILY NAIL 🌸*
*Customer:* ${name}
*Phone:* ${phone}
*City:* ${city}
*Address:* ${address}
*Quantity:* ${boxes} Box(es)
*Total Payable:* Rs. ${STATE.currentGrandTotal} (${paymentText})
${notes ? `*Note:* ${notes}` : ''}`;
    invoiceWhatsAppBtn.href = `https://wa.me/${STATE.whatsappNumber}?text=${encodeURIComponent(waText)}`;
  }

  // Open Invoice Modal
  const modal = document.getElementById('invoiceModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  showToast('Order received successfully!');
}

function closeInvoiceModal(event) {
  const modal = document.getElementById('invoiceModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function closeInvoiceDirect() {
  const modal = document.getElementById('invoiceModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   5. Mobile Drawer & Navigation
   ========================================================================== */
function initMobileDrawer() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      drawer.classList.add('open');
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (drawer) drawer.classList.remove('open');
    });
  });
}

/* ==========================================================================
   6. FAQ Accordion Toggle
   ========================================================================== */
function toggleFaq(button) {
  const item = button.parentElement;
  const allItems = document.querySelectorAll('.faq-item');

  allItems.forEach(i => {
    if (i !== item) {
      i.classList.remove('active');
    }
  });

  item.classList.toggle('active');
}

/* ==========================================================================
   7. Toast Notification System
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-sparkles text-pink"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
