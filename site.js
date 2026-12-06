/* =====================================================================
   BeamSketch shared settings — every page reads these.
   1. kofiUrl: your Ko-fi page. Turns on all the "Support" buttons.
   2. packUrl: the Ko-fi shop link for the full Practice Pack PDF.
      Turns on the "Get the full pack" buttons.
   3. sheetUrl: the Ko-fi shop link for the Formula Sheet PDF.
      Turns on the "Get the Formula Sheet" buttons.
   Leave a value as it is to keep its buttons hidden.
   ===================================================================== */
window.BS_CONFIG = {
  kofiUrl: 'https://ko-fi.com/YOUR_KOFI_NAME',
  packUrl: 'https://ko-fi.com/s/YOUR_SHOP_ITEM',
  packPrice: '€4',
  sheetUrl: 'https://ko-fi.com/s/YOUR_SHEET_ITEM',
  sheetPrice: '€2'
};

(function(){
  var C = window.BS_CONFIG;
  var kofiReady = C.kofiUrl.indexOf('YOUR_KOFI_NAME') < 0;
  var packReady = C.packUrl.indexOf('YOUR_SHOP_ITEM') < 0;
  var sheetReady = C.sheetUrl.indexOf('YOUR_SHEET_ITEM') < 0;
  function apply(){
    document.querySelectorAll('.js-kofi').forEach(function(a){ a.href = C.kofiUrl; if (!kofiReady) a.style.display = 'none'; });
    document.querySelectorAll('.js-kofi-only').forEach(function(e){ if (!kofiReady) e.style.display = 'none'; });
    document.querySelectorAll('.js-pack').forEach(function(a){ a.href = C.packUrl; if (!packReady) a.style.display = 'none'; });
    document.querySelectorAll('.js-pack-only').forEach(function(e){ if (!packReady) e.style.display = 'none'; });
    document.querySelectorAll('.js-pack-price').forEach(function(e){ e.textContent = C.packPrice; });
    document.querySelectorAll('.js-sheet').forEach(function(a){ a.href = C.sheetUrl; if (!sheetReady) a.style.display = 'none'; });
    document.querySelectorAll('.js-sheet-only').forEach(function(e){ if (!sheetReady) e.style.display = 'none'; });
    document.querySelectorAll('.js-sheet-price').forEach(function(e){ e.textContent = C.sheetPrice; });
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav.tools a').forEach(function(a){
      if ((a.getAttribute('href').replace('./', '') || 'index.html') === here) a.setAttribute('aria-current', 'page');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
