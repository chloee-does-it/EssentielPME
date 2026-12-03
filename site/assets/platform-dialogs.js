const platformIndex = document.querySelector('.platform-index');

function openPlatform(dialog, trigger) {
  if (dialog.open) return;
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.addEventListener('close', () => trigger.focus({preventScroll:true}), {once:true});
}

document.querySelectorAll('.platform-dialog').forEach(dialog => {
  const button = document.querySelector(`button[aria-controls="${dialog.id}"]`);
  button.addEventListener('click', () => openPlatform(dialog, button));
  dialog.querySelector('.plat-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
});

platformIndex.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#plat-"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const dialog = document.getElementById(link.hash.slice(1) + '-dialog');
  if (dialog) {
    event.preventDefault();
    openPlatform(dialog, link);
  }
});

function openLinkedPlatform() {
  const card = document.getElementById(location.hash.slice(1));
  if (!card?.matches('.plat-card')) return;
  openPlatform(card.querySelector('dialog'), card.querySelector('.plat-more'));
}
openLinkedPlatform();
window.addEventListener('hashchange', openLinkedPlatform);
