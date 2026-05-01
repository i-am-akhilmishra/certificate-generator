// 3D Tilt effect on hero card — tracks mouse position within the card
(function () {
    var wrapper = document.getElementById('heroCard');
    var card    = wrapper && wrapper.querySelector('.hero-card');
    if (!wrapper || !card) return;

    wrapper.addEventListener('mousemove', function (e) {
        var r   = wrapper.getBoundingClientRect();
        var cx  = r.left + r.width  / 2;
        var cy  = r.top  + r.height / 2;
        var rx  = ((e.clientY - cy) / (r.height / 2)) * -7;
        var ry  = ((e.clientX - cx) / (r.width  / 2)) *  7;
        card.style.transition = 'none';
        card.style.transform  =
            'perspective(1200px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(12px)';
    });

    wrapper.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1)';
        card.style.transform  =
            'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
})();
