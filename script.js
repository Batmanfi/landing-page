function copyText(sourceId, button) {
  var source = document.getElementById(sourceId);
  if (!source) return;
  var text = source.textContent;

  function showCopied() {
    var original = button.textContent;
    button.textContent = 'Copied to clipboard';
    button.disabled = true;
    setTimeout(function () {
      button.textContent = original;
      button.disabled = false;
    }, 1800);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showCopied, function () {
      fallbackCopy(text, showCopied);
    });
  } else {
    fallbackCopy(text, showCopied);
  }
}

function fallbackCopy(text, onSuccess) {
  var textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
    onSuccess();
  } catch (err) {
    // ignore
  }
  document.body.removeChild(textarea);
}

document.addEventListener('DOMContentLoaded', function () {
  var copyHeroBtn = document.getElementById('copyHeroBtn');
  if (copyHeroBtn) {
    copyHeroBtn.addEventListener('click', function () {
      copyText('heroPrompt', copyHeroBtn);
    });
  }

  var copyFullBtn = document.getElementById('copyFullBtn');
  if (copyFullBtn) {
    copyFullBtn.addEventListener('click', function () {
      copyText('fullPrompt', copyFullBtn);
    });
  }
});
