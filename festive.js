// Seasonal decorations, returning every year on their own.
// Christmas: 1-26 December. Easter: Palm Sunday to Easter Monday.
(function () {
  // Date of Easter Sunday (Gregorian calendar) for a given year.
  function easterSunday(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }

  var now = new Date();
  var year = now.getFullYear();
  var today = new Date(year, now.getMonth(), now.getDate());
  var easter = easterSunday(year);
  var from = new Date(year, easter.getMonth(), easter.getDate() - 7);
  var to = new Date(year, easter.getMonth(), easter.getDate() + 1);

  var season = null;
  if (now.getMonth() === 11 && now.getDate() <= 26) season = 'xmas';
  else if (today >= from && today <= to) season = 'easter';

  // Add ?preview=easter or ?preview=xmas to the address to check a design at any time.
  var preview = /[?&]preview=(easter|xmas)/.exec(location.search);
  if (preview) season = preview[1];
  if (!season) return;

  var themes = {
    xmas: {
      colour: '#8c3b36',
      text: { en: '❄ Merry Christmas ❄', pl: '❄ Wesołych Świąt ❄' },
      shapes: ['❄︎', '❅︎', '❆︎'],
      colours: ['#9fb0bf']
    },
    easter: {
      colour: '#5f7a4a',
      text: { en: '✿ Happy Easter ✿', pl: '✿ Wesołych Świąt Wielkanocnych ✿' },
      shapes: ['egg', 'egg', '✿︎'],
      colours: ['#d9a5b3', '#e3c873', '#9dbb8f', '#a9bcd6', '#c4add0']
    }
  };
  var theme = themes[season];

  document.addEventListener('DOMContentLoaded', function () {
    var style = document.createElement('style');
    style.textContent =
      '.season-greeting{text-align:center;font-style:italic;color:' + theme.colour + ';padding:.6rem 1rem 0;margin:0;letter-spacing:.04em}' +
      '.season-fall{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:10}' +
      '.season-fall span{position:absolute;line-height:1;animation:season-fall linear infinite}' +
      '.season-fall .egg{width:.72em;height:.96em;background:currentColor;border-radius:50% 50% 50% 50%/60% 60% 40% 40%}' +
      '@keyframes season-fall{from{top:-2em}to{top:110%;transform:translateX(40px) rotate(360deg)}}' +
      '@media (prefers-reduced-motion:reduce){.season-fall span{animation:none!important}}' +
      '@media print{.season-fall,.season-greeting{display:none}}';
    document.head.appendChild(style);

    var greeting = document.createElement('p');
    greeting.className = 'season-greeting';
    greeting.textContent = theme.text[document.documentElement.lang === 'pl' ? 'pl' : 'en'];
    document.body.prepend(greeting);

    var layer = document.createElement('div');
    layer.className = 'season-fall';
    layer.setAttribute('aria-hidden', 'true');
    var count = window.innerWidth < 640 ? 18 : 35;
    if (season === 'easter') count = Math.round(count * 0.7);
    for (var j = 0; j < count; j++) {
      var piece = document.createElement('span');
      var shape = theme.shapes[j % theme.shapes.length];
      if (shape === 'egg') { piece.className = 'egg'; } else { piece.textContent = shape; }
      var duration = 10 + Math.random() * 12;
      piece.style.color = theme.colours[j % theme.colours.length];
      piece.style.left = (Math.random() * 100) + '%';
      piece.style.top = (Math.random() * 100) + '%';
      piece.style.fontSize = (9 + Math.random() * 11) + 'px';
      piece.style.opacity = 0.4 + Math.random() * 0.4;
      piece.style.animationDuration = duration + 's';
      piece.style.animationDelay = (-Math.random() * duration) + 's';
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
  });
})();
