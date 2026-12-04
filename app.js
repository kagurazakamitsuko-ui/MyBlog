import { profile, posts, projects } from './site-data.js?v=20261203-games';

const page = document.querySelector('#page');
const main = document.querySelector('#main');
const sidebar = document.querySelector('#sidebar');
const menuToggle = document.querySelector('.menu-toggle');
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const dateLabel = date => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
const icon = (name, size = 20) => `<img src="./${escape(name)}.svg" alt="" width="${size}" height="${size}" class="icon">`;
const safeUrl = value => { try { const url = new URL(value, location.href); return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? escape(url.href) : '#'; } catch { return '#'; } };

function hero(title, subtitle, type = 'about') {
  return `<header class="hero hero-${type}">
    <img class="hero-image" src="./woodland.webp" width="1536" height="512" alt="Pixel-art woodland pond at twilight, with ducks and a small wooden bridge" fetchpriority="high">
    <div class="hero-shade"></div>
    <div class="hero-copy"><h1>${escape(title)}</h1><p>${escape(subtitle)}</p></div>
    <span class="hero-border" aria-hidden="true"></span>
  </header>`;
}

function postPreview(post, compact = false) {
  return `<article class="post-preview${compact ? ' compact' : ''}">
    <div class="post-meta"><time datetime="${post.date}">${dateLabel(post.date)}</time></div>
    <h${compact ? 3 : 2}><a href="#/posts/${encodeURIComponent(post.slug)}">${escape(post.title)}</a></h${compact ? 3 : 2}>
    <p>${escape(post.description)}</p>
  </article>`;
}

function aboutPage() {
  const contact = profile.email || profile.socialLinks.length ? `<section class="contact-section"><h2>Find me elsewhere</h2><div class="contact-links">${profile.email ? `<a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a>` : ''}${profile.socialLinks.map(link => `<a href="${safeUrl(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)}</a>`).join('')}</div></section>` : '';
  return `${hero('Who’s behind this site?', 'They usually call this an “About” page.')}
    <div class="page-body about-body">
      <section class="introduction">
        <div class="intro-copy"><p class="greeting">Oh, hey there!</p><h2>I’m ${escape(profile.name)}.</h2><p class="welcome">${escape(profile.introduction)}</p>${profile.paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}</div>
        <figure class="mascot"><img src="./pond-friend.webp" alt="A little pixel-art frog reading a notebook on a lily pad" width="216" height="216"><figcaption>A fellow notebook enjoyer.</figcaption></figure>
      </section>
      <section class="around-section"><h2>What’s around here?</h2><div class="around-links">
        <a class="around-link" href="#/posts"><span class="around-icon">${icon('notebook', 28)}</span><span><strong>Notes &amp; ramblings</strong><span>Thoughts, discoveries, and the occasional rabbit hole.</span></span></a>
        <a class="around-link" href="#/projects"><span class="around-icon">${icon('device-gamepad-2', 28)}</span><span><strong>Things I make</strong><span>Moonlight Castle, Token Miner, and whatever comes next.</span></span></a>
      </div></section>
      ${contact}
      <aside class="small-note">${icon('coffee', 21)}<p>This little site is just getting started. More soon.</p></aside>
      ${posts.length ? `<section class="latest-section"><div class="section-heading"><h2>From the notebook</h2><a href="#/posts">All posts</a></div><div class="latest-posts">${posts.slice(0, 2).map(post => postPreview(post, true)).join('')}</div></section>` : ''}
    </div>`;
}

function postsPage() {
  return `${hero('Notes & ramblings', 'A notebook with the door left open.', 'posts')}
    <div class="page-body posts-body">
      ${posts.length ? `<div class="posts-toolbar"><p>${posts.length} ${posts.length === 1 ? 'entry' : 'entries'} in the notebook</p><div class="search-control">${icon('search', 18)}<input type="search" id="post-search" aria-label="Search posts" placeholder="Find a thought…" autocomplete="off"></div></div>` : ''}
      <div id="post-list" aria-live="polite">${posts.map(post => postPreview(post)).join('') || '<div class="empty-state"><h2>No posts yet.</h2><p>I haven’t published anything here yet. In the meantime, take a look at my games.</p><a href="#/projects">Things I make</a></div>'}</div>
    </div>`;
}

