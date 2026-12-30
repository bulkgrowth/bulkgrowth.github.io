/* Meta Pixel for Bulk Growth. Pixel ID lives here only. */
(function () {
  var PIXEL_ID = "1203819402219848";
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
  (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  var p = location.pathname;
  if (/^\/(case-studies|results)\//.test(p)) fbq('track', 'ViewContent', { content_category: 'results', content_name: document.title });
  else if (/^\/(services|industries|growth-strategy|ai-search)\//.test(p)) fbq('track', 'ViewContent', { content_category: 'services', content_name: document.title });

  // Mirror the site's dataLayer events to Meta (works whether or not GTM has wrapped dataLayer.push).
  window.dataLayer = window.dataLayer || [];
  var seen = 0;
  function handle(d) {
    if (!d || typeof d !== "object" || !d.event) return;
    var opt = d.event_id ? { eventID: String(d.event_id) } : undefined;
    if (d.event === "whatsapp_click") {
      fbq('track', 'Contact', { content_name: d.button_location || 'whatsapp' }, opt);
    } else if (d.event === "generate_lead") {
      var data = { content_name: d.form_id || 'form', currency: d.currency || 'USD', value: Number(d.value) || 0 };
      fbq('track', 'Lead', data, opt);
      if (d.form_id === 'consultation_50') fbq('track', 'Schedule', data, opt);
    } else if (d.event === "service_info_open") {
      fbq('trackCustom', 'ServiceInfoOpen', { service: d.service || '' });
    }
  }
  function scan() { var dl = window.dataLayer; while (seen < dl.length) handle(dl[seen++]); }
  scan(); setInterval(scan, 250);
  window.addEventListener('pagehide', scan);
})();
