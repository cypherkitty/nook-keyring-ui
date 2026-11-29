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

export function shareableJoinUrl(previewUrl) {
  const url = new URL(previewUrl);
  // A phone opening a loopback address would connect to itself.
  if (url.hostname === "localhost" || url.hostname.endsWith(".localhost") ||
      /^127\./.test(url.hostname) || url.hostname === "[::1]" || url.hostname === "0.0.0.0") {
    return new URL(url.hash, "https://cypherkitty.github.io/nook-keyring-ui/").href;
  }
  return url.href;
}
