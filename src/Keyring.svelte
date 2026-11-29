<script>
  import { tick } from "svelte";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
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
    <VaultCopy {vault} caption={"Available offline on " + joinedName} />
    <div class="controls"><button class="primary" id="add-device" onclick={onGenerate}>Add device</button></div>
  {:else if waiting}
    {#key url}<JoinLinkActions {url} {vault} {account} {inviteNavigation} />{/key}
  {:else}
    {#if activeStep === 2}{@render inviteNavigation()}{/if}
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

{#snippet footer()}
  {#if joinedName}
    <details class="members">
      <summary>{count} devices linked <ChevronDown size={14} aria-hidden="true" /></summary>
      <ul aria-label="Devices with offline copies">
        <li>First device</li>
        {#each members as member (member.id)}<li>{member.name}</li>{/each}
      </ul>
    </details>
  {:else}
    <p role="status">{count} {count === 1 ? "device" : "devices"} linked</p>
  {/if}
{/snippet}
<SetupWorkspace {current} {joinedName} completed={joinedName ? 5 : waiting ? 3 : current - 1}
  {action} footer={vault ? footer : undefined} />

<style>
  .members summary { display:inline-flex; align-items:center; gap:5px; min-height:40px; cursor:pointer; }
  .members[open] summary :global(svg) { transform:rotate(180deg); }
  .members ul { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 14px; }
  .members li { overflow-wrap:anywhere; min-width:0; }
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
