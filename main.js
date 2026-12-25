(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    var yr = new Date().getFullYear();
    if (yr >= 2026) {
      yearEl.textContent = String(yr);
    }
  }

  // Simulated hex cipher stream in hero telemetry bar
  var hexEl = document.getElementById("live-hex-stream");
  var hexPool = "0123456789ABCDEF";
  function randomByte() {
    return (
      "0x" +
      hexPool.charAt(Math.floor(Math.random() * 16)) +
      hexPool.charAt(Math.floor(Math.random() * 16))
    );
  }
  if (hexEl) {
    window.setInterval(function () {
      hexEl.textContent =
        randomByte() +
        " " +
        randomByte() +
        " " +
        randomByte() +
        " " +
        randomByte() +
        " // OPAQUE";
    }, 1800);
  }

  // Interactive Blind Relay packet dispatch simulator
  var pulseBtn = document.getElementById("sim-pulse-btn");
  var beamLeft = document.getElementById("beam-left");
  var beamRight = document.getElementById("beam-right");
  var logEl = document.getElementById("console-log");
  var frameCounter = 1;

  if (pulseBtn && beamLeft && beamRight && logEl) {
    pulseBtn.addEventListener("click", function () {
      var seq = String(frameCounter++).padStart(4, "0");
      var tag = randomByte() + randomByte().slice(2);
      beamLeft.classList.remove("firing");
      beamRight.classList.remove("firing");
      void beamLeft.offsetWidth;
      beamLeft.classList.add("firing");
      logEl.textContent =
        "[FRAME #" +
        seq +
        "] NODE-ALPHA -> BLIND RELAY :9400 (CIPHERTEXT " +
        tag +
        "...) // RELAY CANNOT DECRYPT";

      window.setTimeout(function () {
        void beamRight.offsetWidth;
        beamRight.classList.add("firing");
        logEl.textContent =
          "[FRAME #" +
          seq +
          "] BLIND RELAY :9400 -> NODE-OMEGA // DELIVERED & AUTHENTICATED (0 BYTES RETAINED)";
      }, 420);
    });
  }

  // Full-2K Lightbox modal
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-caption");
  var lbClose = document.getElementById("lightbox-close");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  var triggers = document.querySelectorAll("[data-lightbox-src]");
  for (var i = 0; i < triggers.length; i++) {
    triggers[i].addEventListener("click", function () {
      var src = this.getAttribute("data-lightbox-src");
      var cap = this.getAttribute("data-lightbox-caption") || "";
      if (lightbox && lbImg && lbCap && src) {
        lbImg.src = src;
        lbImg.alt = cap;
        lbCap.textContent = cap;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      }
    });
  }

  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });
})();
