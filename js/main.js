

document.addEventListener('DOMContentLoaded', initImageComparison);

function initImageComparison() {
    const comparison = document.querySelector('.image-comparison');
    if (!comparison) return;

    const slider = comparison.querySelector('.comparison-slider');
    const overlay = comparison.querySelector('.image-overlay');
    let isDragging = false;

    function getPositionX(e) {
        return e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    }

    function updateSliderPosition(clientX) {
        const rect = comparison.getBoundingClientRect();
        let position = ((clientX - rect.left) / rect.width) * 100;
        position = Math.max(5, Math.min(95, position));
        slider.style.left = `${position}%`;
        overlay.style.width = `${position}%`;
    }

    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        comparison.classList.add('dragging');
    }

    function endDrag() {
        isDragging = false;
        comparison.classList.remove('dragging');
    }

    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        updateSliderPosition(getPositionX(e));
    }

    // Mouse events
    slider.addEventListener('mousedown', startDrag);
    comparison.addEventListener('mousedown', (e) => {
        startDrag(e);
        updateSliderPosition(getPositionX(e));
    });
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);

    // Touch events
    slider.addEventListener('touchstart', startDrag, { passive: false });
    comparison.addEventListener('touchstart', (e) => {
        startDrag(e);
        updateSliderPosition(getPositionX(e));
    }, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', endDrag);
}
