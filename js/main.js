(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footage slots: load when near view, remove quietly if the file is not there yet.
  var start = function (video) {
    if (reduceMotion) return;
    video.src = video.dataset.src;
    video.addEventListener('playing', function () { video.classList.add('is-playing'); }, { once: true });
    video.addEventListener('error', function () { video.remove(); }, { once: true });
    video.play().catch(function () {});
  };
  var videos = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { start(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '200px' });
    videos.forEach(function (v) { io.observe(v); });
  } else {
    videos.forEach(start);
  }

  // Demo forms: no backend yet, so confirm locally.
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      var signup = form.classList.contains('signup');
      var size = form.querySelector('input[name="size"]:checked');
      var msg = size ? 'Thank you. We’ll email you when the ' + size.value + ' is ready to order.'
        : signup ? 'You’re on the list.' : 'Message sent. Ines will reply by email.';
      if (status) status.textContent = msg;
      var email = form.querySelector('input[type="email"]');
      if (size && email) email.value = ''; else form.reset();
    });
  });

  // Order page: show the price and the bottle photo of the chosen size.
  var price = document.querySelector('[data-price]');
  var photos = document.querySelectorAll('.order-photo img[data-size]');
  document.querySelectorAll('input[name="size"]').forEach(function (r) {
    r.addEventListener('change', function () {
      if (!r.checked) return;
      if (price) price.textContent = r.dataset.priceLabel;
      photos.forEach(function (img) {
        var on = img.dataset.size === r.value;
        img.classList.toggle('is-shown', on);
        if (on) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
      });
    });
  });

  // Links like "Enquire about your event" preselect the enquiry type on the contact form.
  var topic = document.getElementById('c-topic');
  document.querySelectorAll('a[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () { if (topic) topic.value = a.dataset.topic; });
  });

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
