export function login(email) {
  if (email === 'owner@tokorukun.com') return { id: '1', name: 'Pemilik', role: 'owner' };
  if (email === 'kasir@tokorukun.com') return { id: '2', name: 'Kasir', role: 'cashier' };
  return null;
}
