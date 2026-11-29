const books = [
  { id: 'lemon-pie-night', title: 'Lemon Pie Night', type: 'Manga', status: 'En emisión', genre: 'Yuri · Drama', chapters: 5, visits: 45, author: 'Yuri Island', cover: 'covers/lemon-pie-night.jpg', description: 'Una historia de romance y decisiones bajo las luces de una noche especial.', added: 7 },
  { id: 'programmed-love', title: 'Progammed To Love you', type: 'Manhua', status: 'En emisión', genre: "Sci-Fi · Romance Girls' Love", chapters: 4, visits: 21, author: 'Yuri Island', cover: 'covers/cover-peach.svg', description: 'Entre líneas de código y sentimientos, una nueva forma de amor comienza a aparecer.', added: 6 },
  { id: 'falling-asleep', title: 'Falling Asleep Together', type: 'Manhua', status: 'En emisión', genre: 'Yuri · Drama', chapters: 4, visits: 47, author: 'Yuri Island', cover: 'covers/cover-lilac.svg', description: 'Una historia tranquila sobre la cercanía, el descanso y los sentimientos compartidos.', added: 5 },
  { id: 'forbidden-girl', title: 'With That Forbidden Girl In A Forbidden Place', type: 'Manga', status: 'Finalizada', genre: 'Yuri · Drama', chapters: 4, visits: 49, author: 'Yuri Island', cover: 'covers/with-that-forbidden-girl.jpg', description: 'Dos chicas se encuentran en un lugar donde cada instante puede cambiarlo todo.', added: 4 },
  { id: 'alls-nice', title: "All's Nice!", type: 'Manhwa', status: 'En emisión', genre: 'Yuri · Drama', chapters: 16, visits: 66, author: 'Yuri Island', cover: 'covers/cover-sunset.svg', description: 'Una nueva historia yuri llega a la biblioteca de Yuri Island.', added: 3 },
  { id: 'on-a-leash', title: 'On a Leash - Epilogos', type: 'Manhua', status: 'Finalizada', genre: 'Yuri · Drama', chapters: 15, visits: 54, author: 'Yuri Island', cover: 'covers/cover-green.svg', description: 'Un epílogo sobre los vínculos, el camino recorrido y lo que viene después.', added: 2 },
  { id: 'let-loose', title: 'Let Loose', type: 'Manhua', status: 'En emisión', genre: 'Yuri · Romance', chapters: 13, visits: 73, author: 'Yuri Island', cover: 'covers/cover-night.svg', description: 'Una historia yuri sobre aprender a soltar el miedo y avanzar juntas.', added: 1 }
];

const page = document.body.dataset.page || 'inicio';
const categoryForPage = { mangas: 'Manga', manhuas: 'Manhua', manhwas: 'Manhwa' };
const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const statusFilter = document.querySelector('#status');
const sortSelect = document.querySelector('#sort');
const count = document.querySelector('#count');
const categoryLabel = document.querySelector('#category-label');
let empty = document.querySelector('#empty');
let dialog = null;
const accountDialog = document.querySelector('#account-dialog');
document.querySelectorAll('.notes, #story-dialog').forEach((view) => view.remove());
const favorites = new Set(JSON.parse(localStorage.getItem('yuri-island:favorites') || '[]'));
let favoritesOnly = false;
let activeBook = null;
let toastTimer;

const pageTitles = { inicio: 'Descubre tu próxima historia yuri a leer', mangas: 'Mangas', manhuas: 'Manhuas', manhwas: 'Manhwas' };
const pageDescriptions = { inicio: 'Mangas, Manhuas, Manhwas, Oel y Ricolinos en un solo lugar.', mangas: 'Mangas, Manhuas, Manhwas, Oel y Ricolinos en un solo lugar: un rincón para tu próxima lectura.', manhuas: 'Mangas, Manhuas, Manhwas, Oel y Ricolinos en un solo lugar: un rincón para tu próxima lectura.', manhwas: 'Mangas, Manhuas, Manhwas, Oel y Ricolinos en un solo lugar: un rincón para tu próxima lectura.'}
document.querySelector('#page-title').textContent = pageTitles[page] || pageTitles.inicio;
document.querySelector('.intro p').textContent = pageDescriptions[page] || pageDescriptions.inicio;
document.querySelectorAll('[data-page-link]').forEach((link) => {
  if (link.dataset.pageLink === page) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});
document.querySelector('.section-line')?.setAttribute('id', 'favoritos');

