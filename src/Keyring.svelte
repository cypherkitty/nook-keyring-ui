<script>
  import { tick } from "svelte";
  import Check from "@lucide/svelte/icons/check";
  import Link from "@lucide/svelte/icons/link";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const step = $derived(device || invite ? 3 : account ? 2 : vault ? 1 : 0);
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
  <header><h2>My devices</h2><span role="status">{count} {count === 1 ? "device" : "devices"} linked</span></header>

  <VaultLocations {vault} {account} {device} />

  {#if !device}
    <ol class="steps" aria-label="Device setup">
      {#each ["Set up device", "Add your cloud", "Generate join link"] as label, i}
        <li class:done={i < step} aria-current={i === step ? "step" : undefined}>
          <span class="marker">{#if i < step}<Check size={13} aria-label="Complete" />{:else}{i + 1}{/if}</span>
          {label}
        </li>
      {/each}
    </ol>
  {/if}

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
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),490px); margin:clamp(20px,5vh,50px) auto; }
  header { display:flex; align-items:center; gap:9px; }
  header { justify-content:space-between; padding-bottom:12px; border-bottom:1px solid var(--rule); }
  h2 { font-size:1.2rem; font-weight:600; letter-spacing:-.035em; }
  header span { color:var(--quiet); font-size:.78rem; }
  .dock { padding-block:16px; }
  .dock:empty { display:none; }
  .change { margin-top:12px; }
  .steps { display:flex; margin-top:16px; gap:8px; }
  .steps li { flex:1; position:relative; color:var(--quiet); font-size:.77rem; line-height:1.25; }
  .marker { display:grid; place-items:center; width:21px; height:21px; border:1px solid currentColor; border-radius:50%; margin-bottom:5px; font-family:var(--mono); }
  .steps li:not(:last-child)::after { content:""; position:absolute; left:29px; right:0; top:10px; height:1px; background:var(--rule); }
  .steps [aria-current], .steps .done { color:var(--ink); }
  .steps [aria-current] .marker { background:var(--signal); border-color:var(--signal); color:var(--canvas); }
  .steps .done .marker { color:var(--signal); }
  .setup,.generate,.share button { display:inline-flex; align-items:center; gap:7px; background:var(--signal); color:var(--canvas); min-height:42px; padding:8px 12px; border-radius:5px; font-weight:600; }
  .invite label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .invite [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
  .picker .demo-link { margin-top:9px; }
</style>
