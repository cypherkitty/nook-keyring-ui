<script>
  import { tick } from "svelte";
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import MonitorSmartphone from "@lucide/svelte/icons/monitor-smartphone";
  import Plus from "@lucide/svelte/icons/plus";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import JoinLinkActions from "./JoinLinkActions.svelte";
  import VaultCopy from "./VaultCopy.svelte";
  import SetupWorkspace from "./SetupWorkspace.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, members, invite, onCancelInvite, onSetup, onConnect, onGenerate } = $props();
  const count = $derived(members.length + (vault ? 1 : 0));
  const joinedName = $derived(!invite && members.at(-1)?.name);
  let editing = $state(false);
  let field = $state(null);
  const activeStep = $derived(editing ? 1 : account ? 2 : vault ? 1 : 0);
  const waiting = $derived(activeStep === 2 && !!invite);
  const current = $derived(joinedName ? null : activeStep + 1);
  const url = $derived(invite ? new URL("#join/" + invite, location.href).href : "");

  $effect(() => {
    if (!vault) editing = false;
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

{#snippet deviceLink()}
  <a class="device-link" href="#devices" aria-label={"View my devices, " + count + " linked"}>
    {#if joinedName}<MonitorSmartphone size={16} aria-hidden="true" />{/if}
    <span>{count} {count === 1 ? "device" : "devices"} linked</span>
    {#if !joinedName}<ArrowRight size={16} aria-hidden="true" />{/if}
  </a>
{/snippet}

{#snippet action()}
  {#snippet inviteNavigation()}
    {#if count > 1}
      <button class="back-step" onclick={onCancelInvite}><ArrowLeft size={16} aria-hidden="true" />Cancel invitation</button>
    {:else}
      <button class="back-step" id="change-account" onclick={edit} aria-label="Back to cloud sync, step 2, to change cloud storage">
        <ArrowLeft size={16} aria-hidden="true" />
        <span class="step-number" aria-hidden="true">02</span>
        Back to cloud sync
      </button>
    {/if}
  {/snippet}
  {#if joinedName}
    <div class="vault-toolbar">
      <VaultCopy {vault} caption={"Syncs through " + account} />
      <div class="vault-actions">
        {@render deviceLink()}
        <button class="primary" id="add-device" onclick={onGenerate}>
          <Plus size={16} aria-hidden="true" />Add device
        </button>
      </div>
    </div>
  {:else if waiting}
    {#key url}<JoinLinkActions {url} {vault} {account} {inviteNavigation} />{/key}
  {:else}
    {#if activeStep === 2}{@render inviteNavigation()}{/if}
    <VaultCopy {vault} caption={["Create a key for my device", "Choose where to sync", "Invite another device"][activeStep]} />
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

<SetupWorkspace {current} completed={joinedName ? 5 : waiting ? 3 : current - 1}
  {action} footer={vault && !joinedName ? deviceLink : undefined} />

<style>
  .device-link { display:inline-flex; align-items:center; gap:8px; min-height:44px; color:var(--quiet); font:500 .875rem var(--sans); }
  .device-link:is(:hover,:focus-visible) { color:var(--ink); text-decoration:underline; text-underline-offset:4px; }
  .vault-toolbar {
    grid-column:1 / -1;
    display:grid;
    grid-template-columns:minmax(0,1fr) auto;
    align-items:center;
    gap:16px;
    --vault-mark-size:36px;
    --vault-gap:10px;
  }
  .vault-actions { display:flex; align-items:center; gap:clamp(16px,3vw,24px); }
  .vault-actions .device-link span { text-decoration:underline; text-decoration-color:var(--rule); text-underline-offset:4px; }
  .vault-actions button.primary {
    width:auto;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:6px;
    padding-inline:14px;
    white-space:nowrap;
  }
  .controls { min-width:0; text-align:right; }
  @media (max-width:540px) {
    .controls { text-align:left; }
    .vault-toolbar { grid-template-columns:minmax(0,1fr); gap:12px; }
    .vault-actions { justify-content:space-between; gap:8px; flex-wrap:wrap; }
  }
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
