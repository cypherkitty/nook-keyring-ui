<script>
  import { tick } from "svelte";
  import Phone from "@lucide/svelte/icons/smartphone";
  import VaultCopy from "./VaultCopy.svelte";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import SetupDialog from "./SetupDialog.svelte";

  let { vault, account, device, embedded = false, onJoin } = $props();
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

<section class="receiver" class:embedded aria-labelledby="second-device-title">
  <header><Phone size={17} aria-hidden="true" /> Phone preview · Demo</header>
  <div class="body">
    <svelte:element this={embedded ? "h3" : "h1"} id="second-device-title" tabindex="-1">
      {device ? device : found ? "Add this phone to your keyring" : "Find your keyring"}
    </svelte:element>
    {#if device}
      <div class="packet" role="status"><VaultCopy {vault} holder={device} kind="phone" /></div>
      <p>Your phone keeps this copy when it’s offline.</p>
    {:else if !account}
      <p>Set up the first device and connect its cloud storage to continue.</p>
    {:else if found}
      <div class="packet"><VaultCopy {vault} holder={connectedAccount} kind="cloud" /></div>
      <p>Join to keep this vault on your phone.</p>
      <form class="action-form" onsubmit={join}>
        <div class="field">
          <label for="device-name">Device name</label>
          <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input rounded-none"
            pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off" />
        </div>
        <Button type="submit" class="action rounded-none">Join this keyring</Button>
      </form>
    {:else}
      {#if connectedAccount}
        <p role="status">No keyring found in {connectedAccount}. Choose the account used on the first device.</p>
      {:else}
        <p>Connect the cloud account you used on the first device.</p>
      {/if}
      <Button type="button" bind:ref={connectButton} class="action rounded-none" onclick={() => open = true}>
        {connectedAccount ? "Choose another account" : "Connect my cloud storage"}
      </Button>
    {/if}
  </div>
  <footer><a class="demo-link" href="#keyring">{embedded ? "Close phone preview" : "View first device"}</a></footer>
</section>

<SetupDialog bind:open kind="join" {account} {vault} onReturn={finishConnection} />

<style>
  .receiver { max-width: 35rem; margin-inline: auto; border: 1px solid #54514a; background: #1d1e1e; }
  header, footer { padding: 13px 22px; }
  header { display: flex; gap: 8px; align-items: center; color: var(--warm); font: .8rem var(--mono); border-bottom: 1px solid var(--rule); }
  .body { padding: clamp(20px,4vw,32px); overflow-wrap: anywhere; }
  #second-device-title { font: 580 clamp(1.6rem,3vw,2.1rem)/1.1 var(--sans); letter-spacing: -.045em; }
  p { margin: 10px 0 18px; color: var(--quiet); }
  p:last-child { margin-bottom: 0; }
  .packet { margin-top: 16px; }
  .embedded { width: 100%; margin: 0; }
  .embedded .body { padding: 16px; }
  .embedded #second-device-title { font-size: 1.35rem; }
  .embedded :global(.action-form) { display: grid; }
  footer { border-top: 1px solid var(--rule); }
</style>
