(function () {
  'use strict';
  const axes = ['EI', 'SN', 'TF', 'JP'];
  function score(items, answers) {
    const totals = Object.fromEntries(axes.map(axis => [axis, [0, 0]]));
    for (const item of items) {
      const value = answers[item.id];
      if (!Number.isInteger(value) || Math.abs(value) > 2) {
        throw new Error('请先答完所有题目。');
      }
      const keyed = item.pole === item.axis[0] ? value : -value;
      totals[item.axis][keyed >= 0 ? 0 : 1] += Math.abs(keyed);
    }
    const dimensions = axes.map(axis => {
      const [left, right] = totals[axis];
      const delta = left - right;
      const pole = delta === 0 ? 'X' : axis[delta > 0 ? 0 : 1];
      return {axis, left, right, delta, pole, near: Math.abs(delta) <= 2};
    });
    return {dimensions, code: dimensions.map(item => item.pole).join('')};
  }
  window.TypeScoring = {score};
})();
