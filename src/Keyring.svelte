<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Check from "@lucide/svelte/icons/check";
  import Chevron from "@lucide/svelte/icons/chevron-right";

  let { stage, vault, account, device, onEdit, children } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="keyring" aria-labelledby="vault-identity">
  <header class="identity">
    <div class="title-line"><Lock size={16} aria-hidden="true" /><span>My keyring</span><Chevron size={14} aria-hidden="true" /><h1 id="vault-identity" tabindex="-1">{vault || "New vault"}</h1></div>
  </header>

  <div class="inventory">
    <header class="inventory-head">
      <h2>Devices &amp; sync</h2>
      <div class="membership" role="status">
        <span class="meter" aria-hidden="true"><i class:filled={!!vault}></i><i class:filled={!!device}></i></span>
        {count} {count === 1 ? "device" : "devices"} linked
      </div>
    </header>
    <section class="slot" class:active={!vault} class:saved={!!vault}>
      <div class="summary">
        <span class="icon"><Laptop aria-hidden="true" />{#if vault}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h3>This device</h3><p>{vault ? "Encrypted local copy" : "Create a vault to open passwords offline."}</p></div>
      </div>
      <span class="state">{vault ? "Available offline" : "Step 1 of 2"}</span>
      {#if !vault}<div class="entry">{@render children()}</div>{/if}
    </section>

    <section class="slot" class:active={stage === "local"} class:saved={!!account}>
      <div class="summary">
        <span class="icon"><Cloud aria-hidden="true" />{#if account}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h3 id="location-cloud" tabindex="-1">Your cloud account</h3>
          <p>{account ? "Encrypted sync copy · " + account : stage === "local" ? "Connect storage to sync an encrypted copy." : "Sync an encrypted copy between your devices."}</p>
        </div>
      </div>
      <span class="state">{account ? "Connected" : vault ? "Step 2 of 2" : "Not connected"}</span>
      {#if stage === "local"}<div class="entry">{@render children()}</div>{/if}
    </section>

    <section class="slot" class:active={stage === "cloud"} class:saved={!!device}>
      <div class="summary">
        <span class="icon"><Phone aria-hidden="true" />{#if device}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h3 id="location-device" tabindex="-1">{device || "Second device"}</h3>
          <p>{device ? "Offline copy from your cloud" : stage === "cloud" ? "Get its own offline copy." : "Link for access if you lose this device."}</p>
        </div>
      </div>
      <span class="state">{device ? "Available offline" : account ? "Step 2 of 2" : "Not linked"}</span>
      {#if stage === "cloud"}
        <div class="entry">
          <p><span id="join-account">On that device, use {account}.</span><button class="edit" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change</button></p>
          {@render children()}
        </div>
      {/if}
    </section>
  </div>
</section>

<style>
  .keyring { max-width: 960px; margin-inline: auto; }
  .identity { border-bottom: 1px solid #373a39; padding: 0 0 18px; }
  .title-line, .membership, .summary { display: flex; align-items: center; }
  .title-line { gap: 10px; color: var(--quiet); font: .84rem var(--mono); }
  .title-line span, .title-line :global(svg) { flex: none; }
  .title-line :global(svg:first-child) { color: var(--warm); }
  h1 { color: var(--ink); font: 560 .96rem/1.4 var(--sans); margin: 0; overflow-wrap: anywhere; }
  .inventory-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-block: 23px 17px; }
  h2 { font: 570 clamp(1.45rem, 2.4vw, 1.85rem)/1.1 var(--sans); letter-spacing: -.045em; margin: 0; }
  .membership { gap: 8px; font: .75rem var(--mono); color: var(--quiet); }
  .meter { display: flex; gap: 3px; }
  .meter i { width: 10px; height: 7px; border: 1px solid #73746e; }
  .meter .filled { background: var(--warm); border-color: var(--warm); }
  .slot { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; column-gap: 18px; padding: 17px 22px; background: #191b1b; border: 1px solid #383b3a; }
  .slot + .slot { border-top: 0; }
  .slot.active { background: #222322; box-shadow: inset 3px 0 var(--signal); }
  .summary { gap: 12px; min-width: 0; }
  .summary > div { min-width: 0; }
  .icon { position: relative; display: grid; place-items: center; flex: none; width: 32px; height: 36px; color: #9b9e9b; }
  .active .icon, .saved .icon { color: var(--warm); }
  .icon :global(.mark) { position: absolute; right: -2px; bottom: 0; color: #111f16; background: #acd9b9; }
  h3 { margin: 0; font: 590 1rem/1.3 var(--sans); overflow-wrap: anywhere; }
  .summary p, .entry p { margin: 4px 0 0; color: var(--quiet); font-size: .86rem; overflow-wrap: anywhere; }
  .state { color: #a9aea9; text-align: right; font: .75rem/1.4 var(--mono); }
  .active .state { color: var(--warm); }
  .saved .state { color: #aad4b5; }
  .entry { grid-column: 1 / -1; margin: 17px 0 1px 44px; max-width: 490px; }
  .entry p { margin: 0 0 10px; }
  .edit { color: var(--warm); font-size: .8rem; text-decoration: underline; text-underline-offset: 3px; margin-left: 7px; padding-block: 3px; }
  @media (max-width: 550px) {
    .slot { padding: 14px 12px; gap: 4px 8px; }
    .summary { gap: 8px; }
    .state { font-size: .65rem; }
    .entry { margin: 12px 0 2px; }
    .inventory-head { padding-block: 18px 14px; }
  }
</style>
