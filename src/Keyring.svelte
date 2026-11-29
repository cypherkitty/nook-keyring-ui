<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Key from "@lucide/svelte/icons/key-round";
  import Chevron from "@lucide/svelte/icons/chevron-right";
  import Cloud from "@lucide/svelte/icons/cloud";
  import VaultCopy from "./VaultCopy.svelte";

  let { stage, vault, account, device, onEdit, children, showPhone, receiver } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="folio" aria-labelledby="vault-identity">
  <div class="cover">
    <header>
      <Key size={30} strokeWidth={1.55} aria-hidden="true"/>
      <h1 id="vault-identity" tabindex="-1">My keyring</h1>
      <span class="membership" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
    </header>
    <nav aria-label="Device view">
      <a href="#keyring" aria-current={!showPhone ? "page" : undefined}>
        <Laptop size={19} aria-hidden="true"/><span>This device</span><Chevron class="pointer" size={15} aria-hidden="true"/>
      </a>
      {#if account || showPhone}
        <a href="#keyring/phone-preview" aria-current={showPhone ? "page" : undefined}>
          <Phone size={18} aria-hidden="true"/><span>{device || "Phone preview"}</span><Chevron class="pointer" size={15} aria-hidden="true"/>
        </a>
      {:else}
        <span class="upcoming"><Phone size={18} aria-hidden="true"/><span>Your phone</span></span>
      {/if}
    </nav>
  </div>

  <div class="leaf">
    <div class="step">
      <span>{stage === "linked" ? "Keyring complete" : stage === "ready" ? "Step 1 of 2" : "Step 2 of 2"}</span>
      <div class="track" aria-hidden="true"><i class:filled={!!vault}></i><i class:filled={!!device}></i></div>
    </div>
    {#if account || showPhone}
      <div hidden={!showPhone}>{@render receiver()}</div>
    {/if}
    {#if !showPhone}
      <h2>{stage === "ready" ? "Start on this device" : stage === "local" ? "Bring your vault to your phone" : "Your local copy"}</h2>
      {#if stage === "ready"}
        <p id="device-setup-purpose">Keep your passwords offline here. Your phone can join through your own cloud.</p>
      {:else if stage === "local"}
        <p>Use your cloud account to share an encrypted copy.</p>
      {/if}
      <VaultCopy holder="This device" kind="local" pending={!vault} {vault} />
      {#if stage === "ready" || stage === "local"}
        {@render children()}
      {:else}
        <p class="source" id="location-cloud" tabindex="-1"><Cloud size={16} aria-hidden="true"/> Sync through {account}</p>
        {#if !device}<button class="demo-link" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>{/if}
      {/if}
    {/if}
  </div>
</section>

<style>
  .folio { display: grid; grid-template-columns: minmax(220px, .8fr) minmax(0,1.55fr); max-width: 870px; margin: clamp(4px,4vh,50px) auto; border: 1px solid #d9d0d6; border-radius: 16px; background: var(--surface); box-shadow: 0 8px 20px -14px #38213e55; }
  .cover { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding: clamp(20px,3vw,32px); color: #fff6fb; background: #48293f; border-radius: 15px 0 0 15px; }
  header > :global(svg) { color: #e1c4d0; }
  h1, h2 { font-family: var(--display); font-weight: 400; }
  h1 { margin: 15px 0 4px; font-size: clamp(2.2rem,4vw,3rem); line-height: 1.07; letter-spacing: -.035em; }
  .membership { color: #e4cddc; font: .77rem var(--mono); }
  nav { display: grid; gap: 4px; }
  nav a, .upcoming { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 9px 12px; border-radius: 7px; color: #f7eaf3; line-height: 1.25; font-size: .94rem; overflow-wrap: anywhere; }
  nav :global(svg) { flex: none; }
  nav a:hover { background: #624158; }
  nav a[aria-current] { background: #f4e4ef; color: #48293f; }
  nav :global(.pointer) { margin-left: auto; visibility: hidden; }
  nav [aria-current] :global(.pointer) { visibility: visible; }
  .upcoming { color: #d7c0cd; }
  .leaf { min-width: 0; padding: clamp(24px,4.3vw,50px); overflow-wrap: anywhere; }
  .step { display: flex; gap: 14px; align-items: center; justify-content: space-between; margin-bottom: 21px; color: var(--quiet); font: .75rem var(--mono); }
  .track { display: flex; gap: 4px; }
  .track i { height: 4px; width: 22px; border-radius: 4px; background: #e1d7de; }
  .track .filled { background: var(--signal); }
  h2 { margin: 0; font-size: clamp(1.8rem,3.5vw,2.5rem); letter-spacing: -.032em; line-height: 1.06; text-wrap: balance; }
  p { margin-top: 10px; color: var(--quiet); font-size: 1rem; line-height: 1.48; }
  .source { display: flex; gap: 8px; align-items: center; }
  .source :global(svg) { flex: none; }
  @media (max-width: 650px) {
    .folio { grid-template-columns: minmax(0,1fr); }
    .cover { gap: 16px; border-radius: 15px 15px 0 0; padding: 18px; }
    header { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 10px; }
    header > :global(svg) { width: 20px; }
    h1 { margin: 0; font-size: 1.85rem; }
    .membership { margin-left: auto; font-size: .68rem; }
    nav { grid-template-columns: repeat(2,minmax(0,1fr)); }
    nav a, .upcoming { padding: 6px 8px; gap: 5px; font-size: .84rem; }
    nav :global(.pointer) { display: none; }
    .leaf { padding: 22px 20px 26px; }
  }
</style>
