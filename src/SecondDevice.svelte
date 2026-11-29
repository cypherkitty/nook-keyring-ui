<script>
  import { tick } from "svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import SetupDialog from "./SetupDialog.svelte";

  let { vault, account, device, onJoin } = $props();
  let connectedAccount = $state("");
  let deviceName = $state("My phone");
  let open = $state(false);
  let connectButton = $state(null);
  let nameInput = $state(null);
  const found = $derived(Boolean(account) && connectedAccount === account);

  async function finishConnection(value) {
    if (value !== null) connectedAccount = value;
    await tick();
    if (found) nameInput?.focus();
    else connectButton?.focus();
  }

  function join(event) {
    event.preventDefault();
    const name = deviceName.trim();
    if (found && name && !device) onJoin(name, connectedAccount);
  }
</script>

<section class="receiver" id="second-device-title" tabindex="-1" aria-label="Phone workspace">
  {#if device}
    <h2>Your phone’s offline copy</h2>
    <VaultCopy {vault} holder={device} kind="phone" />
    <p class="note" role="status">Received through <strong>{account}</strong>.</p>
  {:else if found}
    <h2>Join your keyring</h2>
    <VaultCopy {vault} holder={connectedAccount} kind="cloud" />
    <form class="action-form" onsubmit={join}>
      <div class="field">
        <label for="device-name">Save an offline copy on</label>
        <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input"
          pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off" />
      </div>
      <Button type="submit" class="action">Join this keyring</Button>
    </form>
  {:else}
    <div class="inbox">
      <div>
        <h2>Receive your vault</h2>
        {#if connectedAccount}
          <p role="status">No keyring found in <strong>{connectedAccount}</strong>. Try <strong>{account}</strong>.</p>
        {:else if account}
          <p>Connect <strong>{account}</strong> on this phone to find your encrypted vault.</p>
        {:else}
          <p>Set up the first device and connect its cloud storage to continue.</p>
        {/if}
      </div>
    </div>
    {#if account}
      <div class="controls">
        <Button type="button" bind:ref={connectButton} class="action" onclick={() => open = true}>
          {connectedAccount ? "Choose another account" : "Connect my cloud storage"}
        </Button>
      </div>
    {/if}
  {/if}
</section>

<SetupDialog bind:open kind="join" {account} {vault} onReturn={finishConnection} />

<style>
  h2 { font: 400 clamp(1.8rem,3.5vw,2.5rem)/1.06 var(--display); letter-spacing: -.032em; }
  p { margin-top: 10px; color: var(--quiet); line-height: 1.48; overflow-wrap: anywhere; }
  .controls { margin-top: 24px; }
  .action-form { flex-wrap: wrap; }
  @media(max-width: 480px) { .action-form { display: grid; } }
</style>
