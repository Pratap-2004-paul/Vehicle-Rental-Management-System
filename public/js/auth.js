// ===== VRMS Auth Helper =====

function isLoggedIn() {
  return !!getToken();
}

// Call this at the top of pages that REQUIRE login (dashboard, booking, my-bookings, etc.)
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

// Call this at the top of admin-only pages
async function requireAdmin() {
  requireAuth();
  try {
    const user = await api.get('/me');
    setCurrentUser(user);
    if (user.role !== 'admin') {
      alert('Admins only.');
      window.location.href = 'dashboard.html';
    }
  } catch (e) {
    clearToken();
    window.location.href = 'login.html';
  }
}

async function logout() {
  try {
    await api.post('/logout');
  } catch (e) {
    // ignore errors, clear locally anyway
  }
  clearToken();
  window.location.href = 'index.html';
}

// Updates the navbar login/register buttons vs. user menu, on every page
function renderNavbarAuthState() {
  const guestActions = document.getElementById('navGuestActions');
  const userActions = document.getElementById('navUserActions');
  const userNameEl = document.getElementById('navUserName');

  if (!guestActions || !userActions) return;

  if (isLoggedIn()) {
    guestActions.classList.add('hidden');
    userActions.classList.remove('hidden');
    const user = getCurrentUser();
    if (userNameEl && user) {
      const isAdmin = user.role === 'admin';
      userNameEl.textContent = isAdmin ? 'Admin' : user.name;
      userNameEl.href = isAdmin ? 'admin-dashboard.html' : 'dashboard.html';
    }
  } else {
    guestActions.classList.remove('hidden');
    userActions.classList.add('hidden');
  }
  
}

document.addEventListener('DOMContentLoaded', renderNavbarAuthState);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.navbar').forEach((navbar, index) => {
    if (!navbar.querySelector('.nav-links') && !navbar.querySelector('.nav-actions')) return;

    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'menu-toggle';
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.innerHTML = '<span aria-hidden="true">&#9776;</span>';
    navbar.insertBefore(menuButton, navbar.querySelector('.nav-links') || navbar.querySelector('.nav-actions'));

    menuButton.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      menuButton.innerHTML = `<span aria-hidden="true">${isOpen ? '&times;' : '&#9776;'}</span>`;
    });

    navbar.querySelectorAll('.nav-links a, .nav-actions a').forEach((link) => {
      link.addEventListener('click', () => {
        navbar.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        menuButton.innerHTML = '<span aria-hidden="true">&#9776;</span>';
      });
    });

    const layout = document.querySelector('.admin-layout, .dash-layout');
    const sidebar = layout && layout.querySelector('.sidebar');

    if (sidebar && !layout.querySelector('.sidebar-toggle')) {
      if (!sidebar.id) {
        sidebar.id = `dashboard-sidebar-${index + 1}`;
      }

      const sidebarButton = document.createElement('button');
      sidebarButton.type = 'button';
      sidebarButton.className = 'sidebar-toggle';
      sidebarButton.textContent = 'Open dashboard menu';
      sidebarButton.setAttribute('aria-controls', sidebar.id);
      sidebarButton.setAttribute('aria-expanded', 'false');
      layout.insertBefore(sidebarButton, sidebar);

      sidebarButton.addEventListener('click', () => {
        const isOpen = layout.classList.toggle('sidebar-open');
        sidebarButton.setAttribute('aria-expanded', String(isOpen));
        sidebarButton.textContent = isOpen ? 'Close dashboard menu' : 'Open dashboard menu';
      });
    }
  });
});
