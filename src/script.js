let filtroActual = 'Todos';

function cargarAnimes() {
  const datos = localStorage.getItem('animes');
  return datos ? JSON.parse(datos) : [];
}

function guardarAnimes(lista) {
  localStorage.setItem('animes', JSON.stringify(lista));
}

function claseEstado(estado) {
  if (estado === 'Viendo')     return 'estado-viendo';
  if (estado === 'Completado') return 'estado-completado';
  return 'estado-pendiente';
}

function dotEstado(estado) {
  if (estado === 'Viendo')     return '●';
  if (estado === 'Completado') return '✔';
  return '○';
}

function mostrarAnimes(lista) {
  const contenedor = document.getElementById('lista-animes');

  if (lista.length === 0) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">⬡</div>
        <p>No hay animes aquí todavía.</p>
      </div>`;
    return;
  }

  contenedor.innerHTML = lista.map(anime => `
    <div class="anime-card">
      <div class="card-title">${anime.titulo}</div>

      <div class="card-meta">
        <div class="card-meta-row">
          <span class="meta-icon">🎭</span>
          <span>${anime.genero || '—'}</span>
        </div>
        <div class="card-meta-row">
          <span class="meta-icon">📺</span>
          <span>${anime.episodios || 0} episodios</span>
        </div>
        <div class="card-meta-row">
          <span class="meta-icon">⭐</span>
          <span>${anime.puntuacion ? '★'.repeat(anime.puntuacion) : 'Sin puntuación'}</span>
        </div>
      </div>

      <div class="card-estado ${claseEstado(anime.estado)}">
        <span>${dotEstado(anime.estado)}</span>
        ${anime.estado}
      </div>

      <div class="card-actions">
        <button class="btn-card btn-completar" onclick="completarAnime(${anime.id})">✔ Completar</button>
        <button class="btn-card btn-eliminar"  onclick="eliminarAnime(${anime.id})">✕ Eliminar</button>
      </div>
    </div>
  `).join('');
}

function completarAnime(id) {
  const lista = cargarAnimes();
  const anime = lista.find(a => a.id === id);
  if (anime) {
    anime.estado = 'Completado';
    guardarAnimes(lista);
    renderLista();
  }
}

function eliminarAnime(id) {
  let lista = cargarAnimes();
  lista = lista.filter(a => a.id !== id);
  guardarAnimes(lista);
  renderLista();
}

function setFiltro(filtro, btn) {
  filtroActual = filtro;
  document.querySelectorAll('.filtro').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');
  renderLista();
}

function renderLista() {
  const query = document.getElementById('input-buscar').value.toLowerCase();
  let lista = cargarAnimes();

  if (filtroActual !== 'Todos') {
    lista = lista.filter(a => a.estado === filtroActual);
  }
  if (query) {
    lista = lista.filter(a => a.titulo.toLowerCase().includes(query));
  }

  mostrarAnimes(lista);
  actualizarContador();
}

function actualizarContador() {
  const lista = cargarAnimes();
  document.getElementById('cnt-total').textContent      = lista.length;
  document.getElementById('cnt-viendo').textContent     = lista.filter(a => a.estado === 'Viendo').length;
  document.getElementById('cnt-completado').textContent = lista.filter(a => a.estado === 'Completado').length;
  document.getElementById('cnt-pendiente').textContent  = lista.filter(a => a.estado === 'Pendiente').length;
}

const estrellas = document.querySelectorAll('.star');
 estrellas.forEach( function(estrella){
  
  estrella.addEventListener('click', function(){
    
    const valorclic = parseInt(estrella.dataset.value);

  

  document.getElementById('input-puntuacion').value = valorclic;

  estrellas.forEach(function(otraEstrella){
    const valorOtra = parseInt(otraEstrella.dataset.value);
    if (valorOtra <= valorclic){
      otraEstrella.classList.add('selected');
    } else {
      otraEstrella.classList.remove('selected');
    }
    });
     
  });
 });

document.getElementById('btn-agregar').addEventListener('click', function () {
  const titulo      = document.getElementById('input-titulo').value.trim();
  const genero      = document.getElementById('input-genero').value.trim();
  const episodios   = document.getElementById('input-episodios').value.trim();
  const puntuacion  = document.getElementById('input-puntuacion').value.trim();
  const estado      = document.getElementById('input-estado').value;

  if (!titulo) { alert('El título no puede estar vacío.'); return; }
  if (!genero)  { alert('El género no puede estar vacío.'); return; }

  const lista = cargarAnimes();
  const nuevoAnime = {
    id: lista.length > 0 ? Math.max(...lista.map(a => a.id)) + 1 : 1,
    titulo,
    genero,
    episodios: Number(episodios) || 0,
    puntuacion: puntuacion !== '' ? Number(puntuacion) : null ,
    estado
  };

  lista.push(nuevoAnime);
  guardarAnimes(lista);

  filtroActual = 'Todos';
  document.querySelectorAll('.filtro').forEach(b => b.classList.remove('activo'));
  document.querySelector('.filtro').classList.add('activo');

  document.getElementById('input-titulo').value      = '';
  document.getElementById('input-genero').value      = '';
  document.getElementById('input-episodios').value   = '';
  document.getElementById('input-puntuacion').value  = '';
  document.querySelectorAll('.star').forEach(b => b.classList.remove('selected'));

  renderLista();
});

document.getElementById('input-buscar').addEventListener('input', renderLista);

renderLista();
