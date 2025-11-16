// ========= CONFIG =========
const OMDB_API_KEY = '9ebb2ade' // <-- заміни на свій ключ
const OMDB_BASE_URL = 'https://www.omdbapi.com/'

// ========= CREATE STYLES VIA JS =========
function injectStyles() {
  const style = document.createElement('style')
  style.textContent = `
    :root {
      --bg-color: #050816;
      --card-bg: #0f172a;
      --accent: #3b82f6;
      --accent-soft: rgba(59, 130, 246, 0.1);
      --text: #e5e7eb;
      --text-muted: #9ca3af;
      --error: #f97373;
      --border-radius: 12px;
      --transition-fast: 150ms ease-out;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: radial-gradient(circle at top, #1d2333 0, #020617 50%, #000 100%);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      align-items: stretch;
      justify-content: center;
    }

    .app {
      width: 100%;
      max-width: 960px;
      padding: 24px 16px 32px;
      margin: 0 auto;
    }

    .app-header {
      margin-bottom: 24px;
      text-align: center;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.3);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      margin-bottom: 10px;
    }

    .badge-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--accent);
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.9);
    }

    .title {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .title span {
      color: var(--accent);
    }

    .subtitle {
      font-size: 14px;
      color: var(--text-muted);
    }

    .search-card {
      background: rgba(15, 23, 42, 0.95);
      border-radius: 16px;
      padding: 16px 16px 14px;
      border: 1px solid rgba(148, 163, 184, 0.3);
      box-shadow:
        0 18px 45px rgba(15, 23, 42, 0.9),
        0 0 0 1px rgba(15, 23, 42, 0.8);
      margin-bottom: 18px;
      backdrop-filter: blur(16px);
    }

    .search-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-muted);
      margin-bottom: 4px;
    }

    .search-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .search-input-wrapper {
      position: relative;
      flex: 1;
    }

    .search-input {
      width: 100%;
      padding: 10px 34px 10px 32px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.4);
      background: rgba(15, 23, 42, 0.8);
      color: var(--text);
      font-size: 14px;
      outline: none;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast), background var(--transition-fast), transform 80ms ease-out;
    }

    .search-input::placeholder {
      color: var(--text-muted);
    }

    .search-input:focus {
      border-color: var(--accent);
      box-shadow:
        0 0 0 1px rgba(37, 99, 235, 0.7),
        0 0 18px rgba(37, 99, 235, 0.5);
      background: rgba(15, 23, 42, 1);
      transform: translateY(-0.5px);
    }

    .search-icon-left {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 14px;
      opacity: 0.9;
    }

    .search-icon-right {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent);
      opacity: 0.85;
    }

    .hint {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 6px;
    }

    .hint span {
      color: var(--accent);
    }

    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 10px;
      gap: 10px;
    }

    .results-title {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    .results-meta {
      font-size: 12px;
      color: var(--text-muted);
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.3);
      font-size: 11px;
    }

    .pill-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--accent);
    }

    .results {
      min-height: 120px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 12px;
    }

    .empty-state,
    .message {
      grid-column: 1 / -1;
      padding: 16px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px dashed rgba(148, 163, 184, 0.5);
      font-size: 14px;
      color: var(--text-muted);
    }

    .empty-state-title {
      font-weight: 600;
      margin-bottom: 4px;
      color: var(--text);
    }

    .movie-card {
      display: flex;
      flex-direction: column;
      background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.08), transparent 55%),
                  var(--card-bg);
      border-radius: 14px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      overflow: hidden;
      box-shadow: 0 14px 30px rgba(15, 23, 42, 0.9);
      transition: transform 120ms ease-out, box-shadow 120ms ease-out, border-color var(--transition-fast);
      cursor: pointer;
    }

    .movie-card:hover {
      transform: translateY(-4px) scale(1.01);
      box-shadow:
        0 18px 45px rgba(15, 23, 42, 1),
        0 0 22px rgba(37, 99, 235, 0.4);
      border-color: rgba(59, 130, 246, 0.7);
    }

    .movie-poster-wrapper {
      position: relative;
      padding-top: 145%;
      overflow: hidden;
      background: radial-gradient(circle at 30% 0, #1f2937 0, #020617 50%, #000 100%);
    }

    .movie-poster {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 200ms ease-out, filter 200ms ease-out, opacity 200ms ease-out;
    }

    .movie-card:hover .movie-poster {
      transform: scale(1.03);
      filter: saturate(1.2);
    }

    .movie-poster.fallback {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      color: var(--text-muted);
      padding: 8px;
      text-align: center;
    }

    .movie-info {
      padding: 10px 11px 9px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .movie-title {
      font-size: 14px;
      font-weight: 600;
      line-height: 1.3;
    }

    .movie-meta-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--text-muted);
    }

    .movie-type {
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(148, 163, 184, 0.5);
      font-size: 10px;
    }

    .movie-year {
      font-weight: 500;
      color: var(--accent);
    }

    .loader {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      border: 2px solid rgba(148, 163, 184, 0.4);
      border-top-color: var(--accent);
      animation: spin 600ms linear infinite;
      margin-left: 6px;
    }

    .results-meta-loading {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .message-error {
      color: var(--error);
      border-color: rgba(248, 113, 113, 0.5);
      background: rgba(15, 23, 42, 0.9);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 640px) {
      .app {
        padding-top: 20px;
      }

      .title {
        font-size: 22px;
      }

      .search-card {
        padding: 14px 12px 12px;
      }

      .results {
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
      }
    }
  `
  document.head.appendChild(style)
}

