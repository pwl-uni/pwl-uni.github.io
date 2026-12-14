// Snowflakes and a Christmas greeting. Shows 1-26 December every year, then disappears by itself.
(function () {
  var now = new Date();
  if (!(now.getMonth() === 11 && now.getDate() <= 26)) return;

  document.addEventListener('DOMContentLoaded', function () {
    var style = document.createElement('style');
    style.textContent =
      '.xmas-greeting{text-align:center;font-style:italic;color:#8c3b36;padding:.6rem 1rem 0;margin:0;letter-spacing:.04em}' +
      '.xmas-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:10}' +
      '.xmas-snow span{position:absolute;top:-2em;color:#9fb0bf;line-height:1;animation:xmas-fall linear infinite}' +
      '@keyframes xmas-fall{to{transform:translate(40px,110vh) rotate(360deg)}}' +
      '@media (prefers-reduced-motion:reduce){.xmas-snow{display:none}}' +
      '@media print{.xmas-snow,.xmas-greeting{display:none}}';
    document.head.appendChild(style);

    var greeting = document.createElement('p');
    greeting.className = 'xmas-greeting';
    greeting.textContent = document.documentElement.lang === 'pl' ? '❄ Wesołych Świąt ❄' : '❄ Merry Christmas ❄';
    document.body.prepend(greeting);

    var snow = document.createElement('div');
    snow.className = 'xmas-snow';
    snow.setAttribute('aria-hidden', 'true');
    var count = window.innerWidth < 640 ? 18 : 35;
    for (var i = 0; i < count; i++) {
      var flake = document.createElement('span');
      var duration = 10 + Math.random() * 12;
      flake.textContent = ['❄', '❅', '❆'][i % 3] + '︎';
      flake.style.left = (Math.random() * 100) + '%';
      flake.style.fontSize = (9 + Math.random() * 11) + 'px';
      flake.style.opacity = 0.4 + Math.random() * 0.4;
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = (-Math.random() * duration) + 's';
      snow.appendChild(flake);
    }
    document.body.appendChild(snow);
  });
})();
