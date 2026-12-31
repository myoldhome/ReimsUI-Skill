/*
 * reims-ui-skill · 示例页共用交互行为（零依赖，非套件运行时的一部分）
 *
 * 套件本身只提供 CSS；下面这几个行为是 demo.html 与 examples/project-desk.html
 * 都会用到的参考实现，抽到这里避免两份页面各维护一份：
 *   ReimsUI.moveThumb(seg)            按选中项重算 .seg-thumb 的位置与宽度
 *   ReimsUI.syncSegThumbs(root?)      对 root（默认 document）内所有 .seg 重算滑块
 *   ReimsUI.nextRadioIndex(key,i,n)   radiogroup 方向键 / Home / End 的目标下标，无关按键返回 -1
 *
 * 用法：在页面主脚本之前引入 <script src="…/behaviors.js"></script>，然后
 *   const moveThumb = ReimsUI.moveThumb;
 */
(function (global) {
  'use strict';

  /**
   * 把分段控件 .seg 里的滑块 .seg-thumb 对齐到 aria-checked="true" 的按钮上。
   * 按钮尚未布局（宽高为 0，例如所在面板刚显示）时直接返回，等下一次调用。
   */
  function moveThumb(seg) {
    const thumb = seg.querySelector('.seg-thumb');
    const active = seg.querySelector('button[aria-checked="true"]');
    if (!thumb || !active) return;
    const s = seg.getBoundingClientRect();
    const a = active.getBoundingClientRect();
    if (!a.width) return;
    thumb.style.width = a.width + 'px';
    thumb.style.transform = 'translateX(' + (a.left - s.left - 2) + 'px)';
  }

  /** 重算 root 内所有分段控件的滑块（页面初始渲染、窗口 resize、面板切换后调用）。 */
  function syncSegThumbs(root) {
    (root || document).querySelectorAll('.seg').forEach(moveThumb);
  }

  /**
   * radiogroup 键盘约定：左右 / 上下方向键循环切换，Home 到首项，End 到末项。
   * 返回目标按钮下标；不是导航按键或找不到当前焦点时返回 -1。
   */
  function nextRadioIndex(key, index, count) {
    if (index < 0 || count <= 0) return -1;
    if (key === 'Home') return 0;
    if (key === 'End') return count - 1;
    if (key === 'ArrowLeft' || key === 'ArrowUp') return (index - 1 + count) % count;
    if (key === 'ArrowRight' || key === 'ArrowDown') return (index + 1) % count;
    return -1;
  }

  global.ReimsUI = Object.assign(global.ReimsUI || {}, {
    moveThumb: moveThumb,
    syncSegThumbs: syncSegThumbs,
    nextRadioIndex: nextRadioIndex,
  });
})(window);