function articlePage(slug) {
  const post = posts.find(item => item.slug === slug);
  if (!post) return notFound();
  const index = posts.indexOf(post);
  const next = posts[index + 1];
  return `${hero(post.title, post.description, 'article')}<article class="page-body article-body">
    <a class="back-link" href="#/posts">Back to the notebook</a>
    <div class="article-meta"><time datetime="${post.date}">${dateLabel(post.date)}</time><span>${Math.max(1, Math.ceil(post.content.map(block => block.text).join(' ').split(/\s+/).length / 200))} min read</span></div>
    <div class="prose">${post.content.map(block => block.type === 'h2' ? `<h2>${escape(block.text)}</h2>` : block.type === 'quote' ? `<blockquote>${escape(block.text)}</blockquote>` : `<p>${escape(block.text)}</p>`).join('')}</div>
    ${next ? `<div class="next-post"><span>Another page in the notebook</span><a href="#/posts/${encodeURIComponent(next.slug)}">${escape(next.title)}</a></div>` : '<div class="next-post"><a href="#/posts">Back to all posts</a></div>'}
  </article>`;
}

function projectsPage() {
  return `${hero('Things I make', 'My games, made with a little curiosity.', 'projects')}
    <div class="page-body projects-body">${projects.length ? `<div class="project-list">${projects.map(project => `<article class="project-item">${project.image ? `<a class="project-cover" href="${safeUrl(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(project.title)} on Steam"><img src="${safeUrl(project.image)}" alt="${escape(project.title)} cover art" width="460" height="215" loading="lazy"></a>` : ''}<div class="project-copy"><h2><a href="${safeUrl(project.url)}" target="_blank" rel="noopener noreferrer">${escape(project.title)}</a></h2>${project.subtitle ? `<p class="project-subtitle">${escape(project.subtitle)}</p>` : ''}<p>${escape(project.description)}</p><a class="steam-link" href="${safeUrl(project.url)}" target="_blank" rel="noopener noreferrer">View on Steam</a></div></article>`).join('')}</div>` : '<div class="empty-state"><h2>More things to come.</h2><p>This is where my games and projects will live.</p></div>'}</div>`;
}

function notFound() {
  return `${hero('A little off the path', 'This page seems to have wandered away.')}<div class="page-body empty-state"><h2>Nothing here, just pond noises.</h2><p>The page you’re looking for doesn’t exist.</p><a href="#/about">Head back home</a></div>`;
}

function closeMenu() {
  sidebar.classList.remove('is-open');
  main.inert = false;
  document.body.style.overflow = '';
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

function render({ focus = false } = {}) {
  let segments;
  try { segments = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent); } catch { segments = ['404']; }
  const [route = 'about', detail] = segments;
  const current = route || 'about';
  if (current === 'about') page.innerHTML = aboutPage();
  else if (current === 'posts') page.innerHTML = detail ? articlePage(detail) : postsPage();
  else if (current === 'projects') page.innerHTML = projectsPage();
  else page.innerHTML = notFound();
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${detail && current === 'posts' ? posts.find(post => post.slug === detail)?.title || 'Page not found' : { about: 'About me', posts: 'Posts', projects: 'Things I make' }[current] || 'Page not found'} | ${profile.name}`;
  closeMenu();
  if (focus) { document.querySelector('#main').focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); }
  const search = document.querySelector('#post-search');
  if (search) search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = posts.filter(post => [post.title, post.description].join(' ').toLocaleLowerCase().includes(query));
    document.querySelector('#post-list').innerHTML = matches.length ? matches.map(post => postPreview(post)).join('') : '<div class="empty-state search-empty"><h2>No thoughts found.</h2><p>Try another word, or clear the search to see every entry.</p><button class="clear-search" type="button">Clear search</button></div>';
    document.querySelector('.clear-search')?.addEventListener('click', () => { search.value = ''; search.dispatchEvent(new Event('input')); search.focus(); });
  });
}

menuToggle.addEventListener('click', () => {
  const open = !sidebar.classList.contains('is-open');
  sidebar.classList.toggle('is-open', open);
  main.inert = open;
  document.body.style.overflow = open ? 'hidden' : '';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && sidebar.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); } });
document.querySelector('.skip-link').addEventListener('click', event => { event.preventDefault(); closeMenu(); main.focus(); main.scrollIntoView({ block: 'start' }); });
window.matchMedia('(max-width: 820px)').addEventListener('change', closeMenu);
window.addEventListener('hashchange', () => render({ focus: true }));
document.querySelector('[data-year]').textContent = new Date().getFullYear();
render();
