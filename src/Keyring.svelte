<script>
  import { tick } from "svelte";
  import Link from "@lucide/svelte/icons/link";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const url = $derived(invite ? new URL("#join/" + invite, location.href).href : "");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      copyStatus = "Copied";
    } catch {
      urlField?.focus();
      urlField?.select();
      copyStatus = "Link selected. Copy to share.";
    }
  }

  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) editing = false;
  });

  async function edit() {
    copyStatus = "";
    editing = true;
    await tick();
    field?.querySelector("button")?.focus();
  }

  async function cancel() {
    editing = false;
    await tick();
    document.getElementById(account ? "change-account" : "connect-storage")?.focus();
  }

  function connect(selection) {
    editing = false;
    onConnect(selection);
  }
</script>

<article class="workpiece" aria-labelledby="vault-identity">
  <VaultLocations {vault} {account} {device} {invite} {activeStep} />

  <section class="dock" id="location-cloud" tabindex="-1" aria-label="Device setup actions">
    {#if editing && !device}
      <div class="picker" bind:this={field}>
        <StoragePicker onChoose={connect} />
        <button class="demo-link" onclick={cancel}>Cancel</button>
      </div>
    {:else if !vault}
      <button class="setup" id="set-up-device" onclick={onSetup}>Set up this device</button>
    {:else if !account}
      <button class="setup" id="connect-storage" onclick={edit}>Add your cloud</button>
    {:else if !device}
      <div class="invite">
        {#if invite}
          <label for="join-url">Open on your other device</label>
          <div class="share"><input id="join-url" bind:this={urlField} value={url} readonly onclick={(event) => event.currentTarget.select()} /><button onclick={copyLink}>Copy link</button></div>
          <span role="status">{copyStatus}</span>
          <a class="demo-link" href={url}>Preview join link</a>
        {:else}
          <button class="generate" id="generate-link" onclick={onGenerate}><Link size={16} aria-hidden="true"/>Generate join link</button>
        {/if}
      </div>
      <button class="demo-link change" id="change-account" onclick={edit}>Change cloud account</button>
    {/if}
  </section>
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),490px); margin:clamp(20px,5vh,50px) auto; }
  .membership { color:var(--quiet); font-size:.78rem; }
  .dock { padding-block:16px; }
  .dock:empty { display:none; }
  .change { margin-top:12px; }
  .setup,.generate,.share button { display:inline-flex; align-items:center; gap:7px; background:var(--signal); color:var(--canvas); min-height:42px; padding:8px 12px; border-radius:5px; font-weight:600; }
  .invite label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .invite [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
  .picker .demo-link { margin-top:9px; }
</style>
