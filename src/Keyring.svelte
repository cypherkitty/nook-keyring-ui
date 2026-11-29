<script>
  import { tick } from "svelte";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import Check from "@lucide/svelte/icons/check";
  import JoinLinkActions from "./JoinLinkActions.svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: vault ? "My device is ready" : "Set up my device", complete: !!vault },
    { label: account && !editing ? account : "Cloud sync", complete: !!account },
    { label: device ? device + " joined" : invite ? "Waiting to join" : "My other device", complete: !!device }
  ]);
  const url = $derived(invite ? new URL("#join/" + invite, location.href).href : "");
  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) editing = false;
  });

  async function edit() {
    editing = true;
    await tick();
    field?.querySelector('button[aria-current="true"]')?.focus();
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
    <ol class="steps" aria-label="Setup progress" style:--tick-focus={activeStep === null ? undefined : activeStep * 50 + "%"}>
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
      {#snippet backToCloud()}
        <button class="back-step" id="change-account" onclick={edit} aria-label="Back to cloud sync, step 2, to change cloud storage">
          <ArrowLeft size={16} aria-hidden="true" />
          <span class="step-number" aria-hidden="true">02</span>
          Back to cloud sync
        </button>
      {/snippet}
      {#if activeStep === 2 && invite}
        {#key url}<JoinLinkActions {url} {vault} {account} {backToCloud} />{/key}
      {:else}
        {#if activeStep === 2}{@render backToCloud()}{/if}
        <VaultCopy {vault} caption={["Create an offline copy here", "Choose where to sync", "Syncs through " + account][activeStep]} />
        <div class="controls">
          {#if !vault}
            <button class="primary" id="set-up-device" onclick={onSetup}>Set up my device</button>
          {:else if !account || editing}
            <div id="connect-storage" tabindex="-1" bind:this={field}>
              <StoragePicker compact currentProvider={account} onChoose={connect} />
            </div>
          {:else}
            <button class="primary" id="generate-link" onclick={onGenerate}>Generate join link</button>
          {/if}
        </div>
      {/if}
    </section>
  {/if}
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece {
    --dot-pitch:clamp(3px,.55vw,3.5px);
    --laptop-width:calc(21 * var(--dot-pitch));
    --phone-width:calc(11 * var(--dot-pitch));
    --end-track:clamp(92px,20vw,132px);
    --laptop-inset:calc((var(--end-track) - var(--laptop-width)) / 2);
    --phone-inset:calc((var(--end-track) - var(--phone-width)) / 2);
    --setup-columns:var(--end-track) minmax(0,1fr) var(--end-track);
    container-type:inline-size;
    display:grid;
    grid-template-columns:minmax(0, min(704px, 100% - 32px));
    justify-content:center;
    margin:clamp(24px,6vh,68px) auto;
  }
  .workpiece > :global(figure), .dock {
    position:relative;
    isolation:isolate;
  }
  .workpiece > :global(figure)::after, .dock::after {
    content:"";
    position:absolute;
    z-index:-1;
    inset-block:0;
    left:50%;
    width:100cqw;
    transform:translateX(-50%);
    pointer-events:none;
  }
  .workpiece > :global(figure)::after {
    background:linear-gradient(to bottom, transparent, #222425 18%, #222425 82%, transparent);
  }
  .setup-panel {
    --marker:44px;
    --diagram-gap:clamp(28px,5vh,44px);
    margin-top:var(--diagram-gap);
  }
  .setup-panel h2 { margin:0 0 16px; font-size:1.12rem; font-weight:560; }
  .steps {
    position:relative;
    display:grid;
    grid-template-columns:var(--setup-columns);
  }
  .steps::before {
    content:"";
    position:absolute;
    pointer-events:none;
    inset-inline:calc(var(--end-track) / 2);
    top:calc(var(--marker) / 2 - 7px);
    height:14px;
    --tick-spacing:8px;
    background:
      repeating-linear-gradient(90deg,var(--ink) 0 1px,transparent 1px calc(6 * var(--tick-spacing)))
        center / 100% 14px no-repeat,
      repeating-linear-gradient(90deg,var(--signal) 0 1px,transparent 1px var(--tick-spacing))
        center / 100% 7px no-repeat;
    opacity:.4;
  }
  .steps:has([aria-current="step"])::before {
    opacity:1;
    mask-image:linear-gradient(90deg,
      #0002 calc(var(--tick-focus) - 85%),
      #0004 calc(var(--tick-focus) - 45%),
      #000 var(--tick-focus),
      #0004 calc(var(--tick-focus) + 45%),
      #0002 calc(var(--tick-focus) + 85%));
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
    --step-gap:calc(50% - (var(--laptop-width) + var(--phone-width)) / 4);
    --anchor:calc(var(--laptop-width) / 2 + (var(--column) - 1) * var(--step-gap));
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);
    gap:20px;
    align-items:center;
    margin-top:20px;
    margin-inline:var(--laptop-inset) var(--phone-inset);
    border-top:1px solid var(--rule);
    padding:20px 0 8px;
  }
  .dock::after {
    inset-block:0 -16px;
    background:linear-gradient(to bottom, #343638, #323436 calc(100% - 24px), transparent);
  }
  .controls { min-width:0; text-align:right; }
  .dock::before {
    content:"";
    position:absolute;
    left:var(--anchor);
    top:-2px;
    transform:translateX(-50%);
    width:40px;
    height:3px;
    background:var(--signal);
  }
  @media (max-width:540px) {
    .dock { grid-template-columns:minmax(0,1fr); gap:16px; padding-block:16px 4px; }
    .controls { text-align:left; }
    .primary { width:100%; }
  }
  .dock :global(.primary) { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
  .back-step {
    display:flex;
    align-items:center;
    gap:8px;
    width:fit-content;
    min-height:44px;
    grid-column:1 / -1;
    justify-self:start;
    padding:6px 12px;
    border:1px solid var(--rule);
    color:var(--quiet);
    font-size:.82rem;
  }
  .back-step:is(:hover,:focus-visible) { border-color:var(--ink); color:var(--ink); }
  .step-number { padding-right:8px; border-right:1px solid var(--rule); font:.75rem var(--mono); }
</style>
