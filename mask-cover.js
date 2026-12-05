(function () {
  'use strict';

  const expressions = ['calm', 'joy', 'surprise', 'curiosity', 'sadness', 'resolve'];

  function markup() {
    const faces = expressions.map((name, index) => {
      const priority = index === 0 ? 'high' : 'low';
      return `<img class="mask-face" src="cover-masks/${name}.webp" width="384" height="500" alt="" draggable="false" decoding="async" fetchpriority="${priority}">`;
    }).join('');
    // The owner's motion-paused class controls all six clocks without rebuilding the images.
    return `<div class="cover-image mask-cover" aria-hidden="true"><div class="mask-stage">${faces}</div></div>`;
  }

  window.MaskCover = { markup };
})();
