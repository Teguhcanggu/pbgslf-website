/**
 * JKK tracking.js — STUB PLACEHOLDER
 * Jiwa Karya Konsultan · pbgslf.com
 *
 * STATUS: BELUM DIAKTIFKAN
 * GA4 dan Meta Pixel untuk JKK belum ada per 2026-06-10.
 * JANGAN isi ID di bawah dengan nilai karangan.
 * Teguh perlu membuat properti GA4 dan Pixel baru khusus JKK/pbgslf.com,
 * kemudian isi konstanta di bawah.
 *
 * CARA AKTIVASI (ketika ID tersedia):
 * 1. Ganti GA4_MEASUREMENT_ID dengan ID asli (format "G-XXXXXXXXXX").
 * 2. Ganti META_PIXEL_ID dengan ID asli (format numerik panjang).
 * 3. Uncomment blok loader masing-masing.
 * 4. Hapus komentar "STUB" dari file ini.
 */

(function () {
  'use strict';

  /* ── Identifiers (KOSONG — jangan isi karangan) ──────────── */
  var GA4_MEASUREMENT_ID = '';   // TODO: ganti setelah buat properti GA4 di analytics.google.com
  var META_PIXEL_ID      = '';   // TODO: ganti setelah buat Pixel di Meta Events Manager

  /* ── GA4 loader stub ─────────────────────────────────────── */
  // Uncomment blok ini ketika GA4_MEASUREMENT_ID tersedia:
  //
  // if (GA4_MEASUREMENT_ID) {
  //   (function(w,d,s,l,i){
  //     w[l]=w[l]||[];
  //     w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
  //     var f=d.getElementsByTagName(s)[0],
  //         j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
  //     j.async=true;
  //     j.src='https://www.googletagmanager.com/gtag/js?id='+i+dl;
  //     f.parentNode.insertBefore(j,f);
  //   })(window,document,'script','dataLayer', GA4_MEASUREMENT_ID);
  //   window.dataLayer = window.dataLayer || [];
  //   function gtag(){dataLayer.push(arguments);}
  //   gtag('js', new Date());
  //   gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });
  // }

  /* ── Meta Pixel loader stub ──────────────────────────────── */
  // Uncomment blok ini ketika META_PIXEL_ID tersedia:
  //
  // if (META_PIXEL_ID) {
  //   !function(f,b,e,v,n,t,s){
  //     if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  //     n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  //     if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  //     n.queue=[];t=b.createElement(e);t.async=!0;
  //     t.src=v;s=b.getElementsByTagName(e)[0];
  //     s.parentNode.insertBefore(t,s)
  //   }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  //   fbq('init', META_PIXEL_ID);
  //   fbq('track', 'PageView');
  // }

  /* ── trackEvent — safe no-op saat ID kosong ──────────────── */
  /**
   * trackEvent(name, params)
   * Dipanggil dari main.js untuk FAQ, WA click, dsb.
   * Aman: tidak melakukan apa pun jika kedua ID kosong.
   *
   * @param {string} name   - nama event (mis. 'wa_click', 'faq_toggle')
   * @param {Object} params - parameter tambahan (optional)
   */
  window.trackEvent = function (name, params) {
    // Guard: jangan kirim event jika belum ada ID tracking
    var hasGA4   = typeof window.gtag   === 'function' && GA4_MEASUREMENT_ID;
    var hasPixel = typeof window.fbq    === 'function' && META_PIXEL_ID;

    if (hasGA4) {
      window.gtag('event', name, params || {});
    }

    if (hasPixel) {
      window.fbq('trackCustom', name, params || {});
    }

    // Debug mode: log ke console saat development (hapus di production)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      console.debug('[JKK tracking STUB]', name, params);
    }
  };

})();
