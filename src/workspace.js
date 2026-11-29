import { inviteProvider } from "./join-link.js";
import { savedProvider } from "./storage-accounts.js";

// GitHub Pages hosts the main app and its PRs on the same origin.
export const storageKey = "nook.keyring.v1:" + new URL("./", document.baseURI).pathname;

export function emptyWorkspace() {
  return { vault: "", account: "", members: [], invite: "" };
}

export function readWorkspace() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (typeof saved?.vault !== "string" || !saved.vault.trim()) return emptyWorkspace();
    const account = typeof saved.account === "string" ? saved.account.trim() : "";
    const provider = savedProvider(account);
    const invite = provider && inviteProvider(saved.invite) === provider ? saved.invite : "";
    let members = [];
    if (provider && Array.isArray(saved.members)) {
      members = saved.members.filter(member => typeof member?.id === "string" && typeof member.name === "string" && member.name.trim());
    } else if (provider && typeof saved.device === "string" && saved.device.trim()) {
      // Older workspaces stored one joined device alongside its used invitation.
      members = [{ id: invite || "legacy", name: saved.device.trim() }];
    }
    return {
      vault: saved.vault.trim(),
      account: provider,
      members,
      invite: members.some(member => member.id === invite) ? "" : invite,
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
