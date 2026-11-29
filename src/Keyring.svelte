<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Check from "@lucide/svelte/icons/check";

  let { stage, vault, account, device, onEdit, children } = $props();
  const artwork = { ready: "ready", local: "local-vault", cloud: "cloud-copy", linked: "vault-ring" };
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="keyring" aria-labelledby="vault-identity">
  <div class="identity">
    <div class="nameplate">
      <span class="keyring-label"><Lock size={14} aria-hidden="true" /> My keyring</span>
      <h1 id="vault-identity" tabindex="-1">{vault || "New vault"}</h1>
    </div>
    {#key stage}
      <img src={import.meta.env.BASE_URL + "keyring/" + artwork[stage] + ".webp"} alt="" width="800" height="600" />
    {/key}
    <div class="membership" role="status">
      <span class="meter" aria-hidden="true"><i class:filled={!!vault}></i><i class:filled={!!device}></i></span>
      {count} {count === 1 ? "device" : "devices"} linked
    </div>
  </div>

  <div class="inventory">
    <section class="slot" class:active={!vault} class:saved={!!vault}>
      {#if !vault}<p class="step-label">1 of 2 · Create vault</p>{/if}
      <div class="summary">
        <span class="icon"><Laptop aria-hidden="true" />{#if vault}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h2>This device</h2><p>{vault ? "Encrypted copy · Available offline" : "Create a vault to open passwords offline."}</p></div>
      </div>
      {#if !vault}<div class="entry">{@render children()}</div>{/if}
    </section>

    <section class="slot" class:active={stage === "local"} class:saved={!!account}>
      {#if stage === "local"}<p class="step-label">2 of 2 · Link another device</p>{/if}
      <div class="summary">
        <span class="icon"><Cloud aria-hidden="true" />{#if account}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h2 id="location-cloud" tabindex="-1">Your cloud account</h2>
          <p>{account ? "Encrypted sync copy · " + account : stage === "local" ? "Connect storage to sync an encrypted copy." : "Encrypted sync once connected"}</p>
        </div>
      </div>
      {#if stage === "local"}<div class="entry">{@render children()}</div>{/if}
    </section>

    <section class="slot" class:active={stage === "cloud"} class:saved={!!device}>
      {#if stage === "cloud"}<p class="step-label">2 of 2 · Link another device</p>{/if}
      <div class="summary">
        <span class="icon"><Phone aria-hidden="true" />{#if device}<Check class="mark" size={11} aria-hidden="true" />{/if}</span>
        <div><h2 id="location-device" tabindex="-1">{device || "Second device"}</h2>
          <p>{device ? "Offline copy from your cloud" : stage === "cloud" ? "Get its own offline copy." : "Link for access if you lose this device."}</p>
        </div>
      </div>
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
  .keyring { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); border: 1px solid #3e4140; background: #1c1e1e; }
  .identity { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: space-between; background: #121213; min-width: 0; }
  .nameplate { padding: clamp(24px, 3vw, 40px) clamp(22px, 3.4vw, 44px) 0; }
  .keyring-label { display: inline-flex; align-items: center; gap: 8px; color: var(--warm); font: .8rem var(--mono); }
  h1 { margin: 12px 0 0; font: 560 clamp(2rem, 3.4vw, 3rem)/1.06 var(--sans); letter-spacing: -.052em; overflow-wrap: anywhere; }
  .identity img { width: min(92%, 440px); height: auto; aspect-ratio: 4/3; object-fit: contain; align-self: center; margin-block: 0 8px; mask-image: radial-gradient(ellipse 63% 65%, black 56%, transparent 91%); }
  .inventory { display: grid; align-content: center; border-left: 1px solid #353736; padding: clamp(20px, 3.2vw, 40px); }
  .slot { padding: 18px 0; border-top: 1px solid #3e4140; min-width: 0; }
  .slot:first-child { border: 0; padding-top: 0; }
  .slot:last-child { padding-bottom: 0; }
  .summary { display: flex; align-items: center; gap: 12px; }
  .icon { position: relative; display: grid; place-items: center; flex: none; width: 40px; height: 40px; color: #a6aaa6; border: 1px dashed #5b5f5b; }
  .active .icon { color: var(--warm); border: 1px solid #986342; background: #30271f; }
  .saved .icon { color: var(--warm); border: 1px solid #6a4b38; background: #30271f; }
  .icon :global(.mark) { position: absolute; right: -4px; bottom: -3px; background: #b1debd; color: #142d20; padding: 2px; box-sizing: content-box; }
  h2 { margin: 0; font: 580 clamp(1rem, 1.6vw, 1.25rem)/1.2 var(--sans); letter-spacing: -.025em; overflow-wrap: anywhere; }
  .summary p { margin: 4px 0 0; font-size: .86rem; color: var(--quiet); overflow-wrap: anywhere; }
  .slot:not(.active):not(.saved) h2 { color: #c4c7c2; }
  .slot.active .summary p { color: var(--warm); }
  .entry { margin: 14px 0 0 52px; }
  .entry p { margin: 0 0 10px; color: var(--quiet); font-size: .85rem; overflow-wrap: anywhere; }
  .edit { color: var(--warm); font-size: .78rem; text-decoration: underline; text-underline-offset: 3px; margin-left: 7px; padding-block: 3px; }
  .membership { display: flex; align-items: center; gap: 8px; padding: 0 clamp(22px, 3.4vw, 44px) 24px; font: .8rem var(--mono); color: var(--quiet); }
  .meter { display: flex; gap: 3px; }
  .meter i { height: 8px; width: 12px; border: 1px solid #656560; }
  .meter .filled { border-color: var(--signal); background: var(--signal); }
  .step-label { margin: 0 0 12px; color: var(--warm); font: .76rem var(--mono); }
  @media (prefers-reduced-motion: no-preference) {
    .identity img, .icon :global(.mark) { animation: appear .35s ease-out; }
    @keyframes appear { from { opacity: .4; transform: translateY(3px); } }
  }
  @media (max-width: 820px) {
    .keyring { grid-template-columns: 1fr; }
    .identity { display: grid; grid-template-columns: minmax(0, 1fr) 35%; align-items: center; padding: 20px; }
    .nameplate { padding: 0; }
    .identity img { width: min(100%, 176px); justify-self: end; margin: 0; }
    .membership { padding: 4px 0 0; grid-column: 1; }
    .identity img { grid-column: 2; grid-row: 1 / 3; }
    .entry { margin-left: 0; }
    .inventory { border-left: 0; border-top: 1px solid #383b38; padding: 20px; }
  }
</style>