// ========= API =========

async function fetchMovies(query) {
  if (!query || query.trim().length < 2) {
    return { Search: [], totalResults: 0, Response: 'False' }
  }

  const url = `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query.trim())}`

  const res = await fetch(url)
  const data = await res.json()

  return data
}

// ========= HELPERS =========

function debounce(fn, delay = 400) {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

function createElement(tag, className, text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text) el.textContent = text
  return el
}

// ========= UI =========

function createLayout() {
  const app = createElement('div', 'app')

  // header
  const header = createElement('div', 'app-header')
  const badge = createElement('div', 'badge')
  const badgeDot = createElement('span', 'badge-dot')
  const badgeText = document.createTextNode('OMDb LiveSearch')
  badge.appendChild(badgeDot)
  badge.appendChild(badgeText)

  const title = createElement('h1', 'title')
  title.innerHTML = `Пошук <span>фільмів</span> онлайн`

  const subtitle = createElement(
    'p',
    'subtitle',
    'Вводьте назву фільму — результати оновлюються в режимі реального часу.'
  )

  header.appendChild(badge)
  header.appendChild(title)
  header.appendChild(subtitle)

  // search card
  const searchCard = createElement('section', 'search-card')
  const searchLabel = createElement('div', 'search-label', 'Пошук фільмів')

  const searchRow = createElement('div', 'search-row')
  const inputWrapper = createElement('div', 'search-input-wrapper')

  const input = createElement('input', 'search-input')
  input.type = 'text'
  input.placeholder = 'Наприклад: Inception, Matrix, Interstellar...'

  const leftIcon = createElement('span', 'search-icon-left', '🔍')
  const rightIcon = createElement('span', 'search-icon-right', 'LIVE')

  inputWrapper.appendChild(input)
  inputWrapper.appendChild(leftIcon)
  inputWrapper.appendChild(rightIcon)

  searchRow.appendChild(inputWrapper)

  const hint = createElement(
    'p',
    'hint',
    'Результати оновлюються автоматично. Мінімум 2 символи для початку пошуку.'
  )

  searchCard.appendChild(searchLabel)
  searchCard.appendChild(searchRow)
  searchCard.appendChild(hint)

  // results header
  const resultsHeader = createElement('div', 'results-header')
  const resultsTitle = createElement('div', 'results-title', 'Результати пошуку')
  const resultsMeta = createElement('div', 'results-meta')
  const pill = createElement('div', 'pill')
  const pillDot = createElement('span', 'pill-dot')
  const pillText = document.createTextNode('ничого не знайдено')
  pill.appendChild(pillDot)
  pill.appendChild(pillText)
  resultsMeta.appendChild(pill)

  resultsHeader.appendChild(resultsTitle)
  resultsHeader.appendChild(resultsMeta)

  // results container
  const resultsContainer = createElement('div', 'results')

  const emptyState = createElement('div', 'empty-state')
  const emptyTitle = createElement('div', 'empty-state-title', 'Почніть з пошуку')
  const emptyText = createElement(
    'div',
    null,
    'Введіть назву фільму англійською або українською, і ми покажемо знайдені результати.'
  )
  emptyState.appendChild(emptyTitle)
  emptyState.appendChild(emptyText)
  resultsContainer.appendChild(emptyState)

  app.appendChild(header)
  app.appendChild(searchCard)
  app.appendChild(resultsHeader)
  app.appendChild(resultsContainer)

  document.body.appendChild(app)

  return {
    input,
    resultsContainer,
    resultsMeta
  }
}

