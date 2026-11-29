import { inviteProvider } from "./join-link.js";
import { savedProvider } from "./storage-accounts.js";

// GitHub Pages hosts the main app and its PRs on the same origin.
export const storageKey = "nook.keyring.v1:" + new URL("./", document.baseURI).pathname;

export function emptyWorkspace() {
  return { vault: "", account: "", device: "", invite: "" };
}

export function readWorkspace() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (typeof saved?.vault !== "string" || !saved.vault.trim()) return emptyWorkspace();
    const account = typeof saved.account === "string" ? saved.account.trim() : "";
    const provider = savedProvider(account);
    return {
      vault: saved.vault.trim(),
      account: provider,
      invite: provider && inviteProvider(saved.invite) === provider ? saved.invite : "",
      device: account && typeof saved.device === "string" ? saved.device.trim() : "",
    };
  } catch {
    return emptyWorkspace();
  }
}

export function writeWorkspace(workspace) {
  try {
    if (workspace.vault) localStorage.setItem(storageKey, JSON.stringify(workspace));
    else localStorage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
}
