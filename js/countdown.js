// Countdown to the submission deadline (Feb 1, 2027, 23:59 AoE = Feb 2, 11:59 UTC).
// Without JavaScript the placeholders stay as dashes and the dates list still shows the deadline.
(function () {
    var boxes = document.querySelectorAll('.countdown[data-deadline]');
    if (!boxes.length) return;
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    function tick() {
        boxes.forEach(function (box) {
            var left = Date.parse(box.getAttribute('data-deadline')) - Date.now();
            if (left <= 0) {
                box.querySelector('.countdown-units').hidden = true;
                box.querySelector('.countdown-label').hidden = true;
                box.querySelector('.countdown-closed').hidden = false;
                return;
            }
            var s = Math.floor(left / 1000);
            var v = { days: Math.floor(s / 86400), hours: pad(Math.floor(s % 86400 / 3600)),
                      minutes: pad(Math.floor(s % 3600 / 60)), seconds: pad(s % 60) };
            Object.keys(v).forEach(function (k) {
                var el = box.querySelector('[data-unit="' + k + '"]');
                if (el && el.textContent !== String(v[k])) el.textContent = v[k];
            });
        });
    }
    tick();
    setInterval(tick, 1000);
})();
