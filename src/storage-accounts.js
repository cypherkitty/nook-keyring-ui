export function storageAccounts(current) {
  const accounts = ["Personal storage", "Secondary storage"];
  return current && !accounts.includes(current) ? [current, ...accounts] : accounts;
}
