const productGallery = document.querySelector(".product-gallery");

if (productGallery) {
  const slides = [...productGallery.querySelectorAll(".gallery-zoom")];
  const controls = productGallery.querySelector(".gallery-controls");
  const status = productGallery.querySelector(".gallery-status");
  const dialog = productGallery.querySelector(".gallery-dialog");
  const dialogImage = dialog.querySelector(".gallery-dialog-image");
  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    for (const [position, slide] of slides.entries()) {
      slide.hidden = position !== currentIndex;
    }

    const side = slides[currentIndex].dataset.side;
    status.textContent = `${side} · ${currentIndex + 1} av ${slides.length}`;
  }

  controls.querySelector("[data-prev]").addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });

  controls.querySelector("[data-next]").addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });

  if (typeof dialog.showModal === "function") {
    for (const slide of slides) {
      slide.setAttribute("aria-haspopup", "dialog");

      slide.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
          return;
        }

        event.preventDefault();
        const picture = slide.querySelector("picture").cloneNode(true);
        picture.classList.remove("product-photo");
        picture.querySelector("img").loading = "eager";
        dialogImage.replaceChildren(picture);
        slide.focus({ preventScroll: true });
        dialog.showModal();
      });
    }
  }

  showSlide(0);
  controls.hidden = false;
}