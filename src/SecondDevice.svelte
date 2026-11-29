<script>
  import { tick } from "svelte";
  import { Input } from "$lib/components/ui/input";
  import SetupWorkspace from "./SetupWorkspace.svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, available, showBack, onJoin } = $props();
  let connected = $state("");
  let deviceName = $state("My phone");
  let nameInput = $state(null);
  const found = $derived(!!account && connected === account);
  const steps = $derived([
    { label: available ? "Join link opened" : "Open join link", complete: available },
    { label: available && device ? "Offline copy saved" : found ? "Save offline copy" : "Sign in to my cloud", complete: available && !!device }
  ]);

  async function connect(provider) {
    connected = provider;
    await tick();
    if (found) nameInput?.focus();
  }

  function join(event) {
    event.preventDefault();
    const name = deviceName.trim();
    if (found && name && !device) onJoin(name, connected);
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
  {:else if found}
    <VaultCopy {vault} caption={"Found in " + account} />
    <form onsubmit={join}>
      <label for="device-name">Device name</label>
      <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input"
        pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off"/>
      <button class="primary" type="submit">Save offline copy</button>
    </form>
  {:else}
    <VaultCopy {vault} caption={"Use the " + account + " account from step 02."} />
    <div>
      <StoragePicker compact onChoose={connect} />
      {#if connected}<p class="error" role="status">No vault in {connected}. Choose {account}.</p>{/if}
    </div>
  {/if}
{/snippet}

{#snippet footer()}
  {#if available && device}<p role="status">2 devices linked</p>{/if}
  {#if showBack || !available}<a class="demo-link" href="#vault">Back to vault</a>{/if}
{/snippet}

<SetupWorkspace receiving {steps} activeStep={!available ? 0 : device ? null : 1} heading={available && device ? "Setup complete" : ""}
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
