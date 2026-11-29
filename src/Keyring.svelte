<script>
  import { tick } from "svelte";
  import Cloud from "@lucide/svelte/icons/cloud";
  import FileLock from "@lucide/svelte/icons/file-lock";
  import Pencil from "@lucide/svelte/icons/pencil";
  import Plus from "@lucide/svelte/icons/plus";
  import DeviceKey from "./DeviceKey.svelte";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onSetup, onConnect } = $props();
  let editing = $state(false);
  let field = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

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

<article class="workpiece" aria-labelledby="vault-identity">
  <header><h2>My keyring</h2><span role="status">{count} {count === 1 ? "device" : "devices"} linked</span></header>

  <div class="workmat">
    <div class="assembly" class:empty={!vault} class:pair={!!device}>
      <div class="loop" aria-hidden="true"></div>
      {#if !vault}
        <div class="keys"><DeviceKey name="Set up this device" {onSetup}/></div>
      {:else}
        <ul class="keys" aria-label="Devices with offline copies">
          <li><DeviceKey name="This device"/></li>
          {#if device}<li><DeviceKey name={device} phone/></li>{/if}
        </ul>
      {/if}
    </div>
  </div>

  <section class="dock" id="location-cloud" tabindex="-1" aria-label="Personal cloud storage">
    {#if editing && !device}
      <fieldset bind:this={field}>
        <legend>Choose demo storage</legend>
        {#each storageAccounts(account) as choice}
          <button class="provider" onclick={() => connect(choice)}><Cloud size={18} aria-hidden="true"/>{choice}</button>
        {/each}
        <button class="demo-link" onclick={cancel}>Cancel</button>
      </fieldset>
    {:else}
      <div class="storage">
        <span class="pocket" class:loaded={!!account} aria-hidden="true">
          {#if account}<FileLock class="file" size={22}/>{/if}<Cloud size={40} strokeWidth={1.3}/>
        </span>
        <div class="destination">
          {#if account}
            <strong>{account}</strong><small>Encrypted sync copy</small>
          {:else if vault}
            <button class="add" id="connect-storage" onclick={edit}><Plus size={15} aria-hidden="true"/>Add a device via my cloud</button>
          {:else}
            <span>Your cloud</span>
          {/if}
        </div>
        {#if account && !device}
          <button class="change" id="change-account" aria-label="Change cloud account" title="Change account" onclick={edit}><Pencil size={15} aria-hidden="true"/></button>
        {/if}
      </div>
      {#if account && !device}
        <a id="handoff" class="demo-link" href="#second-device" title="Open the second-device demo">Join on another device</a>
      {/if}
    {/if}
  </section>
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),490px); margin:clamp(20px,5vh,50px) auto; }
  header,.storage,.add,.provider { display:flex; align-items:center; gap:9px; }
  header { justify-content:space-between; padding-bottom:12px; border-bottom:1px solid var(--rule); }
  h2 { font-size:1.2rem; font-weight:600; letter-spacing:-.035em; }
  header span { color:var(--quiet); font-size:.78rem; }
  .workmat { padding:24px 12px 18px; background:radial-gradient(ellipse at center,#2528297a,transparent 70%); }
  .assembly { position:relative; width:100%; padding-top:57px; }
  .loop { position:absolute; width:186px; height:78px; top:0; left:50%; transform:translateX(-50%) rotate(-6deg); border-radius:50%; border:6px solid #a7aba9; border-top-color:#e7e7e3; border-left-color:#686c6d; box-shadow:inset 0 2px 1px #363a3b,0 2px 0 #4e5254,0 3px 5px #0007; }
  .keys { display:flex; position:relative; align-items:start; justify-content:center; gap:16px; }
  .keys li { min-width:0; max-width:45%; }
  .keys::after { content:""; position:absolute; top:6px; left:calc(50% - 3px); width:6px; height:10px; border-radius:5px; background:linear-gradient(90deg,#606565,#edefed,#878b8c); pointer-events:none; }
  .assembly.empty .keys::after { display:none; }
  .pair .keys { display:grid; grid-template-columns:repeat(2,minmax(0,105px)); }
  .pair .keys li { max-width:100%; }
  .pair .keys::after { display:none; }
  .pair li { position:relative; }
  .pair li::after { content:""; position:absolute; left:calc(50% - 3px); top:0; width:6px; height:16px; border-radius:6px; background:linear-gradient(90deg,#686c6d,#e6e8e7,#858989); }
  .dock { padding:12px 0; border-block:1px solid var(--rule); }
  .storage { min-height:44px; }
  .pocket { display:grid; place-items:center; position:relative; flex:none; width:54px; color:#8e9595; }
  .pocket.loaded { color:var(--signal); }
  .pocket :global(.file) { position:absolute; top:-3px; left:15px; background:var(--canvas); border-radius:2px; }
  .destination { min-width:0; overflow-wrap:anywhere; font-size:.92rem; }
  .destination small { display:block; color:var(--quiet); font-size:.78rem; }
  .change { margin-left:auto; padding:12px; }
  .add,.provider { min-height:44px; text-align:left; color:var(--signal); font-weight:550; }
  .dock > a { display:inline-block; margin:6px 0 2px 63px; }
  legend { font-size:.85rem; margin-bottom:4px; }
  .provider { width:100%; border-bottom:1px solid var(--rule); }
  fieldset .demo-link { margin-top:9px; }
  @media(prefers-reduced-motion:no-preference) {
    .pocket :global(.file) { animation:receive .3s ease-out; }
    @keyframes receive { from { opacity:0; transform:translateY(-10px); } }
  }
</style>
