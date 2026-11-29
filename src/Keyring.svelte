<script>
  import { tick } from "svelte";
  import Check from "@lucide/svelte/icons/check";
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import VaultLocations from "./VaultLocations.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: vault ? "Device set up" : "Set up this device", complete: !!vault, id: "set-up-device", run: onSetup },
    { label: account && !editing ? "Cloud connected" : "Add your cloud", complete: !!account, id: "connect-storage", run: edit },
    { label: device ? "Device joined" : invite ? "Open join link" : "Generate join link", complete: !!device, id: "generate-link", run: onGenerate }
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
          {#snippet marker()}
            <span class="marker" aria-hidden="true">{#if done}<Check size={18}/>{:else}0{i + 1}{/if}</span>
          {/snippet}
          {#if i === activeStep && !editing && !(i === 2 && invite)}
            <button class="step-action" id={step.id} onclick={step.run}>
              {@render marker()}
              <span>{step.label} <ArrowRight size={13} aria-hidden="true"/></span>
            </button>
          {:else}
            <div class="step-state">
              {@render marker()}
              <span>{step.label}</span>
              {#if done}<span class="sr-only">Complete</span>{/if}
            </div>
          {/if}
        </li>
      {/each}
    </ol>
    <div class="dock">
      {#if editing && !device}
        <div class="picker" bind:this={field}>
          <StoragePicker onChoose={connect} />
          <button class="demo-link" onclick={cancel}>Cancel</button>
        </div>
      {:else if account && !device}
        <div class="invite">
          {#if invite}
            <label for="join-url">Open on your other device</label>
            <div class="share"><input id="join-url" bind:this={urlField} value={url} readonly onclick={(event) => event.currentTarget.select()} /><button onclick={copyLink}>Copy link</button></div>
            <span role="status">{copyStatus}</span>
            <a class="demo-link" href={url}>Preview join link</a>
          {/if}
        </div>
        <button class="demo-link change" id="change-account" onclick={edit}>Change cloud account</button>
      {/if}
    </div>
  </section>
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),704px); margin:clamp(24px,6vh,68px) auto; }
  .setup-panel { --marker:44px; }
  .steps { position:relative; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); }
  .steps::before {
    content:""; position:absolute; top:calc(20px + var(--marker)/2 - 6px); left:16.667%; right:16.667%; height:12px;
    background:
      repeating-linear-gradient(90deg,var(--dim) 0 1px,transparent 1px 35px) center / 100% 12px no-repeat,
      repeating-linear-gradient(90deg,var(--dim) 0 1px,transparent 1px 7px) center / 100% 6px no-repeat;
  }
  .steps li { position:relative; min-width:0; text-align:center; color:var(--quiet); }
  .steps li::before { content:""; display:block; width:1px; height:20px; margin:auto; background:var(--rule); }
  .steps li[aria-current]::before { background:var(--ink); }
  .step-action,.step-state { display:flex; flex-direction:column; align-items:center; gap:9px; width:100%; padding:0 4px 10px; font-size:.86rem; line-height:1.35; }
  .marker { position:relative; display:grid; place-items:center; width:var(--marker); height:var(--marker); border-radius:50%; border:1px solid var(--rule); background:var(--canvas); box-shadow:0 0 0 4px var(--canvas); font:400 .82rem var(--mono); }
  .steps [aria-current] { color:var(--ink); }
  .steps [aria-current] .marker { border:1.5px solid var(--ink); }
  .step-action .marker { color:var(--canvas); background:var(--signal); }
  .step-action:hover .marker { background:white; }
  .step-action span :global(.lucide-arrow-right) { display:inline; vertical-align:middle; }
  .done .marker { border-color:var(--quiet); color:var(--ink); }
  .membership { text-align:center; margin-top:18px; color:var(--quiet); font:.72rem var(--mono); }
  .dock { margin:14px auto 0; max-width:460px; text-align:center; }
  .dock:empty { display:none; }
  .change { margin-top:12px; }
  .share button { border:1px solid var(--quiet); border-radius:30px; padding:8px 16px; min-height:44px; font-size:.87rem; }
  .invite label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .invite [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
  .picker .demo-link { margin-top:9px; }
</style>
