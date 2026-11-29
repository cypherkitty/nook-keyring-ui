<script>
  import { tick } from "svelte";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Key from "@lucide/svelte/icons/key-round";
  import Plus from "@lucide/svelte/icons/plus";
  import Check from "@lucide/svelte/icons/check";
  import Arrow from "@lucide/svelte/icons/arrow-right";
  import { Button } from "$lib/components/ui/button";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onSetup, onConnect } = $props();
  let editing = $state(false);
  let selection = $state("");
  let field = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) editing = false;
  });

  async function edit() {
    selection = account || storageAccounts(account)[0];
    editing = true;
    await tick();
    field?.focus();
  }

  async function cancel() {
    editing = false;
    await tick();
    document.getElementById(account ? "change-account" : "connect-storage")?.focus();
  }

  function connect(event) {
    event.preventDefault();
    editing = false;
    onConnect(selection);
  }
</script>

<article class="credential" aria-labelledby="vault-identity">
  <header class="binding">
    <div class="ring-label"><Key size={17} aria-hidden="true"/> My keyring</div>
    <div class="identity">
      <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
      <div class="membership" role="status">
        <i class:live={!!vault} aria-hidden="true"></i><i class:live={!!device} aria-hidden="true"></i>
        {count} {count === 1 ? "device" : "devices"} linked
      </div>
    </div>
  </header>

  <section class="access" aria-labelledby="access-title">
    <h2 id="access-title">Devices with offline access</h2>
    {#if !vault}
      <button class="device-entry activate" id="set-up-device" onclick={onSetup}>
        <Laptop size={23} aria-hidden="true"/><span>Set up this device</span><Arrow size={19} aria-hidden="true"/>
      </button>
    {:else}
      <ul aria-labelledby="access-title">
        <li class="device-entry">
          <Laptop size={23} aria-hidden="true"/><strong>This device</strong>
          <span class="offline"><Check size={14} aria-hidden="true"/>Offline copy</span>
        </li>
        {#if device}
          <li class="device-entry">
            <Phone size={23} aria-hidden="true"/><strong>{device}</strong>
            <span class="offline"><Check size={14} aria-hidden="true"/>Offline copy</span>
          </li>
        {/if}
      </ul>
      <div class="sync" id="location-cloud" tabindex="-1">
        {#if editing && !device}
          <form onsubmit={connect}>
            <label for="account"><Cloud size={16} aria-hidden="true"/>Demo storage account</label>
            <select class="setup-input" id="account" bind:this={field} bind:value={selection}>
              {#each storageAccounts(account) as choice}<option>{choice}</option>{/each}
            </select>
            <div class="commands">
              <Button class="action" type="submit">Connect my cloud storage</Button>
              <button class="demo-link" type="button" onclick={cancel}>Cancel</button>
            </div>
          </form>
        {:else if !account}
          <button class="add" id="connect-storage" onclick={edit}><Plus size={16} aria-hidden="true"/>Add a device via my cloud</button>
        {:else}
          <div class="account"><Cloud size={17} aria-hidden="true"/><span>Encrypted sync · <strong>{account}</strong></span>
            {#if !device}<button class="demo-link" id="change-account" aria-label="Change cloud account" onclick={edit}>Change</button>{/if}
          </div>
          {#if !device}
            <p id="handoff" tabindex="-1">On your other device, connect <strong>{account}</strong>.</p>
            <a class="demo-link" href="#second-device">Try the join flow</a>
          {/if}
        {/if}
      </div>
    {/if}
  </section>
</article>

<style>
  .credential { display:grid; grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr); width:min(100%,790px); margin:auto; overflow:hidden; border:1px solid #c4cbd8; border-radius:16px; background:var(--surface); box-shadow:0 14px 38px -24px #18295568; }
  .binding { position:relative; isolation:isolate; display:flex; flex-direction:column; justify-content:space-between; gap:42px; min-height:258px; padding:clamp(22px,3.2vw,37px); background:#24369a; color:#fff; }
  .binding::before { content:""; position:absolute; z-index:-1; inset:0; background:repeating-radial-gradient(ellipse at 120% -15%,transparent 0 11px,#a8b9ff33 12px 13px,transparent 14px 21px); mask-image:linear-gradient(225deg,black,transparent 66%); }
  .ring-label,.membership,.offline,.add,.commands,.account,label { display:flex; align-items:center; gap:8px; }
  .ring-label { color:#e3e8ff; font-size:.84rem; }
  h1 { font-size:clamp(2.1rem,3.7vw,3.4rem); font-weight:530; line-height:1.02; letter-spacing:-.06em; overflow-wrap:anywhere; }
  .membership { font: .74rem var(--mono); margin-top:15px; color:#e0e6ff; gap:3px; }
  .membership i { width:7px; height:10px; border:1px solid #acb8e8; border-radius:2px; }
  .membership i:last-of-type { margin-right:5px; }
  .membership .live { background:#c9f9b6; border-color:#c9f9b6; }
  .access { align-self:center; min-width:0; padding:clamp(19px,3.1vw,34px); }
  h2 { margin-bottom:13px; font-weight:590; font-size:1.05rem; letter-spacing:-.025em; }
  .device-entry { display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:12px; width:100%; min-width:0; min-height:62px; padding:11px 14px; border:1px solid #b9cec1; border-radius:8px; background:#eef5ef; overflow-wrap:anywhere; }
  .device-entry > :global(svg) { color:#316249; }
  li + li { margin-top:6px; }
  .activate { background:#eff2ff; color:var(--signal); border:1px dashed #8192cd; font-weight:610; text-align:left; }
  .activate > :global(svg) { color:inherit; }
  .activate:hover { background:#e0e7ff; border-style:solid; }
  .offline { color:#30614a; font-size:.78rem; gap:3px; }
  .sync { margin-top:15px; }
  .add { min-height:40px; color:var(--signal); font-weight:580; font-size:.9rem; }
  .add:hover { text-decoration:underline; }
  form { display:grid; gap:8px; }
  label,.account { font-size:.85rem; }
  .commands,.account { flex-wrap:wrap; }
  .account span { min-width:0; overflow-wrap:anywhere; }
  .account button { margin-left:auto; }
  p { color:var(--quiet); font-size:.92rem; line-height:1.45; margin:12px 0 4px; overflow-wrap:anywhere; }
  @media(max-width:680px) {
    .credential { grid-template-columns:minmax(0,1fr); max-width:460px; }
    .binding { min-height:150px; gap:24px; }
    .access { align-self:stretch; }
  }
  @media(max-width:400px) {
    li.device-entry { grid-template-columns:auto 1fr; gap:2px 11px; }
    li.device-entry > :global(svg) { grid-row:span 2; }
    .offline { grid-column:2; }
  }
  @media(prefers-reduced-motion:no-preference) {
    li.device-entry { animation:confirm .22s ease-out; }
    @keyframes confirm { from { background:#d9eaca; transform:translateY(2px); } }
  }
</style>
