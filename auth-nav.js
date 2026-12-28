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
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${token}`,
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    }
  })
  .then(async response => {
    const data = await response.json();
    if (response.status === 401 || response.status === 403) {
      sessionStorage.removeItem('hrl_session');
      showLogin();
      return null;
    }
    if (!response.ok || !data.success || !data.user) throw new Error('No se pudo verificar la sesión');
    return data.user;
  })
  .then(user => {
    if (!user) return;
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
    // Un error temporal de red no debe cerrar la sesión del usuario.
    slot.innerHTML = '<a class="login-link" href="dashboard.html">MI CUENTA</a>';
  });
})();
