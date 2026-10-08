// Helper untuk memuat logo & foto team dari src/assets/
// tanpa bikin build error kalau file belum ada (fallback otomatis).
const logoModules = import.meta.glob('../assets/logo.*', { eager: true })
const teamModules = import.meta.glob('../assets/team/*', { eager: true })

export function getLogoSrc() {
  const first = Object.values(logoModules)[0]
  return first ? first.default : null
}

export function getTeamPhoto(filename) {
  if (!filename) return null
  const key = Object.keys(teamModules).find((k) => k.endsWith('/' + filename))
  return key ? teamModules[key].default : null
}
