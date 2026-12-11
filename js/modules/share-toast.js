let shareButton;
let shareToast;

let isInitialized = false;
let boundHandleClickOutsideRef = null;
let boundHandleEscapeRef = null;

function isOpen() {
  return shareToast.classList.contains("toast--is-active"); 
}

function openShare() {
  shareToast.hidden = false;
  shareToast.setAttribute("aria-hidden", "false");
  void shareToast.offsetWidth;

  shareToast.classList.add("toast--is-active");
  shareButton.classList.add("button--is-active");
  shareButton.setAttribute("aria-expanded", "true");

  shareToast.querySelector("a")?.focus();
}

async function closeShare({ returnFocus = true } = {}) {
  if (!isOpen()) return;

  shareToast.classList.remove("toast--is-active");
  shareButton.classList.remove("button--is-active");
  shareButton.setAttribute("aria-expanded", "false");
  if (returnFocus) {
    shareButton.focus();
  }

  await Promise.allSettled(
    shareToast.getAnimations().map(animation => animation.finished)
  );

  if (!isOpen()) {
    shareToast.hidden = true;
    shareToast.setAttribute("aria-hidden", "true");
  }
}

function toggleShare() {
  isOpen() ? closeShare() : openShare();
}

function handleClickOutside(event) {
  if (
    !shareToast.contains(event.target) &&
    !shareButton.contains(event.target)
  ) {
    closeShare({ returnFocus: false });
  }
}

function handleEscape(event) {
  if (event.key === "Escape") {
    closeShare();
  }
}

export function initShare() {

  if (isInitialized) return;

  shareButton = document.getElementById("article-share-toggle");
  shareToast = document.getElementById("share-panel");

  if (!shareButton || !shareToast) return;

  boundHandleClickOutsideRef = handleClickOutside;
  boundHandleEscapeRef = handleEscape;

  shareButton.addEventListener("click", toggleShare);
  document.addEventListener("pointerdown", boundHandleClickOutsideRef);
  document.addEventListener("keydown", boundHandleEscapeRef);

  isInitialized = true;
}

export function destroyShare() {
  if (!isInitialized) return;

  // remove listeners to avoid leaks and duplicate handlers
  shareButton.removeEventListener("click", toggleShare);
  document.removeEventListener("pointerdown", boundHandleClickOutsideRef);
  document.removeEventListener("keydown", boundHandleEscapeRef);
  boundHandleClickOutsideRef = null;
  boundHandleEscapeRef = null;
  isInitialized = false;
}