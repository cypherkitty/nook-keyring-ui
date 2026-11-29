<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Link from "@lucide/svelte/icons/link-2";
  import Check from "@lucide/svelte/icons/check";
  import VaultCopy from "./VaultCopy.svelte";

  let { stage, vault, account, device, onEdit, children, showPhone, receiver } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="workspace" aria-labelledby="vault-identity">
  <header class="identity">
    <h1 id="vault-identity" tabindex="-1">My keyring</h1>
    <span class="membership" role="status"><Link size={15} aria-hidden="true"/>{count} {count === 1 ? "device" : "devices"} linked</span>
  </header>
  <nav aria-label="Device view">
    <a href="#keyring" aria-current={!showPhone ? "page" : undefined}><Laptop size={19} aria-hidden="true"/>This device
      {#if vault}<Check size={13} aria-label="Linked"/>{/if}
    </a>
    {#if account || showPhone}
      <a href="#keyring/phone-preview" aria-current={showPhone ? "page" : undefined}><Phone size={17} aria-hidden="true"/>{device || "Phone preview"}
        {#if device}<Check size={13} aria-label="Linked"/>{/if}
      </a>
    {:else}
      <span class="upcoming"><Phone size={17} aria-hidden="true"/>Your phone</span>
    {/if}
  </nav>
  <div class="desk">
    {#if account || showPhone}
      <div hidden={!showPhone}>{@render receiver()}</div>
    {/if}
    {#if !showPhone && stage === "ready"}
      <VaultCopy holder="This device" kind="local" pending {vault} />
      <div class="command">
        <p id="device-setup-purpose">Start with an offline vault here. Use your cloud to bring it to your phone.</p>
        {@render children()}
      </div>
    {:else if !showPhone}
      <VaultCopy holder="This device" kind="local" {vault} />
      <div class="command">
        {#if stage === "local"}
          <p>Connect your cloud so your phone can get its own encrypted copy.</p>
          {@render children()}
        {:else}
          <p id="location-cloud" tabindex="-1">Sync through <strong>{account}</strong></p>
          {#if !device}<button class="demo-link" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>{/if}
        {/if}
      </div>
    {/if}
  </div>
</section>

<style>
  .workspace { max-width: 720px; margin: clamp(0px,2vh,24px) auto; }
  .identity, .membership, nav, nav a, .upcoming, .command { display: flex; align-items: center; }
  .identity { justify-content: space-between; flex-wrap: wrap; gap: 8px 18px; padding-bottom: 24px; }
  h1 { font: 580 clamp(1.65rem,3vw,2.1rem)/1.1 var(--sans); letter-spacing: -.055em; }
  .membership { gap: 7px; color: var(--quiet); font: .74rem var(--mono); }
  nav { gap: 3px; align-items: stretch; }
  nav a, .upcoming { gap: 8px; padding: 11px clamp(10px,2vw,20px); min-width: 0; overflow-wrap: anywhere; font-size: .9rem; font-weight: 570; }
  nav :global(svg) { flex: none; }
  nav a { color: #d5d4cf; background: #242625; border-top: 2px solid transparent; }
  nav a:hover { background: #343631; }
  nav a[aria-current] { color: #292923; background: #eeeee7; border-top-color: var(--signal); }
  .upcoming { color: #a5a69f; border: 1px dashed #50524c; border-bottom: 0; }
  .desk { background: #eeeee7; color: #272920; padding: clamp(20px,4vw,42px); }
  .command { justify-content: space-between; flex-wrap: wrap; gap: 16px 20px; margin-top: 24px; border-top: 1px solid #c8c9bf; padding-top: 20px; }
  .command p { flex: 1 1 190px; max-width: 44ch; color: #474c41; font-size: .95rem; line-height: 1.45; overflow-wrap: anywhere; }
  .command :global(.demo-link) { color: #744018; }
</style>
