

const start = document.getElementById("start");

const camera = document.getElementById("camera");

const capture = document.getElementById("capture");

const canvas = document.getElementById("photo");

const save = document.getElementById("save");

const status = document.getElementById("status");

let stream;

start.addEventListener("click", async () => {

  try {

    stream = await navigator.mediaDevices.getUserMedia({

      video: { facingMode: "user" },

      audio: false

    });

    camera.srcObject = stream;

    camera.hidden = false;

    capture.hidden = false;

    start.hidden = true;

    status.textContent = "Fotocamera attiva.";

  } catch (error) {

    status.textContent = "Accesso alla fotocamera non riuscito.";

  }

});

capture.addEventListener("click", () => {

  if (!camera.videoWidth) return;

  canvas.width = camera.videoWidth;

  canvas.height = camera.videoHeight;

  const ctx = canvas.getContext("2d");

  ctx.translate(canvas.width, 0);

  ctx.scale(-1, 1);

  ctx.drawImage(camera, 0, 0);

  canvas.toBlob((blob) => {

    const url = URL.createObjectURL(blob);

    save.href = url;

    save.download = "fotografia.jpg";

    save.textContent = "Salva fotografia";

    save.hidden = false;

    status.textContent = "Fotografia scattata!";

  }, "image/jpeg");

});
