<script>
  import { tick } from "svelte";
  import FileLock from "@lucide/svelte/icons/file-lock";
  import Link from "@lucide/svelte/icons/link";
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
    { label: "This device", complete: !!vault },
    { label: account && !editing ? account : "Cloud storage", complete: !!account },
    { label: device ? device + " joined" : invite ? "Waiting to join" : "Other device", complete: !!device }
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

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-labelledby="setup-title">
    <h2 id="setup-title">{device ? "Setup complete" : "Vault setup"}</h2>
    <ol class="steps" aria-label="Setup progress">
      {#each steps as step, i}
        {@const done = step.complete && i !== activeStep}
        <li class:done aria-current={i === activeStep ? "step" : undefined}>
          <span class="marker" aria-hidden="true">{#if done}<Check size={18}/>{:else}0{i + 1}{/if}</span>
          <span>{step.label}</span>
          {#if done}<span class="sr-only">Complete</span>{/if}
        </li>
      {/each}
    </ol>

    {#if !device}
      <section class="dock" aria-label="Current setup action">
        {#if !vault}
          <div class="operation">
            <span class="outcome"><FileLock size={22} aria-hidden="true"/>Offline vault</span>
            <button class="primary" id="set-up-device" onclick={onSetup}>Set up this device</button>
          </div>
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
            <div class="operation">
              <span class="outcome"><Link size={22} aria-hidden="true"/>Device invitation</span>
              <button class="primary" id="generate-link" onclick={onGenerate}>Generate join link</button>
            </div>
          {/if}
          <button class="demo-link change" id="change-account" onclick={edit}>Change cloud account</button>
        {/if}
      </section>
    {/if}
  </section>
  {#if vault}<p class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/if}
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),704px); margin:clamp(24px,6vh,68px) auto; }
  .setup-panel { margin-top:clamp(28px,5vh,44px); }
  .setup-panel h2 { margin:0 0 14px; font-size:1.12rem; font-weight:560; }
  .steps { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:2px; }
  .steps li {
    display:flex; align-items:center; gap:8px; min-width:0; padding:12px 14px;
    border-top:2px solid var(--rule); color:var(--quiet);
    font-size:.88rem; line-height:1.3; overflow-wrap:anywhere;
  }
  .marker { flex:none; display:grid; place-items:center; width:22px; height:22px; font:.75rem var(--mono); }
  .steps [aria-current] { background:var(--surface); border-color:var(--signal); color:var(--ink); font-weight:600; }
  .steps [aria-current] .marker { border-radius:50%; background:var(--signal); color:var(--canvas); }
  .done { color:var(--success); }
  .dock { padding:20px; background:var(--surface); border-radius:0 0 8px 8px; }
  .operation { display:flex; justify-content:space-between; align-items:center; gap:12px; }
  .outcome { display:inline-flex; align-items:center; gap:10px; font-weight:550; }
  .outcome :global(svg) { flex:none; color:var(--quiet); }
  .membership { margin-top:16px; text-align:center; color:var(--quiet); font:.72rem var(--mono); }
  .primary { min-height:44px; padding:10px 18px; border-radius:8px; background:var(--signal); color:var(--canvas); font-weight:600; }
  @media (max-width:480px) {
    .steps li { flex-direction:column; align-items:flex-start; padding:10px 6px; font-size:.8rem; gap:4px; }
    .dock { padding:16px; }
    .operation { flex-direction:column; align-items:stretch; }
  }
  .dock .demo-link { display:block; width:fit-content; margin:12px auto 0; }
  .share button { border:1px solid var(--quiet); border-radius:30px; padding:8px 16px; min-height:44px; font-size:.87rem; }
  .dock label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .dock [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
</style>
