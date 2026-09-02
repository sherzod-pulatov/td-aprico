// ---------------------------------------------------------------------------
// Aprico Line — contact form
// No backend wired up yet: submitting swaps in a thank-you panel client-side.
// TODO: point the <form> at a real endpoint (e.g. Formspree, or your own
// serverless function) — see the comment near the <form> tag in contact.html.
// ---------------------------------------------------------------------------

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  var formWrapper = document.getElementById('contact-form-wrapper');
  var sentWrapper = document.getElementById('contact-sent-wrapper');
  var sentName = document.getElementById('contact-sent-name');
  var resetBtn = document.getElementById('contact-reset');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements['name'].value.trim();
    sentName.textContent = name || 'друг';
    formWrapper.style.display = 'none';
    sentWrapper.style.display = 'flex';
  });

  resetBtn.addEventListener('click', function () {
    form.reset();
    sentWrapper.style.display = 'none';
    formWrapper.style.display = 'block';
  });
})();
