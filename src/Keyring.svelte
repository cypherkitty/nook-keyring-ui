<script>
  import { onMount, tick } from "svelte";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Check from "@lucide/svelte/icons/check";
  import Pencil from "@lucide/svelte/icons/pencil";
  import Prompt from "@lucide/svelte/icons/chevron-right";
  import Return from "@lucide/svelte/icons/corner-down-left";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onSetup, onConnect } = $props();
  let editing = $state(false);
  let field = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

  onMount(() => {
    if (!location.hash && document.activeElement === document.body && matchMedia("(pointer: fine)").matches) {
      document.querySelector(".command")?.focus({ preventScroll: true });
    }
  });

  $effect(() => {
    if (!vault || device) editing = false;
  });

  async function edit() {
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

<article class="console" aria-labelledby="vault-identity">
  <div class="session">
    <div class="output" aria-live="polite" aria-relevant="additions text">
      {#if vault}
        <ul aria-label="Keyring members">
          <li><Check class="done" size={17} aria-hidden="true"/><Laptop size={18} aria-hidden="true"/><strong>This device</strong><span>Offline copy</span></li>
          {#if device}
            <li><Check class="done" size={17} aria-hidden="true"/><Phone size={18} aria-hidden="true"/><strong>{device}</strong><span>Offline copy</span></li>
          {/if}
        </ul>
      {/if}
    </div>

    {#if account}
      <div class="cloud" id="location-cloud" tabindex="-1">
        <Cloud size={17} aria-hidden="true"/>
        <span class="sr-only">Encrypted sync through</span><span>{account}</span>
        {#if !device && !editing}
          <button id="change-account" aria-label="Change cloud account" title="Change account" onclick={edit}><Pencil size={14} aria-hidden="true"/></button>
        {/if}
      </div>
    {/if}

    {#if !device}
      <div class="prompt-line">
        {#if !vault}
          <Laptop class="prompt" size={23} aria-hidden="true"/>
        {:else if !account || editing}
          <Prompt class="prompt" size={23} aria-hidden="true"/>
        {/if}
        {#if !vault}
          <button id="set-up-device" class="command" onclick={onSetup}>Set up this device <Return aria-hidden="true"/></button>
        {:else if editing}
          <fieldset bind:this={field}>
            <legend>Choose demo storage</legend>
            {#each storageAccounts(account) as choice}
              <button class="provider" onclick={() => connect(choice)}>
                <Cloud size={17} aria-hidden="true"/>{choice}<Return size={16} aria-hidden="true"/>
              </button>
            {/each}
            <button class="demo-link" type="button" onclick={cancel}>Cancel</button>
          </fieldset>
        {:else if !account}
          <button id="connect-storage" class="command" onclick={edit}>Add a device via my cloud <Return aria-hidden="true"/></button>
        {:else}
          <a class="handoff" id="handoff" href="#second-device" title="Open the second-device demo">
            <Phone size={18} aria-hidden="true"/>Join on another device <Return size={15} aria-hidden="true"/>
          </a>
        {/if}
      </div>
    {/if}

    <span class="sr-only" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
  </div>
</article>

<style>
  .console { font-family:var(--mono); }
  .session { width:min(100%,720px); padding:clamp(24px,5vw,56px) var(--gutter); }
  li, .command, .handoff, .cloud, .prompt-line { display:flex; align-items:center; gap:10px; }
  li { flex-wrap:wrap; min-height:40px; }
  li strong { font-weight:500; overflow-wrap:anywhere; }
  li span, .cloud { color:var(--quiet); font-size:.82rem; }
  li :global(.done) { color:var(--success); }
  .prompt-line { align-items:baseline; margin-block:10px; }
  .prompt-line :global(.prompt) { align-self:flex-start; margin-top:12px; color:var(--signal); flex:none; }
  .command, .handoff { min-height:44px; color:var(--signal); text-align:left; font-size:clamp(.98rem,2.4vw,1.3rem); }
  .command :global(svg), .handoff :global(svg) { flex:none; width:17px; }
  .command:hover, .handoff:hover { text-decoration:underline; text-underline-offset:4px; }
  .cloud { border-top:1px solid var(--rule); padding-top:10px; margin-top:8px; overflow-wrap:anywhere; }
  .cloud button { padding:8px; }
  fieldset { min-width:0; width:min(100%,380px); }
  legend { padding-block:9px; color:var(--quiet); font-size:.85rem; }
  .provider { width:100%; display:flex; align-items:center; gap:10px; padding:12px 8px; text-align:left; overflow-wrap:anywhere; border-top:1px solid var(--rule); color:var(--signal); }
  .provider :global(svg) { flex:none; }
  .provider :global(svg:last-child) { margin-left:auto; }
  .provider:hover, .provider:focus-visible { background:var(--muted); }
  fieldset .demo-link { margin-top:8px; }
</style>
