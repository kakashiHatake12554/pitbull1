/** The admin area opens only when ADMIN_PATH, a long random word, is set. */
export function adminSlug() {
  const slug = process.env.ADMIN_PATH?.trim().replace(/^\/+|\/+$/g, '')
  return slug && /^[A-Za-z0-9_-]{16,}$/.test(slug) ? slug : null
}