function renderLoading(resultsMeta, resultsContainer) {
  resultsMeta.innerHTML = ''
  const wrapper = createElement('div', 'results-meta-loading')
  wrapper.append('Шукаємо фільми')
  const spinner = createElement('div', 'loader')
  wrapper.appendChild(spinner)
  resultsMeta.appendChild(wrapper)

  resultsContainer.innerHTML = ''
  const msg = createElement('div', 'message', 'Зачекайте, триває пошук...')
  resultsContainer.appendChild(msg)
}

function renderError(resultsMeta, resultsContainer, errorText) {
  resultsMeta.innerHTML = ''
  const pill = createElement('div', 'pill')
  const dot = createElement('span', 'pill-dot')
  const text = document.createTextNode('помилка')
  pill.appendChild(dot)
  pill.appendChild(text)
  resultsMeta.appendChild(pill)

  resultsContainer.innerHTML = ''
  const msg = createElement('div', 'message message-error', errorText)
  resultsContainer.appendChild(msg)
}

function renderEmpty(resultsMeta, resultsContainer, query) {
  resultsMeta.innerHTML = ''
  const pill = createElement('div', 'pill')
  const dot = createElement('span', 'pill-dot')
  const text = document.createTextNode('0 результатів')
  pill.appendChild(dot)
  pill.appendChild(text)
  resultsMeta.appendChild(pill)

  resultsContainer.innerHTML = ''
  const empty = createElement('div', 'empty-state')
  const title = createElement('div', 'empty-state-title', 'Нічого не знайдено')
  const desc = createElement(
    'div',
    null,
    query
      ? `Ми не знайшли фільмів за запитом "${query}". Спробуйте змінити формулювання.`
      : 'Введіть мінімум 2 символи, щоб розпочати пошук.'
  )
  empty.appendChild(title)
  empty.appendChild(desc)
  resultsContainer.appendChild(empty)
}

function createMovieCard(movie) {
  const card = createElement('article', 'movie-card')

  const posterWrapper = createElement('div', 'movie-poster-wrapper')

  if (movie.Poster && movie.Poster !== 'N/A') {
    const img = createElement('img', 'movie-poster')
    img.src = movie.Poster
    img.alt = `${movie.Title} poster`
    posterWrapper.appendChild(img)
  } else {
    const fallback = createElement('div', 'movie-poster fallback', 'Постер недоступний')
    posterWrapper.appendChild(fallback)
  }

  const info = createElement('div', 'movie-info')
  const title = createElement('div', 'movie-title', movie.Title)

  const metaRow = createElement('div', 'movie-meta-row')
  const year = createElement('div', 'movie-year', movie.Year || '—')
  const type = createElement('div', 'movie-type', movie.Type || 'N/A')

  metaRow.appendChild(type)
  metaRow.appendChild(year)

  info.appendChild(title)
  info.appendChild(metaRow)

  card.appendChild(posterWrapper)
  card.appendChild(info)

  return card
}

function renderResults(resultsMeta, resultsContainer, data, query) {
  const total = Number(data.totalResults || 0)
  resultsMeta.innerHTML = ''

  const pill = createElement('div', 'pill')
  const dot = createElement('span', 'pill-dot')
  const text = document.createTextNode(`${total} результатів`)
  pill.appendChild(dot)
  pill.appendChild(text)
  resultsMeta.appendChild(pill)

  resultsContainer.innerHTML = ''

  if (!data.Search || !data.Search.length) {
    renderEmpty(resultsMeta, resultsContainer, query)
    return
  }

  data.Search.forEach((movie) => {
    const card = createMovieCard(movie)
    resultsContainer.appendChild(card)
  })
}

// ========= MAIN =========

function main() {
  injectStyles()
  const { input, resultsContainer, resultsMeta } = createLayout()

  const handleSearch = debounce(async (value) => {
    const query = value.trim()

    if (query.length < 2) {
      renderEmpty(resultsMeta, resultsContainer, '')
      return
    }

    try {
      renderLoading(resultsMeta, resultsContainer)
      const data = await fetchMovies(query)

      if (data.Response === 'False') {
        renderEmpty(resultsMeta, resultsContainer, query)
        return
      }

      renderResults(resultsMeta, resultsContainer, data, query)
    } catch (err) {
      console.error(err)
      renderError(
        resultsMeta,
        resultsContainer,
        'Сталася помилка під час запиту до OMDb API. Спробуйте пізніше.'
      )
    }
  }, 450)

  input.addEventListener('input', (e) => {
    const value = e.target.value
    handleSearch(value)
  })
}

main()
