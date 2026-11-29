<script>
  import { tick } from "svelte";
  import Cloud from "@lucide/svelte/icons/cloud";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import VaultCopy from "./VaultCopy.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, onJoin } = $props();
  let connected = $state("");
  let deviceName = $state("My phone");
  let nameInput = $state(null);
  const found = $derived(!!account && connected === account);

  async function connect(provider) {
    connected = provider;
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
  <a class="back" href="#vault">← Back to vault</a>
  <div class="screen">
    <h1 id="second-device-title" tabindex="-1">{device || (found ? "Vault found" : "Link my device")}</h1>
    {#if device}
      <VaultCopy {vault} caption="Available offline on my device" />
      <div class="source"><Cloud size={15} aria-hidden="true"/>{account}</div>
    {:else if found}
      <div class="source"><Cloud size={15} aria-hidden="true"/>Found in {connected}</div>
      <VaultCopy {vault} caption="Ready to save offline" />
      <form onsubmit={join}>
        <label for="device-name">Device name</label>
        <Input id="device-name" bind:ref={nameInput} bind:value={deviceName} class="setup-input"
          pattern={".*\\S.*"} title="Enter a device name" required autocomplete="off"/>
        <Button class="action" type="submit">Save offline copy</Button>
      </form>
    {:else if account}
      <p>Use the {account} account connected to the vault.</p>
      <StoragePicker onChoose={connect} />
      {#if connected}<p role="status">No vault in {connected}. Choose {account}.</p>{/if}
    {:else}
      <p>Open Nook on my other device to set up cloud storage and generate a join link.</p>
    {/if}
  </div>
</section>

<style>
  .receiver { width:min(calc(100% - 40px),480px); margin:0 auto; padding-block:clamp(22px,6vh,64px); }
  .back { display:inline-block; color:var(--signal); padding:8px 0; font-size:.85rem; margin-bottom:10px; }
  .screen { color:var(--ink); padding-block:22px; border-block:1px solid var(--rule); font-family:var(--sans); }
  h1 { font-size:clamp(1.85rem,4vw,2.6rem); font-weight:440; letter-spacing:-.045em; overflow-wrap:anywhere; }
  p { color:var(--quiet); font-size:.9rem; line-height:1.45; margin:6px 0 20px; overflow-wrap:anywhere; }
  .screen :global(.vault-file) { margin-top:12px; padding:13px 0; border-block:1px solid var(--rule); }
  .source { display:flex; align-items:center; gap:6px; margin-top:12px; font-size:.82rem; overflow-wrap:anywhere; }
  .source :global(svg) { flex:none; }
  form { max-width:390px; display:grid; gap:8px; margin-top:17px; }
  label { font-size:.82rem; font-weight:560; }
</style>
