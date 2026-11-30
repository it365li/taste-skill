// the copy button's status in the page's language (<html lang>); a language without a row keeps English
const TEXT = {
  en: { copied: 'Reference copied.', manual: 'Select the reference and copy it manually.' },
  de: { copied: 'Referenz kopiert.', manual: 'Bitte die Referenz markieren und selbst kopieren.' },
}[String(document.documentElement.lang || '').toLowerCase().split('-')[0]] || { copied: 'Reference copied.', manual: 'Select the reference and copy it manually.' };

for (const root of document.querySelectorAll('[data-part="copy-button"]')) {
  const button = root.querySelector('button'),
    value = root.querySelector('code'),
    status = root.querySelector('[role=status]');
  if (!navigator.clipboard) continue;
  let timer;
  button.hidden = false;
  button.onclick = async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(value.textContent);
      button.textContent = '✓ Copied';
      status.textContent = TEXT.copied;
    } catch {
      status.textContent = TEXT.manual;
      return;
    }
    timer = setTimeout(() => {
      button.textContent = '⧉ Copy reference';
      status.textContent = '';
    }, 1200);
  };
}
