<script>
  import { onMount, tick } from "svelte";
  import { storageKey } from "./workspace.js";
  import { Input } from "$lib/components/ui/input";
  import SetupWorkspace from "./SetupWorkspace.svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, count, invitation, available, showBack, onJoin } = $props();
  let connected = $state("");
  const draftKey = storageKey + ":receiver";
  function readPreparedName(invite) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey));
      return saved?.invite === invite && typeof saved.name === "string" ? saved.name.trim() : "";
    } catch {
      return "";
    }
  }

  // The parent remounts this screen when the invitation changes.
  let preparedName = $state("");
  let deviceName = $state("");
  let picker = $state(null);
  let saveButton = $state(null);
  const found = $derived(!!account && connected === account);
  const current = $derived(!available || device ? null : preparedName ? 5 : 4);
  onMount(() => {
    deviceName = count > 1 ? "Device " + (count + 1) : "My phone";
    preparedName = readPreparedName(invitation);
  });

  async function prepare(event) {
    event.preventDefault();
    if (!available || !deviceName.trim()) return;
    preparedName = deviceName.trim();
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ invite: invitation, name: preparedName }));
    } catch {
      // Keep the local setup in memory when browser storage is unavailable.
    }
    await tick();
    picker?.querySelector("button")?.focus();
  }

  async function connect(provider) {
    connected = provider;
    await tick();
    if (found) saveButton?.focus();
  }

  function join() {
    if (available && found && preparedName && !device) onJoin(preparedName, connected);
  }
</script>

{#snippet action()}
  {#if !available}
    <div class="unavailable">
      <h2 id="second-device-title" tabindex="-1">Join link unavailable</h2>
      <p>Scan the current QR code from step 03, or open its link here.</p>
    </div>
  {:else if device}
    <div id="join-result" tabindex="-1">
      <VaultCopy {vault} caption="Available offline on my device" />
    </div>
    <p class="source">{device} · {account}</p>
  {:else if !preparedName}
    <VaultCopy {vault} caption="Create a key for my device" />
    <form onsubmit={prepare}>
      <label for="device-name">Device name</label>
      <Input id="device-name" bind:value={deviceName} class="setup-input"
        pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off"/>
      <button class="primary" type="submit">Set up my device</button>
    </form>
  {:else if found}
    <VaultCopy {vault} caption={"Found in " + account} />
    <button class="primary" bind:this={saveButton} onclick={join}>Join and save offline copy</button>
  {:else}
    <VaultCopy {vault} caption={"Use the same " + account + " account."} />
    <div bind:this={picker}>
      <StoragePicker compact onChoose={connect} />
      {#if connected}<p class="error" role="status">No vault in {connected}. Choose {account}.</p>{/if}
    </div>
  {/if}
{/snippet}

{#snippet footer()}
  {#if available && device}<p role="status">{count} devices linked</p>{/if}
  {#if showBack || !available}<a class="demo-link" href="#vault">{device ? "View linked devices" : "Back to vault"}</a>{/if}
{/snippet}

<SetupWorkspace receiving {current} completed={!available ? 0 : device ? 5 : current - 1} heading={available && device ? "Setup complete" : ""}
  {action} footer={showBack || device || !available ? footer : undefined} />

<style>
  .unavailable { grid-column:1 / -1; }
  .unavailable h2 { font-size:1.06rem; font-weight:560; }
  .unavailable p, .source, .error { color:var(--quiet); font-size:.85rem; overflow-wrap:anywhere; }
  .source { text-align:end; }
  .error { margin-top:8px; }
  form { display:grid; gap:8px; }
  label { font-size:.82rem; font-weight:560; }
  @media (max-width:540px) { .source { text-align:start; } }
</style>
