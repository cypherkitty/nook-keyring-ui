<script>
  import { tick } from "svelte";
  import Cloud from "@lucide/svelte/icons/cloud";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import VaultCopy from "./VaultCopy.svelte";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onJoin } = $props();
  let selection = $state("");
  let connected = $state("");
  let deviceName = $state("My phone");
  let nameInput = $state(null);
  const found = $derived(!!account && connected === account);

  async function connect(event) {
    event.preventDefault();
    connected = selection;
    await tick();
    if (found) nameInput?.focus();
  }

  function join(event) {
    event.preventDefault();
    const name = deviceName.trim();
    if (found && name && !device) {
      onJoin(name, connected);
    }
  }
</script>

<section class="receiver" aria-labelledby="second-device-title">
  <a class="back" href="#keyring">← My keyring</a>
  <div class="screen">
    <h1 id="second-device-title" tabindex="-1">{device || (found ? "Keyring found" : "Join from another device")}</h1>
    {#if device}
      <VaultCopy {vault} caption="Available offline on this phone" />
      <div class="source"><Cloud size={15} aria-hidden="true"/>{account}</div>
    {:else if found}
      <div class="source"><Cloud size={15} aria-hidden="true"/>Found in {connected}</div>
      <VaultCopy {vault} caption="Ready to save offline" />
      <form onsubmit={join}>
        <label for="device-name">Phone name</label>
        <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input"
          pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off"/>
        <Button class="action" type="submit">Join this keyring</Button>
      </form>
    {:else if account}
      <p>Use <strong>{account}</strong> to find your vault.</p>
      <form onsubmit={connect}>
        <label for="phone-account">Demo storage account</label>
        <select class="setup-input" id="phone-account" bind:value={selection} required>
          <option value="" disabled>Select account</option>
          {#each storageAccounts(account) as choice}<option value={choice}>{choice}</option>{/each}
        </select>
        {#if connected}<p role="status">No keyring in {connected}. Choose {account}.</p>{/if}
        <Button class="action" type="submit" disabled={!selection}>Connect my cloud storage</Button>
      </form>
    {:else}
      <p>Set up your first device and connect cloud storage before joining this keyring.</p>
    {/if}
  </div>
</section>

<style>
  .receiver { max-width:680px; margin:0 var(--gutter); padding-block:clamp(22px,6vh,64px); }
  .back { display:inline-block; color:var(--signal); padding:8px 0; font-size:.85rem; margin-bottom:10px; }
  .screen { color:var(--ink); padding-block:22px; border-block:1px solid var(--rule); font-family:var(--mono); }
  h1 { font-size:1.65rem; font-weight:580; letter-spacing:-.045em; overflow-wrap:anywhere; }
  p { color:var(--quiet); font-size:.9rem; line-height:1.45; margin:6px 0 20px; overflow-wrap:anywhere; }
  .screen :global(.vault-file) { margin-top:12px; padding:13px 0; border-block:1px solid var(--rule); }
  .source { display:flex; align-items:center; gap:6px; margin-top:12px; font-size:.82rem; overflow-wrap:anywhere; }
  .source :global(svg) { flex:none; }
  form { max-width:390px; display:grid; gap:8px; margin-top:17px; }
  form p { margin:0; }
  label { font-size:.82rem; font-weight:560; }
</style>