function normalized(value) {
  return value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function getVisibleBooks() {
  const term = normalized(search.value.trim());
  const category = categoryForPage[page];
  let visible = books.filter((book) => {
    const matchesCategory = !category || book.type === category;
    const matchesStatus = statusFilter.value === 'Todos' || book.status === statusFilter.value;
    const matchesTerm = !term || normalized(`${book.title} ${book.author} ${book.genre} ${book.type}`).includes(term);
    const matchesFavorite = !favoritesOnly || favorites.has(book.id);
    return matchesCategory && matchesStatus && matchesTerm && matchesFavorite;
  });

  if (sortSelect.value === 'title') visible = visible.toSorted((a, b) => a.title.localeCompare(b.title, 'es'));
  if (sortSelect.value === 'chapters') visible = visible.toSorted((a, b) => b.chapters - a.chapters);
  return visible;
}

function createCard(book) {
  const article = document.createElement('article');
  article.className = 'card';
  article.dataset.bookId = book.id;

  const coverButton = document.createElement('button');
  coverButton.type = 'button';
  coverButton.className = 'cover-hit';
  coverButton.setAttribute('aria-label', `Abrir ${book.title}`);
  const cover = document.createElement('div');
  cover.className = 'cover';
  const image = document.createElement('img');
  image.src = book.cover;
  image.alt = `Portada ilustrada de ${book.title}`;
  image.loading = 'eager';
  const type = document.createElement('span');
  type.className = 'cover-type';
  type.textContent = book.type;
  cover.append(image, type);
  coverButton.append(cover);

  const info = document.createElement('div');
  info.className = 'card-info';
  const top = document.createElement('div');
  top.className = 'card-top';
  const state = document.createElement('span');
  state.className = 'status-dot';
  state.textContent = book.status;
  const heart = document.createElement('button');
  heart.type = 'button';
  heart.className = `heart${favorites.has(book.id) ? ' is-favorite' : ''}`;
  heart.dataset.favoriteId = book.id;
  heart.setAttribute('aria-label', favorites.has(book.id) ? `Quitar ${book.title} de favoritos` : `Guardar ${book.title} en favoritos`);
  heart.setAttribute('aria-pressed', String(favorites.has(book.id)));
  heart.textContent = favorites.has(book.id) ? '♥' : '♡';
  top.append(state, heart);

  const title = document.createElement('button');
  title.type = 'button';
  title.className = 'card-title';
  title.dataset.openBook = book.id;
  title.textContent = book.title;
  const genre = document.createElement('p');
  genre.textContent = book.genre;
  const stats = document.createElement('small');
  stats.textContent = `${book.chapters} capítulos · ${book.visits} visitas`;
  info.append(top, title, genre, stats);
  article.append(coverButton, info);
  return article;
}

function render() {
  const visible = getVisibleBooks();
  grid.replaceChildren(...visible.map(createCard));
  count.textContent = `(${visible.length})`;
  categoryLabel.textContent = favoritesOnly ? 'Tus favoritas' : (categoryForPage[page] || 'Todas las historias');
  grid.hidden = visible.length === 0;
  if (visible.length) {
    if (empty) empty.hidden = true;
    return;
  }
  if (!empty) {
    empty = document.createElement('div');
    empty.id = 'empty';
    empty.className = 'empty';
    grid.after(empty);
  }
  empty.hidden = false;
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '✿';
  const heading = document.createElement('h3');
  heading.textContent = 'Aún no hay historias aquí';
  const message = document.createElement('p');
  message.textContent = 'Prueba otra búsqueda o cambia los filtros.';
  const button = document.createElement('button');
  button.id = 'clear-filters';
  button.className = 'button secondary';
  button.type = 'button';
  button.textContent = 'Ver todas';
  empty.replaceChildren(icon, heading, message, button);
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2200);
}

function saveFavorites() {
  localStorage.setItem('yuri-island:favorites', JSON.stringify([...favorites]));
}

function toggleFavorite(id) {
  const book = books.find((item) => item.id === id);
  if (!book) return;
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast('Se quitó de tus favoritas.');
  } else {
    favorites.add(id);
    showToast('Se guardó en tus favoritas.');
  }
  saveFavorites();
  render();
  if (activeBook?.id === id) updateDialogFavorite();
}

function updateDialogFavorite() {
  const saved = activeBook && favorites.has(activeBook.id);
  const button = dialog?.querySelector('.dialog-favorite');
  button.textContent = saved ? '♥ Guardada en favoritas' : '♡ Guardar en favoritos';
  button.setAttribute('aria-pressed', String(Boolean(saved)));
}

