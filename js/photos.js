document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('.gallary_container');
  const dialog = document.getElementById('photo-lightbox');

  if (!gallery || !(dialog instanceof HTMLDialogElement)) {
    return;
  }

  const thumbnails = Array.from(gallery.querySelectorAll('.photo-thumbnail'));
  const images = thumbnails.map(thumbnail => thumbnail.querySelector('img'));
  const lightboxImage = dialog.querySelector('.photo-lightbox__image');
  const closeButton = dialog.querySelector('.photo-lightbox__close');
  const previousButton = dialog.querySelector('.photo-lightbox__previous');
  const nextButton = dialog.querySelector('.photo-lightbox__next');
  const counter = dialog.querySelector('.photo-lightbox__counter');
  const stage = dialog.querySelector('.photo-lightbox__stage');

  if (
    thumbnails.length === 0 ||
    images.some(image => !image) ||
    !(lightboxImage instanceof HTMLImageElement) ||
    !(closeButton instanceof HTMLButtonElement) ||
    !(previousButton instanceof HTMLButtonElement) ||
    !(nextButton instanceof HTMLButtonElement) ||
    !(counter instanceof HTMLElement) ||
    !(stage instanceof HTMLElement)
  ) {
    return;
  }

  let currentIndex = 0;
  let activeThumbnail = null;

  function showPhoto(index) {
    currentIndex = (index + images.length) % images.length;
    const image = images[currentIndex];

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    counter.textContent = `Photo ${currentIndex + 1} of ${images.length}`;
  }

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
      activeThumbnail = thumbnail;
      showPhoto(index);
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));

  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === stage) {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    if (activeThumbnail && document.contains(activeThumbnail)) {
      activeThumbnail.focus();
    }
  });
});
