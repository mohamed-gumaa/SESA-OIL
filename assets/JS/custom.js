
    const STORE_WHATSAPP = "218922319200";
    document.getElementById("orderForm").addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("customerName").value.trim();
      const city = document.getElementById("customerCity").value.trim();
      const quantity = document.getElementById("quantity").value;
      const phone = document.getElementById("customerPhone").value.trim();
      const address = document.getElementById("customerAddress").value.trim();
      const notes = document.getElementById("notes").value.trim();
      const message = [
        "السلام عليكم، أريد طلب زيت سيسا من متجر SESA OIL.",
        "الاسم: " + name,
        "المدينة: " + city,
        "الكمية: " + quantity + " عبوة",
        "رقم التواصل: " + phone,
        "العنوان: " + address,
        notes ? "ملاحظات: " + notes : ""
      ].filter(Boolean).join("\n");
      window.open("https://wa.me/" + STORE_WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    });


    (function () {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.section-title,.feature,.step,.product-note,.order-box,.gallery-item,.review-card,.review-invite').forEach(el => {
        el.classList.add('reveal'); observer.observe(el);
      });
    })();

    (function () {
      const form = document.getElementById('orderForm');
      const fields = Array.from(form.querySelectorAll('input[required],select[required],textarea[required]'));
      const bar = document.getElementById('progressBar');
      const label = document.getElementById('progressText');
      function updateProgress() {
        const completed = fields.filter(field => field.value.trim() !== '').length;
        const percent = Math.round((completed / fields.length) * 100);
        bar.style.width = percent + '%';
        label.textContent = percent + '% مكتمل';
      }
      form.addEventListener('input', updateProgress);
      form.addEventListener('change', updateProgress);
      updateProgress();

      const topButton = document.createElement('button');
      topButton.className = 'back-top';
      topButton.type = 'button';
      topButton.setAttribute('aria-label', 'العودة إلى أعلى الصفحة');
      topButton.textContent = '↑';
      document.body.appendChild(topButton);
      window.addEventListener('scroll', () => topButton.classList.toggle('show', window.scrollY > 500), { passive: true });
      topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      const shareButton = document.getElementById('shareStore');
      shareButton.addEventListener('click', async () => {
        const shareData = { title: 'SESA OIL - زيت سيسا', text: 'تعرّف على متجر SESA OIL واطلب عبر واتساب', url: location.href };
        try {
          if (navigator.share) await navigator.share(shareData);
          else if (navigator.clipboard) {
            await navigator.clipboard.writeText(location.href);
            shareButton.textContent = '✓ تم نسخ رابط المتجر';
            setTimeout(() => shareButton.textContent = '↗ مشاركة المتجر', 2500);
          } else {
            prompt('انسخ رابط المتجر:', location.href);
          }
        } catch (e) { }
      });
    })();



// إرسال تقييم العميل إلى واتساب للمراجعة، دون نشره تلقائياً على الموقع.
(function () {
  const reviewForm = document.getElementById('reviewForm');
  if (!reviewForm) return;

  reviewForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('reviewName').value.trim();
    const rating = document.getElementById('reviewRating').value;
    const review = document.getElementById('reviewText').value.trim();
    const feedback = document.getElementById('reviewFeedback');

    if (!name || !rating || review.length < 8) {
      reviewForm.reportValidity();
      return;
    }

    const message = [
      'السلام عليكم، أود إرسال تجربتي عن زيت سيسا للمراجعة قبل النشر.',
      'الاسم: ' + name,
      'التقييم: ' + rating,
      'التجربة: ' + review
    ].join('\n');

    const whatsappUrl = 'https://wa.me/' + STORE_WHATSAPP + '?text=' + encodeURIComponent(message);
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      feedback.textContent = 'تم تجهيز رسالتك في واتساب. راجعيها ثم اضغطي إرسال.';
      feedback.style.display = 'block';
    } else {
      feedback.textContent = 'تعذر فتح واتساب تلقائياً. يمكنك السماح بالنوافذ المنبثقة ثم المحاولة مجدداً.';
      feedback.style.display = 'block';
    }
  });
})();
