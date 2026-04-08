export function getHashRoute() {
  return window.location.hash.replace(/^#/, '') || '/'
}

export function navigateTo(path) {
  window.location.hash = path
}
