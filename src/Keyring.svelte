<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Key from "@lucide/svelte/icons/key-round";
  import VaultCopy from "./VaultCopy.svelte";

  let { stage, vault, account, device, onEdit, children, showPhone, receiver } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="console" aria-labelledby="vault-identity">
  <header class="topline">
    <div class="identity"><Key size={22} aria-hidden="true"/><h1 id="vault-identity" tabindex="-1">My keyring</h1></div>
    <span class="count" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
  </header>
  <div class="tray">
    <div class="toolbar">
      <nav aria-label="Device view">
        <a href="#keyring" aria-current={!showPhone ? "page" : undefined}><Laptop size={16} aria-hidden="true"/>This device</a>
        {#if account || showPhone}
          <a href="#keyring/phone-preview" aria-current={showPhone ? "page" : undefined}><Phone size={15} aria-hidden="true"/>{device || "Phone preview"}</a>
        {:else}
          <span><Phone size={15} aria-hidden="true"/>Your phone</span>
        {/if}
      </nav>
      <div class="progress">{stage === "linked" ? "Setup complete" : stage === "ready" ? "Step 1 of 2" : "Step 2 of 2"}</div>
    </div>

    {#if account || showPhone}
      <div hidden={!showPhone}>{@render receiver()}</div>
    {/if}
    {#if !showPhone}
      <VaultCopy {vault} kind="local" holder="This device" {account} pending={!vault}/>
      <div class="command">
        {#if stage === "ready"}
          <p id="device-setup-purpose">Keep your passwords offline here, then bring a copy to your phone through your cloud.</p>
          {@render children()}
        {:else if stage === "local"}
          <p>Connect your cloud to give your phone its own offline copy.</p>
          {@render children()}
        {:else}
          <p id="location-cloud" tabindex="-1">{device ? "Both devices can open this vault offline." : "Your encrypted copy is ready for your phone."}</p>
          {#if !device}<button class="demo-link" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>{/if}
        {/if}
      </div>
    {/if}
  </div>
</section>

<style>
  .console { max-width: 850px; margin: clamp(5px,3vh,26px) auto; }
  .topline, .identity, .toolbar, nav, nav a, nav span, .command { display: flex; align-items: center; }
  .topline { justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-bottom: 18px; }
  .identity { gap: 10px; }
  .identity :global(svg) { color: var(--signal); }
  h1 { font: 620 clamp(1.65rem,3vw,2.15rem)/1.05 var(--sans); letter-spacing: -.055em; }
  .count, .progress { font: .74rem/1.4 var(--mono); }
  .count { color: var(--quiet); }
  .tray { border: 1px solid #aebaca; background: var(--surface); box-shadow: 0 3px 0 #d5dde7; }
  .toolbar { background: #18283d; color: #d1dbea; padding: 7px 13px; justify-content: space-between; gap: 8px 16px; flex-wrap: wrap; }
  nav { flex-wrap: wrap; gap: 4px; min-width: 0; }
  nav a, nav span { gap: 7px; min-height: 34px; padding: 6px 10px; font: 540 .83rem/1.35 var(--sans); overflow-wrap: anywhere; }
  nav :global(svg) { flex: none; }
  nav a:hover { background: #30465d; }
  nav a[aria-current] { background: #edf4ff; color: #163775; }
  nav span { color: #a7b5c9; }
  .command { justify-content: space-between; gap: 15px 22px; padding: 16px var(--tray-pad); flex-wrap: wrap; background: var(--muted); border-top: 1px solid var(--rule); }
  .command p { flex: 1 1 210px; color: var(--quiet); font-size: .94rem; max-width: 47ch; }
  @media(max-width: 480px) { .toolbar { padding: 8px; } .progress { font-size: .68rem; } nav a, nav span { padding-inline: 6px; } }
</style>
