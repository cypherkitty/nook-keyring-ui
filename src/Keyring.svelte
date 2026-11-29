<script>
  import { onMount, tick } from "svelte";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Check from "@lucide/svelte/icons/check";
  import Key from "@lucide/svelte/icons/key-round";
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
  <header class="filebar">
    <Key size={16} aria-hidden="true"/><span>My keyring</span><span aria-hidden="true">/</span>
    <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
  </header>

  <div class="session">
    <div class="output" aria-live="polite" aria-relevant="additions text">
      <h2>Devices with offline access</h2>
      {#if !vault}
        <p class="empty"><Laptop size={19} aria-hidden="true"/>This device <span>Awaiting setup</span></p>
      {:else}
        <ul aria-label="Keyring members">
          <li><Check class="done" size={17} aria-hidden="true"/><Laptop size={18} aria-hidden="true"/><strong>This device</strong><span>Offline copy</span></li>
          {#if device}
            <li><Check class="done" size={17} aria-hidden="true"/><Phone size={18} aria-hidden="true"/><strong>{device}</strong><span>Offline copy</span></li>
          {/if}
        </ul>
      {/if}
    </div>

    {#if !device}
      <div class="prompt-line">
        <Prompt class="prompt" size={29} aria-hidden="true"/>
        {#if !vault}
          <button id="set-up-device" class="command" onclick={onSetup}>Set up this device <Return aria-hidden="true"/></button>
        {:else if editing}
          <fieldset bind:this={field}>
            <legend>Connect my cloud storage</legend>
            <p class="account-label">Demo storage account</p>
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
          <div>
            <p id="handoff" tabindex="-1">Open Nook on your other device.<br/>Connect <strong>{account}</strong>.</p>
            <a class="demo-link" href="#second-device">Try the join flow</a>
          </div>
        {/if}
      </div>
    {/if}
  </div>

  <footer>
    <span role="status" class="members">{count} {count === 1 ? "device" : "devices"} linked</span>
    <div class="cloud" id="location-cloud" tabindex="-1">
      <Cloud size={16} aria-hidden="true"/>
      <span>{account ? "Encrypted sync · " + account : "Cloud disconnected"}</span>
      {#if account && !device && !editing}
        <button class="demo-link" id="change-account" aria-label="Change cloud account" onclick={edit}>Change</button>
      {/if}
    </div>
  </footer>
</article>

<style>
  .console { display:flex; flex-direction:column; min-height:calc(100svh - 61px); font-family:var(--mono); }
  .filebar, footer { display:flex; align-items:center; gap:13px; padding:14px var(--gutter); }
  .filebar { border-bottom:1px solid var(--rule); background:var(--surface); font-size:.82rem; color:var(--quiet); }
  .filebar :global(svg) { flex:none; color:var(--signal); }
  h1 { font:inherit; color:var(--ink); overflow-wrap:anywhere; min-width:0; }
  .session { flex:1; display:flex; flex-direction:column; justify-content:center; padding:clamp(28px,7vh,64px) var(--gutter); }
  h2 { text-transform:uppercase; color:var(--quiet); font: .74rem/1.5 var(--mono); letter-spacing:.09em; margin-bottom:14px; }
  .empty, li { display:flex; align-items:center; gap:10px; margin:0; flex-wrap:wrap; font-size:clamp(.9rem,2vw,1.1rem); min-height:36px; }
  .empty span, li span { color:var(--quiet); font-size:.82rem; }
  li strong { font-weight:400; overflow-wrap:anywhere; min-width:0; }
  li :global(.done) { color:var(--success); }
  .prompt-line { display:flex; gap:clamp(8px,2vw,20px); align-items:flex-start; margin-top:26px; border-block:1px solid var(--rule); padding:20px 0; }
  .prompt-line :global(.prompt) { flex:none; margin-top:9px; color:var(--signal); }
  .command { display:inline-flex; align-items:center; justify-content:space-between; text-align:left; gap:18px; font:500 clamp(1.35rem,3.2vw,2.75rem)/1.2 var(--mono); letter-spacing:-.06em; color:var(--signal); padding:4px 8px 5px 0; }
  .command :global(svg) { flex:none; width:34px; height:27px; padding:5px; border:1px solid #647669; border-radius:4px; }
  .command:hover { color:var(--ink); }
  .command:hover :global(svg) { background:var(--signal); color:var(--canvas); }
  fieldset { min-width:0; width:min(100%,400px); }
  legend { font:500 clamp(1.15rem,2.4vw,1.8rem)/1.4 var(--mono); letter-spacing:-.05em; }
  .prompt-line .account-label { font-size:.78rem; color:var(--quiet); margin:12px 0 5px; }
  .provider { width:100%; display:flex; align-items:center; gap:10px; padding:12px 8px; text-align:left; overflow-wrap:anywhere; border-top:1px solid var(--rule); color:var(--signal); }
  .provider :global(svg) { flex:none; }
  .provider :global(svg:last-child) { margin-left:auto; }
  .provider:hover, .provider:focus-visible { background:var(--muted); }
  fieldset .demo-link { margin-top:8px; }
  .cloud { display:flex; align-items:center; flex-wrap:wrap; }
  .prompt-line p { font-size:clamp(.98rem,2vw,1.3rem); line-height:1.5; margin:3px 0 9px; overflow-wrap:anywhere; }
  footer { background:var(--surface); border-top:1px solid var(--rule); flex-wrap:wrap; justify-content:space-between; color:var(--quiet); font-size:.75rem; }
  .cloud { overflow-wrap:anywhere; min-width:0; gap:7px; }
  @media(max-width:460px) {
    .console { min-height:calc(100svh - 47px); }
    .filebar { gap:8px; }
    .command { min-height:44px; }
    .session { padding-block:32px; }
  }
</style>
