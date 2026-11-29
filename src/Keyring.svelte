<script>
  import { tick } from "svelte";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import JoinLinkActions from "./JoinLinkActions.svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import SetupWorkspace from "./SetupWorkspace.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  const activeStep = $derived(device ? null : editing ? 1 : account ? 2 : vault ? 1 : 0);
  const steps = $derived([
    { label: vault ? "My device is ready" : "Set up my device", complete: !!vault },
    { label: account && !editing ? account : "Cloud sync", complete: !!account },
    { label: invite || device ? "Link ready" : "Join link", complete: !!invite || !!device }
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

{#snippet action()}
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
    <VaultCopy {vault} caption={["Create an offline copy here", "Choose where to sync", "Open the link on my other device to get an offline copy"][activeStep]} />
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
{/snippet}

{#snippet footer()}<p role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/snippet}
<SetupWorkspace {steps} activeStep={activeStep === 2 && invite ? null : activeStep} actionStep={activeStep}
  heading={device ? "Setup complete" : ""} action={device ? undefined : action} footer={vault ? footer : undefined} />

<style>
  .controls { min-width:0; text-align:right; }
  @media (max-width:540px) { .controls { text-align:left; } }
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
