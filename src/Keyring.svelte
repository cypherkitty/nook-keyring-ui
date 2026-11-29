<script>
  import { tick } from "svelte";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import Check from "@lucide/svelte/icons/check";
  import VaultCopy from "./VaultCopy.svelte";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: "Local access", complete: !!vault },
    { label: account && !editing ? account : "Cloud sync", complete: !!account },
    { label: device ? device + " joined" : invite ? "Waiting to join" : "Second device", complete: !!device }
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
  <VaultLocations />

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-label={device ? "Setup complete" : "Device setup"}>
    {#if device}<h2>Setup complete</h2>{/if}
    <ol class="steps" aria-label="Setup progress">
      {#each steps as step, i}
        {@const done = step.complete && i !== activeStep}
        <li class:done aria-current={i === activeStep ? "step" : undefined}>
          {#if i === activeStep}<span class="step-pointer" aria-hidden="true"></span>{/if}
          <span class="marker" aria-hidden="true">{#if done}<Check size={18}/>{:else}0{i + 1}{/if}</span>
          <span>{step.label}</span>
          {#if done}<span class="sr-only">Complete</span>{/if}
        </li>
      {/each}
    </ol>
  </section>

  {#if !device}
    <section class="dock" style:--column={activeStep + 1} aria-label="Current setup action">
      <VaultCopy {vault} caption={["Create an offline copy here", "Choose where to sync", "Syncs through " + account][activeStep]} />
      <div class="controls">
        {#if !vault}
          <button class="primary" id="set-up-device" onclick={onSetup}>Set up this device</button>
        {:else if !account || editing}
          <div id="connect-storage" tabindex="-1" bind:this={field}>
            <StoragePicker compact onChoose={connect} />
            {#if editing}<button class="demo-link" onclick={cancel}>Cancel</button>{/if}
          </div>
        {:else}
          {#if invite}
            <label for="join-url">Open on your other device</label>
            <div class="share"><input id="join-url" bind:this={urlField} value={url} readonly onclick={(event) => event.currentTarget.select()} /><button onclick={copyLink}>Copy link</button></div>
            <span role="status">{copyStatus}</span>
            <a class="demo-link" href={url}>Preview join link</a>
          {:else}
            <button class="primary" id="generate-link" onclick={onGenerate}>Generate join link</button>
          {/if}
          <button class="back-step" id="change-account" onclick={edit} aria-label="Back to cloud sync, step 2, to change cloud storage">
            <ArrowLeft size={16} aria-hidden="true" />
            <span class="step-number" aria-hidden="true">02</span>
            Back to cloud sync
          </button>
        {/if}
      </div>
    </section>
  {/if}
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),704px); margin:clamp(24px,6vh,68px) auto; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); }
  .workpiece > :global(*) { grid-column:1 / -1; }
  .setup-panel {
    --marker:44px;
    --diagram-gap:clamp(28px,5vh,44px);
    margin-top:var(--diagram-gap);
  }
  .setup-panel h2 { margin:0 0 16px; font-size:1.12rem; font-weight:560; }
  .steps {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--dim) 55%,transparent) 0 1px,transparent 1px 7px)
      left calc(var(--marker)/2 - 3px) / 100% 6px no-repeat;
  }
  .steps li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; gap:9px; padding-inline:4px; text-align:center; color:var(--quiet); font-size:.86rem; line-height:1.35; overflow-wrap:anywhere; }
  .step-pointer {
    position:absolute;
    left:50%;
    top:calc(0px - var(--diagram-gap));
    height:calc(var(--diagram-gap) - 6px);
    width:2px;
    transform:translateX(-50%);
    background:var(--quiet);
    pointer-events:none;
  }
  .step-pointer::after {
    content:"";
    position:absolute;
    left:50%;
    bottom:0;
    width:9px;
    height:9px;
    border:solid var(--quiet);
    border-width:0 2px 2px 0;
    transform:translateX(-50%) rotate(45deg);
  }
  .marker { box-shadow:0 0 0 6px var(--canvas); position:relative; display:grid; place-items:center; width:var(--marker); height:var(--marker); border-radius:50%; border:1px solid var(--rule); background:var(--canvas); font:400 .82rem var(--mono); }
  .steps [aria-current] { color:var(--ink); font-weight:560; }
  .steps [aria-current] .marker { border-color:var(--signal); background:var(--signal); color:var(--canvas); }
  .done .marker { border-color:var(--quiet); color:var(--ink); }
  .membership { margin-top:16px; text-align:center; color:var(--quiet); font:.72rem var(--mono); }
  .dock {
    --anchor:calc((var(--column) - .5) * 100% / 3);
    position:relative;
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);
    gap:20px;
    align-items:center;
    margin-top:16px;
    padding:20px;
    background:var(--surface);
  }
  .controls { min-width:0; text-align:right; }
  .dock::before {
    content:"";
    position:absolute;
    left:var(--anchor);
    bottom:100%;
    transform:translateX(-50%);
    border:7px solid transparent;
    border-top:0;
    border-bottom-color:var(--surface);
  }
  @media (max-width:540px) {
    .dock { grid-template-columns:minmax(0,1fr); gap:16px; padding:16px; }
    .controls { text-align:left; }
    .primary { width:100%; }
  }
  .primary { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
  .dock .demo-link { display:inline-block; margin:8px 0 0; }
  .back-step {
    display:flex;
    align-items:center;
    gap:8px;
    width:fit-content;
    min-height:44px;
    margin:12px 0 0 auto;
    padding:6px 12px;
    border:1px solid var(--rule);
    color:var(--quiet);
    font-size:.82rem;
  }
  .back-step:is(:hover,:focus-visible) { border-color:var(--ink); color:var(--ink); }
  .step-number { padding-right:8px; border-right:1px solid var(--rule); font:.75rem var(--mono); }
  @media (max-width:540px) {
    .back-step { margin-inline:auto; }
  }
  .share button { border:1px solid var(--quiet); padding:8px 16px; min-height:44px; font-size:.87rem; }
  .dock label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); font: .78rem var(--mono); }
  .dock [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
</style>
