const pantallabienv = document.getElementById('pantallabienv');

function ocultarBienv() {
  pantallabienv.style.opacity = '0';
  setTimeout(() => pantallabienv.style.display = 'none', 500);
}

pantallabienv.addEventListener('click', ocultarBienv);
window.addEventListener('scroll', ocultarBienv);

const tarjs = document.querySelectorAll('.tarj');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.2 });

tarjs.forEach(tarj => observador.observe(tarj));