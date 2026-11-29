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
    <VaultCopy {vault} holder={device} {account} kind="phone" />
    <p class="note" role="status">This phone keeps its own copy when you’re offline.</p>
  {:else if found}
    <VaultCopy {vault} holder={deviceName.trim() || "Your phone"} account={connectedAccount} kind="cloud" />
    <form class="action-form" onsubmit={join}>
      <div class="field">
        <label for="device-name">Save an offline copy on</label>
        <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input"
          pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off" />
      </div>
      <Button type="submit" class="action">Join this keyring</Button>
    </form>
  {:else}
    {#if account}
      <VaultCopy kind="inbox" holder="Your phone" {account}/>
      {#if connectedAccount}
        <p class="error" role="status">No keyring found in <strong>{connectedAccount}</strong>. Choose the account shown above.</p>
      {/if}
      <div class="controls">
        <Button type="button" bind:ref={connectButton} class="action" onclick={() => open = true}>
          {connectedAccount ? "Choose another account" : "Connect my cloud storage"}
        </Button>
      </div>
    {:else}
      <p class="note">Set up the first device and connect its cloud storage to continue.</p>
    {/if}
  {/if}
</section>

<SetupDialog bind:open kind="join" {account} {vault} onReturn={finishConnection} />

<style>
  .error { padding: 0 var(--tray-pad) 16px; color: var(--ink); overflow-wrap: anywhere; }
  .controls, .action-form, .note { margin: 0; background: var(--muted); border-top: 1px solid var(--rule); padding: 16px var(--tray-pad); }
  .controls { text-align: right; }
  .action-form { flex-wrap: wrap; }
  @media(max-width: 480px) { .action-form { display: grid; } .controls { text-align: left; } }
</style>
