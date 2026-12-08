/* Яндекс Метрика подключается только после согласия на cookie */
(function () {
  var ID = 114954602, KEY = 'md-cookie';
  function load() {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
    var s = document.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + ID;
    document.head.appendChild(s);
    window.ym(ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === 'yes') return load();
  if (v === 'no') return;
  var box = document.createElement('div');
  box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Уведомление о cookie');
  box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:620px;margin:0 auto;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 16px;background:#fff;color:#0d2530;border:1px solid rgba(13,37,48,.18);border-radius:12px;box-shadow:0 8px 28px rgba(13,37,48,.16);font:400 14px/1.45 system-ui,sans-serif';
  box.innerHTML = '<p style="margin:0;flex:1 1 260px">Сайт использует cookie и Яндекс Метрику, чтобы видеть посещаемость. <a href="/privacy.html" style="color:inherit">Подробнее</a></p>';
  [['yes', 'Принять', '#0d2530', '#fff'], ['no', 'Отклонить', '#fff', '#0d2530']].forEach(function (b) {
    var el = document.createElement('button'); el.type = 'button'; el.textContent = b[1];
    el.style.cssText = 'min-height:40px;padding:0 18px;border:1px solid #0d2530;border-radius:8px;cursor:pointer;font:600 14px system-ui,sans-serif;background:' + b[2] + ';color:' + b[3];
    el.addEventListener('click', function () { try { localStorage.setItem(KEY, b[0]); } catch (e) {} box.remove(); if (b[0] === 'yes') load(); });
    box.appendChild(el);
  });
  document.body.appendChild(box);
})();
