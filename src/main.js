import { createClient } from '@supabase/supabase-js';
import './style.css';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const configured = SUPABASE_URL && SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes('YOUR-PROJECT') &&
  !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE');

const supabase = configured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const WHATSAPP = 'https://chat.whatsapp.com/DKZn1FrVy1tJPzWtKVS8gc';
const INSTAGRAM = 'https://www.instagram.com/teamsrkmuzaffarpur/';
const EMAIL = 'teamsrkmfp@gmail.com';

const app = document.querySelector('#app');

let adminMode = false;
let currentSession = null;
let contentCache = [];

const fallbackItems = [
  {id:'f1',type:'event',title:'Team SRK Muzaffarpur',body:'One city. One family. One King.',created_at:new Date().toISOString()},
  {id:'f2',type:'announcement',title:'Welcome to our official website',body:'Follow our official social page for updates, celebrations and community news.',created_at:new Date().toISOString()}
];

function esc(s='') {
  return String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

function message(id, text, good=false) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = text;
    el.className = 'form-msg ' + (good ? 'good' : '');
  }
}

function header() {
  return `<header class="nav">
    <a class="brand" href="#home"><img src="/team-logo.jpg" alt="Team SRK logo"><span>TEAM SRK <b>MUZAFFARPUR</b></span></a>
    <button class="menu" id="menu">MENU</button>
    <nav id="navlinks">
      <a href="#about">About</a><a href="#updates">Updates</a>
      <a href="#gallery">Gallery</a><a href="#admins">Admins</a>
      <a href="#contact">Contact</a>
      <a class="nav-login" href="#admin">Admin Login</a>
    </nav>
  </header>`;
}

function publicShell(items) {
  const updates = items.length
    ? items.map(item => `<article class="tile">
        <small>${esc(item.type.toUpperCase())}</small>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.body || '')}</p>
        ${item.image_url ? `<img class="tile-img" src="${esc(item.image_url)}" alt="${esc(item.title)}">` : ''}
      </article>`).join('')
    : '<p class="muted">New updates coming soon.</p>';

  const photos = items.filter(x => x.image_url)
    .map(x => `<a class="photo" href="${esc(x.image_url)}" target="_blank" rel="noreferrer">
      <img src="${esc(x.image_url)}" alt="${esc(x.title)}">
    </a>`).join('');

  return `${header()}
  <main>
    <section class="hero" id="home">
      <div class="hero-copy">
        <div class="eyebrow">BIHAR · MUZAFFARPUR · OFFICIAL FAN COMMUNITY</div>
        <h1>ONE CITY.<span>ONE KING.</span></h1>
        <p>Welcome to Team SRK Muzaffarpur — celebrating Shah Rukh Khan, his cinema and his legacy. United by the King. Connected by Muzaffarpur.</p>
        <div class="actions">
          <a class="btn gold" href="${WHATSAPP}" target="_blank" rel="noreferrer">Join WhatsApp ↗️</a>
          <a class="btn ghost" href="${INSTAGRAM}" target="_blank" rel="noreferrer">Follow Instagram ↗️</a>
        </div>
      </div>
      <img class="hero-logo" src="/team-logo.jpg" alt="Team SRK Muzaffarpur emblem">
      <div class="scroll">SCROLL TO EXPLORE ↓</div>
    </section>

    <section class="about" id="about">
      <div>
        <small class="kicker">WHO WE ARE</small>
        <h2>MUZAFFARPUR'S <em>SRK</em> FAMILY.</h2>
        <p>We are a Bihar-based fan community celebrating the legacy of Shah Rukh Khan. From movie celebrations and fan projects to community moments, we bring SRK fans together with passion and pride.</p>
        <p>Our city is Muzaffarpur. Our fandom is worldwide. Our love for the King is timeless.</p>
        <a class="btn" href="#updates">Explore updates</a>
      </div>
      <div class="seal">
        <img src="/team-logo.jpg" alt="Team SRK logo">
        <span>TEAM SRK MUZAFFARPUR · BIHAR</span>
      </div>
    </section>

    <section id="updates">
      <div class="section-head">
        <div><small class="kicker">FROM THE TEAM</small><h2>LATEST <em>UPDATES.</em></h2></div>
        <p class="muted">Official announcements, celebrations and community news.</p>
      </div>
      <div class="tiles">${updates}</div>
    </section>

    <section id="gallery" class="gallery-section">
      <div class="section-head">
        <div><small class="kicker">OUR MOMENTS</small><h2>FAN <em>GALLERY.</em></h2></div>
        <p class="muted">Photos and posters published by the admin team.</p>
      </div>
      <div class="gallery">${photos || '<p class="muted">Gallery photos will appear here when admins publish them.</p>'}</div>
    </section>

    <section id="admins">
      <small class="kicker">THE PEOPLE BEHIND THE COMMUNITY</small>
      <h2>MEET THE <em>ADMINS.</em></h2>
      <div class="admin-cards">
        <article><small>ADMIN 01</small><h3>ASAD</h3><p>Team SRK Muzaffarpur Admin</p></article>
        <article><small>ADMIN 02</small><h3>SHAHNAWAZ SALIM</h3><p>Team SRK Muzaffarpur Admin</p></article>
      </div>
    </section>

    <section class="join" id="contact">
      <small class="kicker">YOUR CITY · YOUR PEOPLE · YOUR KING</small>
      <h2>BE PART OF THE <em>FAN FAMILY.</em></h2>
      <p>Connect with Team SRK Muzaffarpur through our official community channels.</p>
      <div class="actions center">
        <a class="btn gold" href="${WHATSAPP}" target="_blank" rel="noreferrer">Join WhatsApp group ↗️</a>
        <a class="btn ghost" href="${INSTAGRAM}" target="_blank" rel="noreferrer">Instagram ↗️</a>
        <a class="btn ghost" href="mailto:${EMAIL}">Email us ↗️</a>
      </div>
    </section>
  </main>
  <footer>
    <span>©️ ${new Date().getFullYear()} TEAM SRK MUZAFFARPUR</span>
    <a href="#admin">ADMIN ACCESS</a>
    <span>MADE WITH ❤️ FOR THE KING</span>
  </footer>`;
}

