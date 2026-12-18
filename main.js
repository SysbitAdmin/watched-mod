(function () {
  var css = document.createElement('style');
  css.textContent =
    'html{scrollbar-width:none} ::-webkit-scrollbar{display:none}' +
    '*:focus{outline:3px solid #22c55e !important;outline-offset:2px}' +
    'body{overflow-x:hidden}';
  document.head.appendChild(css);

  document.addEventListener('keydown', function (e) {
    if (e.keyCode === 10009) { history.back(); e.preventDefault(); }
  }, true);

  window.addEventListener('load', function () {
    setTimeout(function () {
      var v = document.querySelector('video');
      if (v) v.focus();
    }, 3000);
  });
})();
