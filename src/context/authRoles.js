function normaliseRole(user) {
  return user?.role?.trim?.().toLowerCase?.().replace(/[_-]+/g, ' ') || ''
}

export function isProtocolOfficer(user) {
  return ['protocol officer', 'protocol'].includes(normaliseRole(user))
}

export function isAdministrator(user) {
  return ['administrator', 'admin', 'system admin'].includes(normaliseRole(user))
}