function openBook(id) {
  const book = books.find((item) => item.id === id);
  if (!book) return;
  activeBook = book;
  dialog?.remove();
  dialog = document.createElement('dialog');
  dialog.className = 'story-dialog';
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.innerHTML = '<button class="dialog-close" type="button" aria-label="Cerrar">×</button><div class="dialog-layout"><img alt=""><div><span class="eyebrow"></span><h2 id="dialog-title"></h2><p class="dialog-meta"></p><p class="dialog-description"></p><div class="chapter-preview"><h3>Capítulos</h3><ol></ol></div><button class="button primary dialog-favorite" type="button">♡ Guardar en favoritos</button></div></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('.dialog-layout img');
  image.src = book.cover;
  image.alt = `Portada ilustrada de ${book.title}`;
  dialog.querySelector('.eyebrow').textContent = book.type;
  dialog.querySelector('#dialog-title').textContent = book.title;
  dialog.querySelector('.dialog-meta').textContent = `${book.author} · ${book.genre} · ${book.status}`;
  dialog.querySelector('.dialog-description').textContent = book.description;
  const chapterList = dialog.querySelector('ol');
  chapterList.replaceChildren(...Array.from({ length: Math.min(book.chapters, 5) }, (_, index) => {
    const item = document.createElement('li');
    item.textContent = `Capítulo ${book.chapters - index}`;
    return item;
  }));
  updateDialogFavorite();
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.dialog-favorite').addEventListener('click', () => activeBook && toggleFavorite(activeBook.id));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialog.remove();
    dialog = null;
    activeBook = null;
  }, { once: true });
  dialog.showModal();
}

search.addEventListener('input', render);
statusFilter.addEventListener('change', render);
sortSelect.addEventListener('change', render);
grid.addEventListener('click', (event) => {
  const favoriteButton = event.target.closest('[data-favorite-id]');
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }
  const card = event.target.closest('.card');
  if (card) openBook(card.dataset.bookId);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#clear-filters')) return;
  search.value = '';
  statusFilter.value = 'Todos';
  sortSelect.value = 'recent';
  favoritesOnly = false;
  render();
  search.focus();
});
document.querySelectorAll('[data-favorites-link]').forEach((link) => link.addEventListener('click', (event) => {
  if (page === 'inicio') {
    event.preventDefault();
    favoritesOnly = !favoritesOnly;
    render();
    document.querySelector('#favoritos').scrollIntoView({ behavior: 'smooth' });
  }
}));
function showInfoView(name) {
  const views = {
    staff: ['Staff', '<h3>Objetivo del staff</h3><p>Compartir historias y ayudar a que cada persona encuentre su próxima lectura.</p><h3>Miembros</h3><ul><li>Edición y recomendaciones</li><li>Diseño e ilustración</li><li>Comunidad lectora</li></ul>'],
    acerca: ['Acerca de Yuri Island', '<p>Yuri Island es un rincón dedicado a las historias yuri: Mangas, Manhuas, Manhwas, Oel y Ricolinos. Un lugar para descubrir nuevas obras, leer a tu ritmo y compartir lo que te apasiona.</p>'],
    contacto: ['Contacto', '<p>¿Tienes una sugerencia o quieres colaborar? Escríbenos.</p><a href="mailto:hola@lecturas.example">Enviar un mensaje →</a>']
  };
  const [title, content] = views[name];
  const viewDialog = document.createElement('dialog');
  viewDialog.className = 'story-dialog';
  viewDialog.setAttribute('aria-labelledby', 'view-title');
  viewDialog.innerHTML = '<button class="dialog-close" type="button" aria-label="Cerrar">×</button><span class="eyebrow">YURI ISLAND</span><h2 id="view-title"></h2><div class="view-content"></div>';
  viewDialog.querySelector('#view-title').textContent = title;
  viewDialog.querySelector('.view-content').innerHTML = content;
  document.body.append(viewDialog);
  viewDialog.querySelector('.dialog-close').addEventListener('click', () => viewDialog.close());
  viewDialog.addEventListener('click', (event) => {
    if (event.target === viewDialog) viewDialog.close();
  });
  viewDialog.addEventListener('close', () => viewDialog.remove(), { once: true });
  viewDialog.showModal();
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const view = new URL(link.href, location.href).hash.slice(1);
  if (!['staff', 'acerca', 'contacto'].includes(view)) return;
  event.preventDefault();
  showInfoView(view);
});

accountDialog.querySelector('#account-close').addEventListener('click', () => accountDialog.close());
accountDialog.addEventListener('click', (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
document.querySelector('#account-button').addEventListener('click', () => accountDialog.showModal());
document.querySelector('#theme-toggle').addEventListener('click', () => {
  const light = document.body.dataset.theme !== 'light';
  document.body.dataset.theme = light ? 'light' : 'dark';
  localStorage.setItem('yuri-island:theme', light ? 'light' : 'dark');
});
const savedTheme = localStorage.getItem('yuri-island:theme');
if (savedTheme === 'light') document.body.dataset.theme = 'light';
render();
