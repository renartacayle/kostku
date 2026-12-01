/**
 * Role and staff-scope helpers separating Kost employees from Mitra/POS employees.
 */

const MITRA_ROLE_REGEX = /\b(kasir|toko|warung|mitra|dapur|kitchen|kds|barista|waiter|pelayan|pos|kantin|cafe|kedai|chef|koki|laundry)\b/i;
const KOST_ROLE_REGEX = /\b(penjaga\s*kost|kebersihan|housekeeping|teknisi|satpam|keamanan|resepsionis|kamar|kost)\b/i;

export function normalizeRole(role) {
  return String(role || '').trim().toLowerCase();
}

export function isOwnerRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'owner' || normalized === 'master' || normalized === 'admin';
}

export function isAdminRole(role) {
  return normalizeRole(role) === 'admin';
}

export function isPrimaryOwnerRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'owner' || normalized === 'mitra' || normalized === 'master' || normalized === 'merchant' || normalized === 'bisnis';
}

export function canDisburseMoney(userOrRole) {
  if (typeof userOrRole === 'object' && userOrRole && userOrRole.canDisburse === false) {
    const objRole = normalizeRole(userOrRole?.role);
    if (objRole === 'admin' || objRole === 'staff' || objRole === 'karyawan' || objRole === 'pegawai') {
      return false;
    }
  }
  const role = typeof userOrRole === 'string'
    ? normalizeRole(userOrRole)
    : normalizeRole(userOrRole?.role);
  if (role === 'admin') return false;
  return role === 'owner' || role === 'mitra' || role === 'master' || role === 'merchant' || role === 'bisnis';
}

export function resolveEffectiveOwnerId(user) {
  if (!user) return '';
  const role = normalizeRole(user.role);
  if (['admin', 'staff', 'karyawan', 'pegawai', 'owner', 'mitra', 'master'].includes(role) && user.ownerId) {
    return String(user.ownerId);
  }
  return String(user.id || user.uid || '');
}

export function isMitraRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'mitra' || normalized === 'bisnis' || normalized === 'merchant';
}

export function isEmployeeRole(role) {
  const normalized = normalizeRole(role);
  return normalized === 'staff' || normalized === 'karyawan' || normalized === 'pegawai';
}

export function isMitraStaff(user) {
  if (!user || !isEmployeeRole(user.role)) return false;
  if (user.staffType === 'mitra') return true;
  if (user.staffType === 'kost') return false;

  const kostUid = String(user.kostUid || '').trim();
  if (kostUid.startsWith('MITRA-')) return true;

  const rolesList = Array.isArray(user.roles) ? user.roles.join(', ') : '';
  const roleText = `${user.jobTitle || ''} ${rolesList}`.trim();

  if (MITRA_ROLE_REGEX.test(roleText) && !KOST_ROLE_REGEX.test(roleText)) {
    return true;
  }

  const hasPosBinding = Boolean(user.merchantId || user.storeId);
  if (hasPosBinding && (!kostUid || !KOST_ROLE_REGEX.test(roleText))) {
    return true;
  }

  return false;
}

export function getStaffDefaultPath(user) {
  if (!user) return '/';
  if (isMitraRole(user.role) || isMitraStaff(user)) {
    return '/kasir';
  }
  const kostUid = String(user.kostUid || '').trim();
  if (isOwnerRole(user.role) && (user.staffType === 'mitra' || kostUid.startsWith('MITRA-') || (!kostUid && user.merchantId))) {
    return '/kasir';
  }
  return '/dashboard';
}
