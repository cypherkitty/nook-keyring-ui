<script>
  import { tick } from "svelte";
  import Key from "@lucide/svelte/icons/key-round";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Cloud from "@lucide/svelte/icons/cloud";
  import { Button } from "$lib/components/ui/button";
  import { storageAccounts } from "./storage-accounts.js";

  let { stage, vault, account, device, onSetup, onConnect } = $props();
  let picking = $state(false);
  let selection = $state("");
  let selectField = $state(null);
  let trigger = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) picking = false;
  });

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
      <div class="identity">
        <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
        <Lock class="seal" size={27} strokeWidth={1.5} aria-hidden="true"/>
      </div>
      <div class="progress-line" role="status" aria-atomic="true">
        <span class="copy-count" aria-hidden="true"><i class:filled={count >= 1}></i><i class:filled={count === 2}></i></span>
        {#if device}
          <span>Available offline on 2 devices</span>
        {:else}
          <span>{vault ? "Available offline on this device" : "Awaiting device setup"}</span>
          <span class="count">{count === 1 ? "1 device linked" : "0 devices linked"}</span>
        {/if}
      </div>
    </header>

    <div class="operation">
      {#if stage === "ready"}
        <p id="device-setup-purpose">Keep passwords on this device. Use your own cloud to bring the same vault to another.</p>
        <Button id="set-up-device" class="action" aria-describedby="device-setup-purpose" onclick={onSetup}>Set up this device</Button>
      {:else if device}
        <div class="sync-detail" id="location-cloud" tabindex="-1">
          <Cloud size={17} aria-hidden="true" /><span>This device and <strong>{device}</strong> sync through <strong>{account}</strong>.</span>
        </div>
      {:else}
        {#if picking}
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
          <Button bind:ref={trigger} id="connect-storage" class="action" aria-describedby="sync-purpose" onclick={editStorage}>Connect my cloud storage</Button>
          <p class="hint" id="sync-purpose">Let another device get its own encrypted copy.</p>
        {:else}
          <p id="handoff" tabindex="-1">On your other device, open Nook and connect <strong>{account}</strong> to keep a copy offline.</p>
          <div class="commands" id="location-cloud" tabindex="-1">
            <a class="demo-link" href="#second-device">Try the join flow</a>
            <button class="demo-link secondary" bind:this={trigger} aria-label="Change cloud account" onclick={editStorage}>Change account</button>
          </div>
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
  .identity, .progress-line, .sync-detail, .commands { display: flex; align-items: center; gap: 9px; }
  .identity { justify-content: space-between; margin: 0 0 14px; }
  h1 { font: 500 clamp(2.45rem, 5.5vw, 4.35rem)/1.05 Georgia, serif; letter-spacing: -.058em; min-width: 0; overflow-wrap: anywhere; }
  .identity :global(.seal) { flex: none; box-sizing: content-box; padding: 10px; color: var(--quiet); border: 1px dashed var(--rule); border-radius: 50%; }
  .opened .identity :global(.seal) { color: var(--signal); background: var(--muted); border: 1px solid var(--signal); }
  .progress-line { flex-wrap: wrap; column-gap: 8px; row-gap: 4px; font-size: .88rem; color: var(--quiet); }
  .opened .progress-line { color: var(--signal); }
  .copy-count { display: inline-flex; gap: 2px; }
  .copy-count i { width: 9px; height: 6px; border: 1px solid currentColor; border-radius: 1px; }
  .copy-count .filled { background: currentColor; }
  .count { color: var(--quiet); }
  .count::before { content: "·"; margin-right: 8px; }
  .operation { border-top: 1px solid var(--rule); padding-top: 24px; background: #f8f9f5; }
  .operation p { max-width: 48ch; margin: 0 0 16px; line-height: 1.48; overflow-wrap: anywhere; }
  .operation p:last-child { margin-bottom: 0; }
  .operation .hint { margin: 9px 0 0; color: var(--quiet); font-size: .92rem; }
  .sync-detail { font-size: .92rem; color: var(--quiet); overflow-wrap: anywhere; }
  .sync-detail :global(svg) { flex: none; }
  .secondary { color: var(--quiet); }
  form { display: grid; gap: 7px; max-width: 380px; }
  label { font-size: .85rem; font-weight: 560; }
  .commands { flex-wrap: wrap; gap: 16px; margin-top: 6px; }
  @media (max-width: 430px) {
    .progress-line { display: grid; grid-template-columns: auto 1fr; }
    .count { grid-column: 2; font-size: .8rem; }
    .count::before { content: none; }
  }
  @media (prefers-reduced-motion: no-preference) {
    .opened .operation { animation: unfold .22s ease-out; transform-origin: top; }
    @keyframes unfold { from { opacity: .4; transform: translateY(-5px); } }
  }
</style>
