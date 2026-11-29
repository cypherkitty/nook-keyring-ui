<script>
  import { tick } from "svelte";
  import Check from "@lucide/svelte/icons/check";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: vault ? "Device set up" : "Set up device", complete: !!vault },
    { label: account && !editing ? account : "Connect cloud", complete: !!account },
    { label: device ? device + " joined" : invite ? "Waiting to join" : "Link device", complete: !!device }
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
    <section class="dock" style:--column={activeStep + 1} class:sharing={invite && !editing} aria-label="Current setup action">
      {#if !vault}
        <button class="primary" id="set-up-device" onclick={onSetup}>Set up this device</button>
      {:else if !account || editing}
        <div id="connect-storage" tabindex="-1" bind:this={field}>
          <StoragePicker onChoose={connect} />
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
        <button class="demo-link change" id="change-account" onclick={edit}>Change cloud account</button>
      {/if}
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
  .steps { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); }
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
  .steps li:not(:last-child)::after {
    content:"";
    position:absolute;
    top:calc(var(--marker)/2 - 3px);
    left:calc(50% + var(--marker)/2 + 7px);
    width:calc(100% - var(--marker) - 14px);
    height:6px;
    background:repeating-linear-gradient(90deg,var(--dim) 0 1px,transparent 1px 7px);
    opacity:.55;
    pointer-events:none;
  }
  .marker { position:relative; display:grid; place-items:center; width:var(--marker); height:var(--marker); border-radius:50%; border:1px solid var(--rule); background:var(--canvas); font:400 .82rem var(--mono); }
  .steps [aria-current] { color:var(--ink); font-weight:560; }
  .steps [aria-current] .marker { border-color:var(--signal); background:var(--signal); color:var(--canvas); }
  .done .marker { border-color:var(--quiet); color:var(--ink); }
  .membership { margin-top:16px; text-align:center; color:var(--quiet); font:.72rem var(--mono); }
  /* Each action sits on the same column as its progress marker. */
  .workpiece > .dock {
    --anchor:50%;
    grid-column:var(--column);
    position:relative;
    margin-top:14px;
    padding:16px 10px;
    background:var(--surface);
    text-align:center;
  }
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
  .workpiece > .dock.sharing { grid-column:2 / -1; --anchor:75%; }
  @media (max-width:680px) {
    .workpiece > .dock, .workpiece > .dock.sharing {
      grid-column:1 / -1;
      --anchor:calc((var(--column) - .5) * 100% / 3);
    }
  }
  .primary { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
  .dock .demo-link { display:block; width:fit-content; margin:12px auto 0; }
  .share button { border:1px solid var(--quiet); padding:8px 16px; min-height:44px; font-size:.87rem; }
  .dock label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); font: .78rem var(--mono); }
  .dock [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
</style>
