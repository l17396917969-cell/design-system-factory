// 完整动画系统 Token · design-templates/L9-motion/
// 覆盖 12 分类 24 种动画：通用微交互 + 页面过渡 + 数据展示 + 表单 +
// 列表看板 + 模态层 + 导航 + 通知 + 加载态 + 滚动 + 空状态 + AI 特有

export const motionSystem = {
  // ===== 1. 通用微交互 =====
  micro: {
    hover: { scale: 1.02, duration: "150ms", easing: "ease-out" },
    press: { scale: 0.97, duration: "100ms", easing: "ease-in" },
    focus: { ringWidth: "2px", ringColor: "brand-500", duration: "150ms" },
  },

  // ===== 2. 页面过渡 =====
  page: {
    fade: { opacity: "0→1", duration: "200ms" },
    slideUp: { y: "16px→0", opacity: "0→1", duration: "300ms" },
    spring: { type: "spring", stiffness: 200, damping: 22, duration: "400ms" },
  },

  // ===== 3. 数据展示 =====
  data: {
    countUp: { duration: "600ms", easing: "ease-out" },
    chartDraw: { strokeDasharray: "0→full", duration: "800ms" },
    stagger: { delay: "70ms/item", max: 8, direction: "y:8px→0" },
    sparkline: { animation: "stroke-dashoffset", duration: "600ms" },
  },

  // ===== 4. 表单反馈 =====
  form: {
    focusGlow: { boxShadow: "0 0 0 3px brand-500/15", duration: "200ms" },
    shake: { x: [0,-4,4,-4,4,0], duration: "300ms" },
    successPop: { scale: "0→1.1→1", type: "spring", stiffness: 400, damping: 10 },
  },

  // ===== 5. 列表/看板 =====
  list: {
    dragLift: { scale: 1.03, boxShadow: "md→lg", duration: "150ms" },
    columnReorder: { type: "spring", stiffness: 300, damping: 26 },
    cardFlip: { rotateY: "0→180deg", duration: "400ms" },
    listReveal: { stagger: "50ms", y: "12px→0" },
  },

  // ===== 6. 模态层 =====
  modal: {
    dialogEnter: { scale: "0.95→1", opacity: "0→1", type: "spring", stiffness: 300, damping: 24 },
    sheetSlide: { type: "spring", stiffness: 260, damping: 24 },
    overlayFade: { opacity: "0→1", duration: "150ms" },
  },

  // ===== 7. 导航 =====
  nav: {
    sidebarCollapse: { width: "240px→64px", duration: "250ms", easing: "ease-in-out" },
    tabIndicator: { left: "0→100%", type: "spring", stiffness: 300, damping: 28 },
    dropdownOpen: { scaleY: "0→1", opacity: "0→1", duration: "150ms" },
  },

  // ===== 8. 通知 =====
  notification: {
    toastSlideIn: { x: "100%→0", type: "spring", stiffness: 260, damping: 24 },
    toastDismiss: { x: "0→100%", opacity: "1→0", duration: "200ms" },
    countdownBar: { width: "100%→0", duration: "4s", easing: "linear" },
  },

  // ===== 9. 加载态 =====
  loading: {
    skeletonShimmer: { gradient: "sweep 200%→0", duration: "2s", easing: "linear" },
    spinner: { rotate: "360deg", duration: "1s", easing: "linear" },
    progressBar: { width: "0→100%", duration: "500ms", easing: "ease-out" },
    listReveal: { stagger: "60ms", y: "8px→0", max: 5 },
  },

  // ===== 10. 滚动 =====
  scroll: {
    stickyHeader: { shadow: "none→sm", duration: "150ms" },
    scrollTopBtn: { opacity: "0→1", scale: "0→1", duration: "200ms" },
    parallax: { y: "-10%→0", duration: "400ms" },
  },

  // ===== 11. 空状态 =====
  empty: {
    illustrationFloat: { y: [0,-4,0], duration: "3s", easing: "ease-in-out", repeat: Infinity },
    ctaPulse: { scale: [1,1.05,1], duration: "2s", repeat: Infinity },
  },

  // ===== 12. AI 特有 =====
  ai: {
    streamingCursor: { blink: "1s steps(2)", color: "brand-500", width: "2px" },
    toolCallPulse: { scale: [1,1.2,1], duration: "1.5s", repeat: Infinity },
    thinkingExpand: { maxHeight: "24px→200px", opacity: "0→1", duration: "300ms" },
    widgetGlow: { boxShadow: "0 0 12px brand-500/40→none", duration: "2s" },
    evidencePulse: { newStep: "slide-up + fade-in + status-pulse", duration: "400ms" },
    hitlShake: { x: [0,-3,3,-3,3,0], duration: "300ms" },
  },
};
