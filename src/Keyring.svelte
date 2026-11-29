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
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: "Set up device", complete: !!vault },
    { label: "Add your cloud", complete: !!account },
    { label: device ? "Device joined" : invite ? "Open join link" : "Generate join link", complete: !!device }
  ]);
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

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-label="Device setup">
    <ol class="steps" aria-label="Setup progress">
      {#each steps as step, i}
        {@const done = step.complete && i !== activeStep}
        <li class:done aria-current={i === activeStep ? "step" : undefined}>
          <span class="stem" aria-hidden="true"></span>
          <div class="step-title">
            {#if done}<Check size={15} aria-label="Complete" />{:else}<span class="ordinal">{i + 1}</span>{/if}
            <strong>{step.label}</strong>
          </div>
          <span class="track" aria-hidden="true"></span>
        </li>
      {/each}
    </ol>
    <div class="dock">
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
    </div>
  </section>
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),600px); margin:clamp(20px,5vh,50px) auto; }
  .setup-panel { --gap:28px; margin-top:var(--gap); border:1px solid var(--rule); border-radius:9px; background:var(--surface); }
  .steps { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); }
  .steps li { position:relative; min-width:0; display:flex; flex-direction:column; justify-content:space-between; gap:10px; padding:12px clamp(6px,2vw,14px); color:var(--quiet); }
  .steps li + li { border-left:1px solid var(--rule); }
  .stem { position:absolute; bottom:calc(100% + 5px); left:50%; height:calc(var(--gap) - 5px); width:1px; background:currentColor; color:var(--dim); }
  .stem::after { content:""; position:absolute; bottom:0; left:-3px; width:7px; height:7px; border:solid currentColor; border-width:0 1.5px 1.5px 0; transform:rotate(45deg); }
  .step-title { display:flex; align-items:baseline; gap:5px; font-size:.86rem; line-height:1.25; }
  .step-title :global(svg) { flex:none; align-self:center; }
  .ordinal { font:.72rem var(--mono); }
  .track { height:6px; border:1px solid var(--rule); border-radius:3px; background:repeating-linear-gradient(-45deg,transparent 0 3px,var(--rule) 3px 5px); }
  .done .track { background:var(--success); border-color:var(--success); }
  .done .stem,.done :global(svg) { color:var(--success); }
  .steps [aria-current] { color:var(--ink); }
  .steps [aria-current] .stem,.steps [aria-current] .ordinal { color:var(--signal); }
  .steps [aria-current] .track { border-color:var(--signal); background:linear-gradient(to right,var(--signal) 6px,transparent 6px); }
  .membership { margin-top:8px; color:var(--quiet); font-size:.78rem; }
  .dock { border-top:1px solid var(--rule); padding:12px 14px; }
  .dock:empty { display:none; }
  .change { margin-top:12px; }
  .setup,.generate,.share button { display:inline-flex; align-items:center; gap:7px; background:var(--signal); color:var(--canvas); min-height:42px; padding:8px 12px; border-radius:5px; font-weight:600; }
  .invite label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .invite [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
  .picker .demo-link { margin-top:9px; }
</style>
