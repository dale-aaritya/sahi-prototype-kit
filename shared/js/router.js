/**
 * Sahi Prototype Kit — Hash-based Router
 *
 * Usage:
 *   Add data-navigate="screen-id" to any clickable element.
 *   Add onclick="router.back()" to back buttons.
 *   Screens must have id="screen-{name}" and class="screen".
 *   The first screen (or hash target) gets class="active" on init.
 */
const router = {
  history: [],
  current: null,

  navigate(screenId, direction) {
    if (direction === undefined) direction = 'forward';
    const currentScreen = document.querySelector('.screen.active');
    const nextScreen = document.getElementById('screen-' + screenId);
    if (!nextScreen || nextScreen === currentScreen) return;

    if (currentScreen) {
      currentScreen.classList.remove('active');
      currentScreen.classList.add(direction === 'forward' ? 'slide-out-left' : 'slide-out-right');
      currentScreen.addEventListener('animationend', function handler() {
        currentScreen.classList.remove('slide-out-left', 'slide-out-right');
        currentScreen.removeEventListener('animationend', handler);
      });
    }

    nextScreen.classList.add(direction === 'forward' ? 'slide-in-right' : 'slide-in-left');
    nextScreen.addEventListener('animationend', function handler() {
      nextScreen.classList.remove('slide-in-right', 'slide-in-left');
      nextScreen.classList.add('active');
      nextScreen.removeEventListener('animationend', handler);
    });

    if (direction === 'forward') {
      this.history.push(this.current);
    }
    this.current = screenId;
    window.location.hash = screenId;
  },

  back() {
    var prev = this.history.pop();
    if (prev) {
      this.navigate(prev, 'back');
    }
  },

  init() {
    var hash = window.location.hash.slice(1) || 'home';
    var screen = document.getElementById('screen-' + hash);
    if (screen) {
      screen.classList.add('active');
      this.current = hash;
    } else {
      var homeScreen = document.getElementById('screen-home');
      if (homeScreen) {
        homeScreen.classList.add('active');
        this.current = 'home';
      }
    }
  }
};

// ── Init ──
document.addEventListener('DOMContentLoaded', function() {
  router.init();

  // Event delegation for [data-navigate]
  document.addEventListener('click', function(e) {
    var target = e.target.closest('[data-navigate]');
    if (target) {
      // Don't navigate if a [data-dismiss] button was clicked inside
      if (e.target.closest('[data-dismiss]')) return;
      e.preventDefault();
      router.navigate(target.dataset.navigate);
    }
  });

  // Dismiss handler for [data-dismiss] elements
  document.querySelectorAll('[data-dismiss]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var targetId = btn.getAttribute('data-dismiss');
      var el = document.getElementById(targetId);
      if (el) {
        el.style.display = 'none';
      }
    });
  });
});