function adminView() {
  return `${header()}
  <main class="admin-page">
    <div class="admin-wrap">
      <small class="kicker">PRIVATE CONTROL ROOM</small>
      <h1>ADMIN <em>DASHBOARD.</em></h1>
      <p class="muted">Sign in with an account created and authorised by the site owner.</p>

      <div id="auth-panel" class="panel">
        <h2>Admin login</h2>
        <form id="login-form">
          <label>Email<input type="email" id="email" autocomplete="username" required></label>
          <label>Password<input type="password" id="password" autocomplete="current-password" required></label>
          <button class="btn" type="submit">Secure login</button>
          <p id="login-msg" class="form-msg"></p>
        </form>

        <hr>
        <h3>Forgot password?</h3>
        <form id="reset-request-form">
          <label>Your email<input type="email" id="reset-email" required></label>
          <button class="btn ghost" type="submit">Send password reset link</button>
          <p id="reset-msg" class="form-msg"></p>
        </form>
      </div>

      <div id="dashboard" class="hidden">
        <div class="dash-top">
          <h2>Manage website</h2>
          <button class="btn ghost" id="logout">Log out</button>
        </div>
        <div class="panel">
          <h3>Publish an update / event / gallery photo</h3>
          <form id="post-form">
            <label>Post type
              <select id="post-type">
                <option value="announcement">Announcement</option>
                <option value="event">Event</option>
                <option value="gallery">Gallery</option>
              </select>
            </label>
            <label>Title<input id="post-title" maxlength="120" required></label>
            <label>Description<textarea id="post-body" rows="4" maxlength="2000"></textarea></label>
            <label>Photo or poster (optional)<input id="post-image" type="file" accept="image/*"></label>
            <button class="btn" type="submit">Publish update</button>
            <p id="post-msg" class="form-msg"></p>
          </form>
        </div>
        <div class="panel">
          <h3>Published content</h3>
          <div id="manage-list"></div>
        </div>
      </div>
    </div>
  </main>
  <footer><span>TEAM SRK MUZAFFARPUR</span><a href="/">VIEW PUBLIC WEBSITE</a></footer>`;
}

function recoveryView() {
  app.innerHTML = `${header()}
  <main class="admin-page">
    <div class="admin-wrap">
      <small class="kicker">ACCOUNT SECURITY</small>
      <h1>SET NEW <em>PASSWORD.</em></h1>
      <div class="panel">
        <form id="new-password-form">
          <label>New password<input type="password" id="new-password" minlength="8" required autocomplete="new-password"></label>
          <label>Confirm new password<input type="password" id="confirm-password" minlength="8" required autocomplete="new-password"></label>
          <button class="btn" type="submit">Save new password</button>
          <p id="new-password-msg" class="form-msg"></p>
        </form>
      </div>
    </div>
  </main>`;

  document.querySelector('#new-password-form')?.addEventListener('submit', async e => {
    e.preventDefault();

    const password = document.querySelector('#new-password').value;
    const confirm = document.querySelector('#confirm-password').value;

    if (password.length < 8) {
      message('new-password-msg', 'Password must be at least 8 characters.');
      return;
    }

    if (password !== confirm) {
      message('new-password-msg', 'The passwords do not match.');
      return;
    }

    const button = e.currentTarget.querySelector('button');
    button.disabled = true;

    const {error} = await supabase.auth.updateUser({password});

    button.disabled = false;

    if (error) {
      message('new-password-msg', error.message);
      return;
    }

    history.replaceState(null, '', window.location.pathname);
    message('new-password-msg', 'Password updated. You can now log in.');

    setTimeout(() => {
      location.hash = '#admin';
      render();
    }, 1500);
  });
}

async function loadContent() {
  if (!supabase) {
    contentCache = fallbackItems;
    return;
  }

  const {data,error} = await supabase.from('site_posts')
    .select('*').eq('published',true).order('created_at',{ascending:false});

  contentCache = error ? fallbackItems : (data || []);
}

