<script>
  import { tick } from "svelte";
  import Key from "@lucide/svelte/icons/key-round";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import { Button } from "$lib/components/ui/button";
  import { storageAccounts } from "./storage-accounts.js";

  let { stage, vault, account, device, onSetup, onConnect } = $props();
  let picking = $state(false);
  let selection = $state("");
  let selectField = $state(null);
  let trigger = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

  async function editStorage() {
    selection = account || storageAccounts(account)[0];
    picking = true;
    await tick();
    selectField?.focus();
  }

  async function cancel() {
    picking = false;
    await tick();
    trigger?.focus();
  }

  function connect(event) {
    event.preventDefault();
    picking = false;
    onConnect(selection);
  }
</script>

<section class="folio" aria-labelledby="vault-identity">
  <div class="index-tab"><Key size={15} aria-hidden="true" /> My keyring</div>
  <article class="document" class:opened={!!vault}>
    <header>
      <div class="doc-meta"><span>This device</span><span role="status">{count} {count === 1 ? "device" : "devices"} linked</span></div>
      <div class="identity">
        <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
        <Lock class="seal" size={27} strokeWidth={1.5} aria-hidden="true"/>
      </div>
      <p class="availability" role="status">
        {#if vault}<Check size={16} aria-hidden="true"/>Available offline here
        {:else}Awaiting device setup{/if}
      </p>
    </header>

    <div class="operation">
      {#if stage === "ready"}
        <p id="device-setup-purpose">Keep passwords on this device. Use your own cloud to bring the same vault to another.</p>
        <Button id="set-up-device" class="action" aria-describedby="device-setup-purpose" onclick={onSetup}>Set up this device</Button>
      {:else}
        <div id="location-cloud" class="storage" tabindex="-1">
          <Cloud size={20} aria-hidden="true" />
          <h2>{account || "Cloud sync"}</h2>
          {#if account && !device && !picking}
            <button class="demo-link" bind:this={trigger} aria-label="Change cloud account" onclick={editStorage}>Change</button>
          {/if}
        </div>
        {#if picking && !device}
          <form onsubmit={connect}>
            <label for="account">Demo storage account</label>
            <select id="account" class="setup-input" bind:this={selectField} bind:value={selection}>
              {#each storageAccounts(account) as choice}<option>{choice}</option>{/each}
            </select>
            <div class="commands">
              <Button type="submit" class="action">Use this account</Button>
              <button type="button" class="demo-link" onclick={cancel}>Cancel</button>
            </div>
          </form>
        {:else if !account}
          <p>Sync an encrypted copy through your cloud so another device can keep it offline.</p>
          <Button bind:ref={trigger} id="connect-storage" class="action" onclick={editStorage}>Connect my cloud storage</Button>
        {:else if !device}
          <p id="handoff" tabindex="-1">Open Nook on your other device and connect this same account to keep a copy there.</p>
          <a class="demo-link" href="#second-device">Try the join flow</a>
        {:else}
          <p><strong>{device}</strong> keeps its own offline copy.</p>
        {/if}
      {/if}
    </div>
  </article>
</section>

<style>
  .folio { max-width: 720px; margin: 0 auto; color: var(--ink); }
  .index-tab { display: flex; gap: 8px; align-items: center; width: fit-content; padding: 9px 27px 9px 17px; background: var(--signal); color: white; clip-path: polygon(0 0,calc(100% - 13px) 0,100% 100%,0 100%); font: .78rem var(--mono); }
  .document { border: 1px solid var(--rule); border-top: 3px solid var(--signal); background: var(--surface); box-shadow: 0 3px 0 -1px #faf9f3, 0 4px 0 -1px var(--rule), 0 8px 20px #253a4c08; }
  header, .operation { padding: clamp(21px, 4vw, 44px); }
  header { padding-bottom: 27px; }
  .doc-meta, .identity, .availability, .storage, .commands { display: flex; align-items: center; gap: 9px; }
  .doc-meta { justify-content: space-between; color: var(--quiet); font: .78rem var(--mono); }
  .identity { justify-content: space-between; margin: 20px 0 8px; }
  h1 { font: 500 clamp(2.45rem, 5.5vw, 4.35rem)/1.05 Georgia, serif; letter-spacing: -.058em; min-width: 0; overflow-wrap: anywhere; }
  .identity :global(.seal) { flex: none; box-sizing: content-box; padding: 10px; color: var(--quiet); border: 1px dashed var(--rule); border-radius: 50%; }
  .opened .identity :global(.seal) { color: var(--signal); background: var(--muted); border: 1px solid var(--signal); }
  .availability { color: var(--quiet); font-size: .88rem; }
  .opened .availability { color: var(--signal); }
  .operation { border-top: 1px solid var(--rule); padding-top: 24px; background: #f8f9f5; }
  .operation p { max-width: 48ch; margin: 0 0 16px; line-height: 1.48; overflow-wrap: anywhere; }
  .operation p:last-child { margin-bottom: 0; }
  .storage { margin-bottom: 12px; color: var(--signal); }
  .storage :global(svg) { flex: none; }
  h2 { font-size: 1.08rem; font-weight: 620; overflow-wrap: anywhere; }
  .storage button { margin-left: auto; }
  form { display: grid; gap: 7px; max-width: 380px; }
  label { font-size: .85rem; font-weight: 560; }
  .commands { gap: 16px; margin-top: 6px; }
  @media (prefers-reduced-motion: no-preference) {
    .opened .operation { animation: unfold .22s ease-out; transform-origin: top; }
    @keyframes unfold { from { opacity: .4; transform: translateY(-5px); } }
  }
</style>
