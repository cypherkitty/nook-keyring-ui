export const storageProviders = ["Google Drive", "Dropbox"];

export function savedProvider(account) {
  if (storageProviders.includes(account)) return account;
  if (!account) return "";
  // Earlier prototypes stored arbitrary account labels for the first demo slot.
  return account === "Secondary storage" ? "Dropbox" : "Google Drive";
}
