export const AUTH_COOKIE = 'tech_product_hub_user'
export const VISIT_COOKIE = 'tech_product_hub_visits'
export const FEEDBACK_STORAGE_KEY = 'tech_product_hub_feedback'

export function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split('; ') : []
  for (const pair of cookies) {
    const [key, ...rest] = pair.split('=')
    if (decodeURIComponent(key) === name) {
      return decodeURIComponent(rest.join('='))
    }
  }
  return ''
}

export function setCookie(name, value, days) {
  let expires = ''
  if (typeof days === 'number') {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    expires = `; expires=${date.toUTCString()}`
  }
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}${expires}; path=/`
}

export function removeCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}
