// Hero robot glances toward the mouse: its eyes shift a few units inside
// its face, easing slowly so it reads as curious rather than tracking.
// When the mouse rests, it loses interest and looks ahead again. Shake the
// mouse too fast and it gets dizzy for a moment: its eyes roll and it wobbles.
// Off under reduced motion and on touch screens.
(function () {
    var svg = document.querySelector('.hero-art svg');
    var eyes = svg && svg.querySelector('.eyes');
    if (!eyes) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reduce.matches || !finePointer.matches) return;

    var MAX_X = 5, MAX_Y = 3.5;   // furthest the eyes move, in SVG units
    var EYE_X = 120, EYE_Y = 99;  // midpoint between the eyes, in SVG units
    var BORED_AFTER = 1500;       // ms of a resting mouse before it looks away
    var DIZZY_AT = 2500;          // shake energy (px, decaying) that makes it dizzy
    var DIZZY_FOR = 2200;         // ms it stays dizzy

    var tx = 0, ty = 0, cx = 0, cy = 0;
    var lastX = null, lastY = null, lastMove = 0;
    var energy = 0, dizzyUntil = 0;
    var running = false;

    function frame(now) {
        var dizzy = now < dizzyUntil;
        energy *= 0.97; // shake energy fades in about half a second

        if (dizzy) {
            // Eyes roll in a loop while it recovers
            var a = now / 160;
            cx += (Math.cos(a) * MAX_X * 0.8 - cx) * 0.3;
            cy += (Math.sin(a) * MAX_Y * 0.8 - cy) * 0.3;
        } else {
            svg.classList.remove('is-dizzy');
            if (now - lastMove > BORED_AFTER) { tx = 0; ty = 0; }
            // Looking away is slower than looking at something
            var ease = (tx === 0 && ty === 0) ? 0.04 : 0.08;
            cx += (tx - cx) * ease;
            cy += (ty - cy) * ease;
        }
        eyes.style.transform = 'translate(' + cx.toFixed(2) + 'px, ' + cy.toFixed(2) + 'px)';

        var settled = Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01;
        var waiting = tx !== 0 || ty !== 0; // still to look away when bored
        if (dizzy || !settled || waiting || energy > 1) {
            requestAnimationFrame(frame);
        } else {
            running = false;
        }
    }

    function wake() {
        if (!running) { running = true; requestAnimationFrame(frame); }
    }

    function lookAt(x, y) {
        var r = svg.getBoundingClientRect();
        var scale = r.width / 240; // viewBox is 240 wide
        var dx = x - (r.left + EYE_X * scale);
        var dy = y - (r.top + EYE_Y * scale);
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        // Glance further the further away the cursor is, up to the max
        var reach = d / (d + 120);
        tx = (dx / d) * reach * MAX_X;
        ty = (dy / d) * reach * MAX_Y;
    }

    window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var now = performance.now();
        if (lastX !== null) energy += Math.hypot(e.clientX - lastX, e.clientY - lastY);
        lastX = e.clientX; lastY = e.clientY; lastMove = now;

        if (now >= dizzyUntil && energy > DIZZY_AT) {
            dizzyUntil = now + DIZZY_FOR;
            energy = 0;
            svg.classList.add('is-dizzy');
        }
        lookAt(e.clientX, e.clientY);
        wake();
    }, { passive: true });

    // Mouse leaves the window: look back ahead
    document.documentElement.addEventListener('mouseleave', function () {
        tx = 0; ty = 0; lastX = null;
        wake();
    });
})();
