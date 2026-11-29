// The fragment carries only the demo provider and a random invitation ID.
export function createInvite(provider) {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const id = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  return (provider === "Dropbox" ? "dropbox-" : "drive-") + id;
}

export function inviteProvider(invite) {
  const match = /^(drive|dropbox)-[a-f0-9]{24}$/.exec(invite);
  if (!match) return "";
  return match[1] === "drive" ? "Google Drive" : "Dropbox";
}
