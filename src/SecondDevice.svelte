<script>
  import { tick } from "svelte";
  import CloudDownload from "@lucide/svelte/icons/cloud-download";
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
    <VaultCopy {vault} holder={device} kind="phone" />
    <p class="note" role="status">Received through <strong>{account}</strong>. This phone can now open its own copy offline.</p>
  {:else if found}
    <VaultCopy {vault} holder={connectedAccount} kind="cloud" />
    <form class="action-form" onsubmit={join}>
      <div class="field">
        <label for="device-name">Save an offline copy on</label>
        <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input rounded-none"
          pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off" />
      </div>
      <Button type="submit" class="action rounded-none">Join this keyring</Button>
    </form>
  {:else}
    <div class="inbox">
      <CloudDownload size={34} strokeWidth={1.45} aria-hidden="true" />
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
        <Button type="button" bind:ref={connectButton} class="action rounded-none" onclick={() => open = true}>
          {connectedAccount ? "Choose another account" : "Connect my cloud storage"}
        </Button>
      </div>
    {/if}
  {/if}
</section>

<SetupDialog bind:open kind="join" {account} {vault} onReturn={finishConnection} />

<style>
  .inbox { display: flex; align-items: start; gap: 17px; }
  .inbox > :global(svg) { color: #8c4a20; flex: none; margin-top: 4px; }
  .inbox h2 { font: 580 clamp(1.6rem,4vw,2.35rem)/1.1 var(--sans); letter-spacing: -.05em; }
  p { margin-top: 8px; color: #4d5447; font-size: .95rem; line-height: 1.45; overflow-wrap: anywhere; }
  .controls, .action-form, .note { margin-top: 24px; padding-top: 20px; border-top: 1px solid #c8c9bf; }
  .field label { color: #40473b; }
  .field :global(input) { background: #fbfcf6; color: #252820; }
  @media(max-width: 480px) { .action-form { display: grid; } .inbox { gap: 12px; } }
</style>