function wireMenu() {
  const b = document.querySelector('#menu');
  const n = document.querySelector('#navlinks');

  b?.addEventListener('click', () => n.classList.toggle('open'));
  n?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => n.classList.remove('open'))
  );
}

async function render() {
  if (new URLSearchParams(location.search).get('reset') === '1') {
    return;
  }

  adminMode = location.hash === '#admin' || location.pathname.startsWith('/admin');

  if (adminMode) {
    app.innerHTML = adminView();
    wireMenu();
    wireAdmin();
  } else {
    await loadContent();
    app.innerHTML = publicShell(contentCache);
    wireMenu();
  }
}

async function wireAdmin() {
  const login = document.querySelector('#login-form');

  login?.addEventListener('submit', async e => {
    e.preventDefault();

    if (!supabase) {
      message('login-msg', 'Backend is not configured yet.');
      return;
    }

    const {data,error} = await supabase.auth.signInWithPassword({
      email: document.querySelector('#email').value,
      password: document.querySelector('#password').value
    });

    if (error) {
      message('login-msg', error.message);
      return;
    }

    currentSession = data.session;
    await showDashboard();
  });

  document.querySelector('#reset-request-form')?.addEventListener('submit', async e => {
    e.preventDefault();

    if (!supabase) {
      message('reset-msg', 'Backend is not configured.');
      return;
    }

    const email = document.querySelector('#reset-email').value.trim();
    const button = e.currentTarget.querySelector('button');
    button.disabled = true;

    const {error} = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/?reset=1`
    });

    button.disabled = false;

    if (error) {
      message('reset-msg', error.message);
    } else {
      message('reset-msg', 'If the account exists, a password reset email has been sent.', true);
    }
  });

  if (supabase) {
    const {data} = await supabase.auth.getSession();

    if (data.session) {
      currentSession = data.session;
      await showDashboard();
    }
  }

  document.querySelector('#logout')?.addEventListener('click', async () => {
    await supabase.auth.signOut();
    currentSession = null;
    location.hash = '#admin';
    render();
  });
}

async function showDashboard() {
  const {data:profile,error} = await supabase.from('admin_users')
    .select('user_id,display_name')
    .eq('user_id',currentSession.user.id)
    .maybeSingle();

  if (error || !profile) {
    await supabase.auth.signOut();
    currentSession = null;
    message('login-msg','This account is not authorised as a site admin.');
    return;
  }

  document.querySelector('#auth-panel')?.classList.add('hidden');
  document.querySelector('#dashboard')?.classList.remove('hidden');

  const form = document.querySelector('#post-form');

  form?.addEventListener('submit', async e => {
    e.preventDefault();

    const btn = form.querySelector('button');
    btn.disabled = true;

    try {
      let image_url = null;
      const file = document.querySelector('#post-image').files[0];

      if (file) {
        if (file.size > 8 * 1024 * 1024) {
          throw new Error('Please choose an image under 8 MB.');
        }

        const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,'-');
        const filePath = `${currentSession.user.id}/${Date.now()}-${safe}`;

        const {error:upErr} = await supabase.storage
          .from('site-media').upload(filePath,file,{upsert:false});

        if (upErr) throw upErr;

        image_url = supabase.storage.from('site-media')
          .getPublicUrl(filePath).data.publicUrl;
      }

      const {error} = await supabase.from('site_posts').insert({
        type:document.querySelector('#post-type').value,
        title:document.querySelector('#post-title').value.trim(),
        body:document.querySelector('#post-body').value.trim(),
        image_url,
        published:true,
        created_by:currentSession.user.id
      });

      if (error) throw error;

      form.reset();
      message('post-msg','Published successfully.',true);
      await refreshManage();

    } catch(err) {
      message('post-msg',err.message || 'Could not publish.');
    } finally {
      btn.disabled = false;
    }
  });

  await refreshManage();
}

async function refreshManage() {
  const box = document.querySelector('#manage-list');
  if (!box) return;

  const {data,error} = await supabase.from('site_posts')
    .select('*').order('created_at',{ascending:false});

  if (error) {
    box.textContent = error.message;
    return;
  }

  box.innerHTML = (data || []).map(p => `
    <div class="manage-row">
      <div><b>${esc(p.title)}</b><small>${esc(p.type)} · ${p.published?'Published':'Hidden'}</small></div>
      <button class="mini" data-delete="${esc(p.id)}">Delete</button>
    </div>
  `).join('') || '<p class="muted">No posts yet.</p>';

  box.querySelectorAll('[data-delete]').forEach(btn =>
    btn.addEventListener('click',async () => {
      if (!confirm('Delete this post?')) return;

      const {error} = await supabase.from('site_posts')
        .delete().eq('id',btn.dataset.delete);

      if (error) alert(error.message);
      else refreshManage();
    })
  );
}

// Handle Supabase password recovery links.
if (supabase) {
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      currentSession = session;
      recoveryView();
    }
  });
}

window.addEventListener('hashchange',render);
render();
