/* Paws for Perspective: storybook animals that pop out from behind cards */
(function () {
  var INK = '#1d2a5a';
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function eyes(y, dx) {
    return '<circle cx="' + (40 - dx) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/>' +
           '<circle cx="' + (40 + dx) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/>';
  }
  var ANIMALS = {
    bear: '<circle cx="18" cy="17" r="9" fill="#d9531e" ' + S + '/><circle cx="62" cy="17" r="9" fill="#d9531e" ' + S + '/>' +
          '<circle cx="40" cy="40" r="25" fill="#d9531e" ' + S + '/><ellipse cx="40" cy="48" rx="11" ry="8" fill="#fff8b3" ' + S + '/>' +
          eyes(36, 9) + '<ellipse cx="40" cy="44" rx="4" ry="3" fill="' + INK + '"/>',
    cat: '<polygon points="15,28 19,4 37,21" fill="#ff52b4" ' + S + '/><polygon points="65,28 61,4 43,21" fill="#ff52b4" ' + S + '/>' +
         '<ellipse cx="40" cy="42" rx="26" ry="22" fill="#ff52b4" ' + S + '/>' + eyes(38, 10) +
         '<polygon points="37,45 43,45 40,49" fill="#d00074"/>' +
         '<path d="M10 46 L24 47 M10 53 L24 51 M70 46 L56 47 M70 53 L56 51" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
    duck: '<path d="M40 20 Q35 8 45 5" fill="none" ' + S + '/><circle cx="40" cy="42" r="24" fill="#ffe800" ' + S + '/>' +
          eyes(36, 10) + '<ellipse cx="40" cy="49" rx="13" ry="7" fill="#d9531e" ' + S + '/>',
    rabbit: '<ellipse cx="28" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/><ellipse cx="52" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/>' +
            '<ellipse cx="28" cy="20" rx="3.5" ry="10" fill="#ff52b4"/><ellipse cx="52" cy="20" rx="3.5" ry="10" fill="#ff52b4"/>' +
            '<circle cx="40" cy="44" r="22" fill="#fff" ' + S + '/>' + eyes(40, 9) +
            '<ellipse cx="40" cy="48" rx="3.5" ry="2.5" fill="#ff52b4"/>',
    fox: '<polygon points="8,6 32,24 48,24 72,6 66,46 40,62 14,46" fill="#d9531e" ' + S + '/>' +
         '<polygon points="14,46 40,62 66,46 52,38 28,38" fill="#fff" ' + S + '/>' + eyes(34, 11) +
         '<ellipse cx="40" cy="55" rx="4" ry="3" fill="' + INK + '"/>',
    mouse: '<circle cx="17" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="17" cy="22" r="6" fill="#ff52b4"/>' +
           '<circle cx="63" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="63" cy="22" r="6" fill="#ff52b4"/>' +
           '<ellipse cx="40" cy="44" rx="25" ry="20" fill="#b4b8cc" ' + S + '/>' + eyes(40, 9) +
           '<circle cx="40" cy="49" r="3.5" fill="#ff52b4" ' + S + '/>' +
           '<path d="M8 48 L22 49 M72 48 L58 49" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>'
  };
  var NAMES = Object.keys(ANIMALS);
  var SAYS = ['He? She? They?', 'Hi there!', 'Who decides?', 'Is a bear a he?', 'Pick a pronoun!', 'Keep reading!', 'Boo! Just kidding.'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counter = 0;

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        setTimeout(function () { el.classList.add('is-popped'); }, el._delay || 0);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.1 }) : null;

  function make(name, side, delay) {
    var el = document.createElement('span');
    el.className = 'critter';
    el.setAttribute('aria-hidden', 'true');
    el.style.left = side;
    el._delay = delay || 0;
    el.innerHTML = '<svg viewBox="0 0 80 64" width="84" height="67">' + ANIMALS[name] + '</svg><span class="critter-bubble"></span>';
    el.addEventListener('click', function () {
      var b = el.querySelector('.critter-bubble');
      b.textContent = SAYS[Math.floor(Math.random() * SAYS.length)];
      el.classList.remove('wiggle');
      void el.offsetWidth;
      el.classList.add('wiggle', 'is-talking');
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.classList.remove('is-talking'); }, 1800);
    });
    if (io && !reduce) { io.observe(el); } else { el.classList.add('is-popped'); }
    return el;
  }
  function nextName() { return NAMES[counter++ % NAMES.length]; }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Row of animals peeking over the top of the menu bar
    var nav = document.querySelector('.site-navigation');
    if (nav) {
      ['6%', '27%', '50%', '72%', '90%'].forEach(function (x, i) {
        nav.appendChild(make(nextName(), x, 250 + i * 160));
      });
    }
    // 2. One animal behind every Explore card
    document.querySelectorAll('.explore-card').forEach(function (card, i) {
      card.appendChild(make(nextName(), i % 2 ? '16%' : '66%', 0));
    });
    // 3. One animal peeking over each chart or map
    document.querySelectorAll('.main-content iframe').forEach(function (frame, i) {
      var slot = document.createElement('div');
      slot.className = 'chart-critter';
      slot.appendChild(make(nextName(), i % 2 ? '12%' : '72%', 0));
      frame.parentNode.insertBefore(slot, frame);
    });
  });
})();
