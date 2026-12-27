(() => {
  const API = 'https://hrl-team-api.eduardoeddyyrich.workers.dev';
  const slot = document.getElementById('auth-nav');
  if (!slot) return;
  const token = sessionStorage.getItem('hrl_session');
  const showLogin = () => {
    slot.innerHTML = '<a class="login-link" href="login.html">LOGIN</a>';
  };
  if (!token) { showLogin(); return; }

  fetch(`${API}/auth/me`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(async response => {
    const data = await response.json();
    if (!response.ok || !data.success || !data.user) throw new Error('Sesión no válida');
    return data.user;
  })
  .then(user => {
    const name = user.driver_name || user.username || 'PILOTO HRL';
    const link = document.createElement('a');
    link.className = 'account-link';
    link.href = 'dashboard.html';
    link.setAttribute('aria-label', `Abrir Dashboard de ${name}`);
    link.title = 'Ir a mi Dashboard';
    if (user.avatar_url) {
      const avatar = document.createElement('img');
      avatar.className = 'account-avatar';
      avatar.src = user.avatar_url;
      avatar.alt = '';
      link.appendChild(avatar);
    } else {
      const fallback = document.createElement('span');
      fallback.className = 'account-avatar';
      fallback.style.display = 'grid';
      fallback.style.placeItems = 'center';
      fallback.textContent = name.slice(0,1).toUpperCase();
      link.appendChild(fallback);
    }
    const label = document.createElement('span');
    label.className = 'account-name';
    label.textContent = user.username || name;
    link.appendChild(label);
    slot.replaceChildren(link);
  })
  .catch(() => {
    sessionStorage.removeItem('hrl_session');
    showLogin();
  });
})();
