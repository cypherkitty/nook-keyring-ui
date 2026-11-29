<script>
  import { tick } from "svelte";
  import Laptop from "@lucide/svelte/icons/laptop";
  import MonitorSmartphone from "@lucide/svelte/icons/monitor-smartphone";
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
      <VaultCopy {vault} caption={count + " devices linked"} />
      <button class="primary" id="add-device" onclick={onGenerate}>Add device</button>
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
  {#if members.length}
    <ul class="members" aria-label="Linked devices">
      <li><Laptop size={18} aria-hidden="true" /><span>First device</span></li>
      {#each members as member (member.id)}
        <li><MonitorSmartphone size={18} aria-hidden="true" /><span>{member.name}</span></li>
      {/each}
    </ul>
  {/if}
{/snippet}

{#snippet footer()}<p role="status">{count} {count === 1 ? "device" : "devices"} linked</p>{/snippet}
<SetupWorkspace {current} {joinedName} completed={joinedName ? 5 : waiting ? 3 : current - 1}
  {action} footer={vault && !joinedName ? footer : undefined} />

<style>
  .vault-toolbar { grid-column:1 / -1; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
  .vault-toolbar button.primary { width:auto; flex:none; }
  .members {
    grid-column:1 / -1; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%, 155px),1fr));
    gap:12px 18px; border-top:1px solid var(--rule); padding-top:16px;
  }
  .members li { display:flex; align-items:baseline; gap:9px; min-width:0; font-size:.95rem; line-height:1.4; }
  .members li :global(svg) { flex:none; align-self:flex-start; margin-top:2px; color:var(--quiet); }
  .members li span { min-width:0; overflow-wrap:anywhere; }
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
