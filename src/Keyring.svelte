<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Key from "@lucide/svelte/icons/key-round";
  import Check from "@lucide/svelte/icons/check";

  let { stage, vault, account, device, onEdit, children } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

{#snippet copy(saved, description)}
  <div class="copy" class:stored={saved}>
    <span class="file" aria-hidden="true"><Lock size={18} /></span>
    <div>
      <strong>{vault || "Offline vault copy"}</strong>
      <small>{description}</small>
    </div>
    {#if saved}<Check class="check" size={17} aria-label="Saved" />{/if}
  </div>
{/snippet}

<section class="keyring" aria-labelledby="vault-identity">
  <div class="tab"><Key size={15} aria-hidden="true" /> My keyring</div>
  <div class="case">
    <header class="identity">
      <h1 id="vault-identity" tabindex="-1">{vault || "New keyring"}</h1>
      <div class="membership" role="status">
        <span class="meter" aria-hidden="true"><Laptop class={vault ? "joined" : ""} size={18} /><Phone class={device ? "joined" : ""} size={15} /></span>
        {count} {count === 1 ? "device" : "devices"} linked
      </div>
    </header>

    <div class="devices">
      <section class="member" class:current={!vault}>
        <h2><Laptop aria-hidden="true" /> This device{#if !vault}<span class="step">1 of 2</span>{/if}</h2>
        {#if vault}
          {@render copy(true, "Encrypted · Available offline")}
        {:else}
          <p class="purpose" id="device-setup-purpose">This device generates its keys. Nook creates the keyring and an offline vault together.</p>
          {@render children()}
        {/if}
      </section>
      <section class="member" class:current={stage === "cloud"}>
        <h2 id="location-device" tabindex="-1"><Phone aria-hidden="true" /> {device || "Second device"}{#if stage === "cloud"}<span class="step">2 of 2</span>{/if}</h2>
        {#if device}
          {@render copy(true, "Offline copy from your cloud")}
        {:else if stage === "cloud"}
          {@render copy(false, "Waiting for the second device")}
          <p class="purpose" id="join-account">On your second device, open Nook, connect <strong>{account}</strong> and choose <strong>Join this keyring</strong> to get an offline copy.</p>
          {@render children()}
        {:else}
          {@render copy(false, "Link through your cloud to keep a copy here")}
        {/if}
      </section>
    </div>

    <section class="sync" class:current={stage === "local"} aria-labelledby="location-cloud">
      <div class="sync-summary">
        <Cloud size={23} aria-hidden="true" />
        <div>
          <h2 id="location-cloud" tabindex="-1">Sync through your cloud account{#if stage === "local"}<span class="step">2 of 2</span>{/if}</h2>
          <p>{account ? account + " · Encrypted sync copy (demo)" : "Connect your account to share an encrypted copy between devices."}</p>
        </div>
      </div>
      {#if stage === "local"}
        {@render children()}
      {:else if stage === "cloud"}
        <button class="edit" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>
      {/if}
    </section>
  </div>
</section>

<style>
  .keyring { max-width: 1020px; margin-inline: auto; }
  .tab { display: inline-flex; align-items: center; gap: 9px; padding: 9px 17px; background: #292723; color: var(--warm); border: 1px solid #54514a; border-bottom: 0; font: .8rem var(--mono); }
  .case { border: 1px solid #54514a; background: #1d1e1e; }
  .identity { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px 16px; padding: 21px clamp(16px,3vw,32px); border-bottom: 1px solid #434440; }
  h1 { margin: 0; font: 580 clamp(1.6rem, 3vw, 2.1rem)/1.1 var(--sans); letter-spacing: -.045em; overflow-wrap: anywhere; min-width: 0; }
  .membership, .meter { display: inline-flex; align-items: center; }
  .membership { gap: 8px; color: var(--quiet); font: .75rem/1.4 var(--mono); }
  .meter { gap: 2px; color: #8a8985; }
  .meter :global(.joined) { color: var(--warm); }
  .devices { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); }
  .member { padding: clamp(18px,3vw,32px); min-width: 0; }
  .member + .member { border-left: 1px solid #42433e; }
  .current { background: #252421; box-shadow: inset 0 2px var(--signal); }
  h2 { display: flex; align-items: center; gap: 8px; margin: 0; overflow-wrap: anywhere; font: 580 1.02rem/1.3 var(--sans); }
  h2 :global(svg), .sync-summary > :global(svg) { flex: none; color: #d0ccc4; }
  h2 :global(svg) { width: 21px; height: 21px; }
  .step { margin-left: auto; white-space: nowrap; color: var(--warm); font: .72rem var(--mono); }
  .purpose { margin: 9px 0 16px; font-size: .9rem; color: var(--quiet); overflow-wrap: anywhere; }
  .copy { display: flex; align-items: center; gap: 13px; margin-top: 17px; padding: 17px 14px; border: 1px dashed #696962; color: #cac8c2; min-height: 82px; }
  .copy > div { min-width: 0; }
  .copy.stored { background: #eae6dc; color: #262622; border: 1px solid #d0ccbf; }
  .file { display: grid; place-items: center; flex: none; width: 29px; height: 35px; border: 1px solid currentColor; color: #aaa89f; }
  .stored .file { color: #7a3c1d; background: #f8dbc4; border-color: #ab7959; }
  .copy strong, .copy small { display: block; overflow-wrap: anywhere; }
  .copy strong { font: 600 1.06rem/1.25 var(--sans); }
  .copy small { margin-top: 3px; font: .8rem/1.4 var(--sans); }
  .copy :global(.check) { flex: none; margin-left: auto; color: #305136; }
  .sync { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 17px 22px; padding: 18px clamp(16px,3vw,32px); border-top: 1px solid #42433e; background-color: #181919; }
  .sync.current { background-color: #252421; }
  .sync-summary { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .sync-summary h2 { font-size: .93rem; }
  .sync-summary p { margin: 3px 0 0; color: var(--quiet); font-size: .84rem; overflow-wrap: anywhere; }
  .edit { color: var(--warm); font-size: .85rem; text-decoration: underline; text-underline-offset: 3px; }
  @media (max-width: 760px) {
    .devices { grid-template-columns: minmax(0,1fr); }
    .member + .member { border-left: 0; border-top: 1px solid #42433e; }
    .sync :global(form) { width: 100%; }
  }
  @media (prefers-reduced-motion: no-preference) {
    .stored { animation: stored .22s ease-out; }
    @keyframes stored { from { opacity: .65; transform: translateY(3px); } }
  }
</style>
