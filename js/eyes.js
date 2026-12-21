// Hero robot glances toward the mouse: its eyes shift a few units inside
// its face, easing slowly so it reads as curious rather than tracking.
// Off under reduced motion and on touch screens.
(function () {
    var svg = document.querySelector('.hero-art svg');
    var eyes = svg && svg.querySelector('.eyes');
    if (!eyes) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reduce.matches || !finePointer.matches) return;

    var MAX_X = 5, MAX_Y = 3.5; // furthest the eyes move, in SVG units
    var EYE_X = 120, EYE_Y = 99; // midpoint between the eyes, in SVG units
    var tx = 0, ty = 0, cx = 0, cy = 0;
    var running = false;

    function frame() {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        eyes.style.transform = 'translate(' + cx.toFixed(2) + 'px, ' + cy.toFixed(2) + 'px)';
        if (Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01) {
            requestAnimationFrame(frame);
        } else {
            running = false;
        }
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
        if (!running) { running = true; requestAnimationFrame(frame); }
    }

    window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        lookAt(e.clientX, e.clientY);
    }, { passive: true });

    // Mouse leaves the window: look back ahead
    document.documentElement.addEventListener('mouseleave', function () {
        tx = 0; ty = 0;
        if (!running) { running = true; requestAnimationFrame(frame); }
    });
})();
