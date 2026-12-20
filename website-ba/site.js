/* Shared page chrome for the CZYZ 腾骧一班 site. */
(function () {
  const clock = document.getElementById('nav-clock');
  if (!clock) return;

  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  updateClock();
  setInterval(updateClock, 30000);
})();
