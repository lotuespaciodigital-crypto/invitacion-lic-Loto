const apertura = document.getElementById("apertura");
const contenido = document.getElementById("contenido");
const musica = document.getElementById("musica");
const btnCon = document.getElementById("btn-con-musica");
const btnSin = document.getElementById("btn-sin-musica");
const btnToggle = document.getElementById("btn-toggle-musica");

musica.volume = 0.6;

function entrar(conMusica) {
  if (conMusica) {
    // Tiene que ejecutarse dentro del click para que el navegador lo permita
    musica.play().catch(() => {});
    btnToggle.hidden = false;
  }

  apertura.classList.add("salir");
  setTimeout(() => {
    apertura.hidden = true;
    contenido.hidden = false;
    window.scrollTo(0, 0);
  }, 600);
}

btnCon.addEventListener("click", () => entrar(true));
btnSin.addEventListener("click", () => entrar(false));

btnToggle.addEventListener("click", () => {
  if (musica.paused) {
    musica.play();
    btnToggle.classList.remove("silenciada");
  } else {
    musica.pause();
    btnToggle.classList.add("silenciada");
  }
});
