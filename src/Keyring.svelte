<script>
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Key from "@lucide/svelte/icons/key-round";
  import Plus from "@lucide/svelte/icons/plus";
  import Check from "@lucide/svelte/icons/check";
  import { Button } from "$lib/components/ui/button";
  import * as Dialog from "$lib/components/ui/dialog";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onSetup, onConnect } = $props();
  let open = $state(false);
  let selection = $state("");
  let saved = false;
  let opener;
  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) open = false;
  });

  function addDevice(event) {
    opener = event.currentTarget;
    saved = false;
    selection = account || storageAccounts(account)[0];
    open = true;
  }

  function connect(event) {
    event.preventDefault();
    saved = true;
    onConnect(selection);
    open = false;
  }

  function returnFocus(event) {
    event.preventDefault();
    const target = saved ? document.getElementById("handoff") : opener;
    (target?.isConnected ? target : document.getElementById("vault-identity"))?.focus();
  }
</script>

<article class="access" aria-labelledby="vault-identity">
  <div class="path"><Key size={15} aria-hidden="true"/> My keyring</div>
  <header>
    <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
    {#if vault && !account}
      <Button class="action" id="connect-storage" onclick={addDevice}><Plus size={16} aria-hidden="true"/>Add a device</Button>
    {/if}
  </header>

  <div class="list-title">
    <h2>Devices with offline access</h2>
    <span role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
  </div>
  {#if !vault}
    <div class="setup">
      <div class="device-symbol empty"><Laptop size={29} strokeWidth={1.5} aria-hidden="true"/></div>
      <div class="setup-copy">
        <h3>Start on this device</h3>
        <p id="device-setup-purpose">Keep your passwords here, even offline. Your own cloud can bring the vault to another device.</p>
        <Button class="action" id="set-up-device" aria-describedby="device-setup-purpose" onclick={onSetup}>Set up this device</Button>
      </div>
    </div>
  {:else}
    <ul aria-label="Devices with offline copies">
      <li>
        <span class="device-symbol"><Laptop size={23} aria-hidden="true"/></span>
        <strong>This device</strong><span class="offline"><Check size={14} aria-hidden="true"/>Offline copy</span>
      </li>
      {#if device}
        <li>
          <span class="device-symbol"><Phone size={21} aria-hidden="true"/></span>
          <strong>{device}</strong><span class="offline"><Check size={14} aria-hidden="true"/>Offline copy</span>
        </li>
      {/if}
    </ul>
    {#if account}
      <footer id="location-cloud" tabindex="-1">
        <div class="cloud"><Cloud size={18} aria-hidden="true"/><span>Encrypted sync · <strong>{account}</strong></span>
          {#if !device}<button class="demo-link" aria-label="Change cloud account" onclick={addDevice}>Change</button>{/if}
        </div>
        {#if !device}
          <p id="handoff" tabindex="-1">On your other device, open Nook and connect <strong>{account}</strong> to get its offline copy.</p>
          <a class="demo-link" href="#second-device">Try the join flow</a>
        {/if}
      </footer>
    {/if}
  {/if}
</article>

<Dialog.Root bind:open>
  <Dialog.Content class="setup-dialog" showCloseButton={false} onCloseAutoFocus={returnFocus}>
    <Dialog.Header class="dialog-heading">
      <Dialog.Title class="dialog-title">{account ? "Change cloud account" : "Add a device"}</Dialog.Title>
      <Dialog.Description class="dialog-description">Connect the cloud account your other device will use to find <strong>{vault}</strong>.</Dialog.Description>
    </Dialog.Header>
    <form class="dialog-form" onsubmit={connect}>
      <div class="field">
        <label for="account">Demo storage account</label>
        <select class="setup-input" id="account" bind:value={selection}>
          {#each storageAccounts(account) as choice}<option>{choice}</option>{/each}
        </select>
      </div>
      <div class="dialog-actions">
        <Button class="cancel-action" type="button" onclick={() => open = false}>Cancel</Button>
        <Button class="action" type="submit">Connect my cloud storage</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

<style>
  .access { max-width: 790px; margin-inline: auto; }
  .path, header, .list-title, .setup, .device-symbol, li, .offline, .cloud { display: flex; align-items: center; }
  .path { gap: 8px; font-size: .84rem; color: var(--quiet); }
  .path :global(svg) { color: var(--signal); }
  header { justify-content: space-between; flex-wrap: wrap; gap: 12px; margin: 13px 0 clamp(26px,5vw,45px); }
  h1 { font-size: clamp(2rem,4vw,3rem); font-weight: 610; letter-spacing: -.055em; line-height: 1.14; overflow-wrap:anywhere; min-width:0; }
  .list-title { gap: 8px; justify-content: space-between; padding-bottom: 12px; border-bottom: 1px solid var(--rule); flex-wrap: wrap; }
  h2 { font-size: 1rem; font-weight: 600; }
  .list-title span { font: .73rem var(--mono); color: var(--quiet); }
  .setup { align-items: flex-start; gap: clamp(14px,3vw,23px); padding: 28px 0; }
  .device-symbol { flex:none; justify-content:center; width: 42px; height: 42px; border-radius: 9px; background: var(--muted); color: var(--signal); }
  .device-symbol.empty { width: 54px; height: 54px; border: 1px dashed var(--input); background: transparent; color: var(--quiet); }
  h3 { font-size: 1.28rem; font-weight: 570; letter-spacing: -.03em; }
  p { line-height: 1.5; color: var(--quiet); overflow-wrap:anywhere; }
  .setup p { max-width: 42ch; margin: 5px 0 18px; }
  li { gap: 13px; padding: 15px 0; border-bottom:1px solid var(--rule); }
  li strong { min-width:0; overflow-wrap:anywhere; }
  .offline { margin-left:auto; gap:5px; font-size:.82rem; color:#a0dabb; flex:none; }
  footer { padding: 17px 0; }
  .cloud { gap:8px; flex-wrap:wrap; color: var(--quiet); font-size:.87rem; overflow-wrap:anywhere; }
  .cloud strong { color: var(--ink); }
  .cloud button { margin-left:auto; }
  footer p { max-width:53ch; margin:12px 0 7px; }
  @media(max-width:480px) {
    .device-symbol.empty { width:40px; height:40px; }
    .setup { gap:12px; }
    header :global(.action) { font-size:.84rem; }
  }
  @media(prefers-reduced-motion:no-preference) {
    li { animation: join .22s ease-out; }
    @keyframes join { from { opacity:.4; transform:translateY(4px); } }
  }
</style>
