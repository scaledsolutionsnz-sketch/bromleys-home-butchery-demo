// Bromley's Home Butchery — site script
(function () {
  // Intro overlay
  var intro = document.querySelector('.intro');
  if (intro) {
    window.addEventListener('load', function () {
      setTimeout(function () { intro.classList.add('gone'); }, 1250);
    });
    // failsafe
    setTimeout(function () { intro.classList.add('gone'); }, 2600);
  }

  // Mobile menu
  var burger = document.querySelector('.hamburger');
  var menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  // Hero rotating slides
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dots button'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slides.length > 1 && !reduce) {
    var idx = 0;
    var go = function (n) {
      slides[idx].classList.remove('active');
      if (dots[idx]) dots[idx].classList.remove('on');
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('active');
      if (dots[idx]) dots[idx].classList.add('on');
    };
    var timer = setInterval(function () { go(idx + 1); }, 6000);
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { clearInterval(timer); go(i); timer = setInterval(function () { go(idx + 1); }, 6000); });
    });
  }

  // Scroll reveal
  var revs = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revs.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revs.forEach(function (r) { io.observe(r); });
  } else {
    revs.forEach(function (r) { r.classList.add('in'); });
  }

  // Build any Gmail-compose links safely from split parts (Cloudflare-safe)
  document.querySelectorAll('a[data-gmail]').forEach(function (a) {
    var to = a.getAttribute('data-user') + '@' + a.getAttribute('data-domain');
    a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) +
      '&su=' + (a.getAttribute('data-su') || '') + '&body=' + (a.getAttribute('data-body') || '');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Hero review widget: rotate through real Google reviews
  var hrwQuote = document.getElementById('hrwQuote'), hrwName = document.getElementById('hrwName');
  if (hrwQuote && hrwName && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var hrw = [
      ['"Amazing quality, meat packed as requested. Sausages are delicious, would highly recommend."', 'Brenda Higgins'],
      ['"10/10 service. I’ve been taking my deer here for 3 years now and the quality keeps bringing me back."', 'Tian'],
      ['"Try their dry cured bacon, you won’t be disappointed. Bacon as it should be."', 'Des Wesley'],
      ['"Beautiful minced goat. Processed 2 young goats and the mince was perfect. Better than beef."', 'Kel Osborne'],
      ['"The team are a pleasure to deal with, we can’t fault them so we just keep going back."', 'David Wan'],
      ['"The only place for wild game processing."', 'Mark Jones']
    ];
    var hi = 0;
    setInterval(function () {
      hi = (hi + 1) % hrw.length;
      hrwQuote.style.opacity = '0'; hrwName.style.opacity = '0';
      setTimeout(function () {
        hrwQuote.textContent = hrw[hi][0]; hrwName.textContent = hrw[hi][1];
        hrwQuote.style.opacity = '1'; hrwName.style.opacity = '0.88';
      }, 400);
    }, 4200);
  }
})();
