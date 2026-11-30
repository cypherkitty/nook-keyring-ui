<script>
  import ArrowRightLeft from "@lucide/svelte/icons/arrow-right-left";
  import CircleQuestionMark from "@lucide/svelte/icons/circle-question-mark";
  import Cloud from "@lucide/svelte/icons/cloud";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import LockKeyhole from "@lucide/svelte/icons/lock-keyhole";
  import VaultPictogram from "./VaultPictogram.svelte";

  let { receiving = false } = $props();
  let expanded = $state(false);
</script>

<figure>
  <figcaption>
    <div class="caption-header">
      <h2>Keys, not accounts</h2>
      <button
        class="help"
        type="button"
        aria-label="How Nook works"
        title="How Nook works"
        aria-expanded={expanded}
        aria-controls="nook-explanation"
        onclick={() => expanded = !expanded}
      >
        <CircleQuestionMark size={18} strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
    <div class="explanation" id="nook-explanation" hidden={!expanded}>
      <p class="intro">Nook is a passwordless, local first, decentralized secrets manager.</p>
      <p class="principles">
        <span><LockKeyhole size={17} aria-hidden="true" /><span>Your vault is <strong>encrypted</strong> before it leaves the browser,</span></span>
        <span><Cloud size={17} aria-hidden="true" /><span><strong>replicated</strong> only through storage you choose,</span></span>
        <span><KeyRound size={17} aria-hidden="true" /><span>and <strong>opened</strong> only by identities you authorize.</span></span>
      </p>
    </div>
  </figcaption>

  <div class="locations">
    {#snippet connector()}
      <span class="connector" aria-hidden="true"><ArrowRightLeft size={24} strokeWidth={2} aria-hidden="true" /></span>
    {/snippet}
    <div class="location">
      <div class="location-label">My device</div>
      <div class="symbol"><VaultPictogram /></div>
    </div>
    {#if receiving}
      <div class="receiver-sync" aria-hidden="true"><ArrowRightLeft size={24} /></div>
    {/if}
    <div class="location" class:receiver-cloud={receiving}>
      <div class="location-label">My cloud<span class="sr-only"> keeps the device copies in sync.</span></div>
      <div class="symbol">
        {#if !receiving}{@render connector()}{/if}
        <VaultPictogram kind="cloud" />
        {#if !receiving}{@render connector()}{/if}
      </div>
    </div>
    {#if !receiving}
      <div class="location">
        <div class="location-label">My other devices</div>
        <div class="symbol">
          <div class="device-series" role="img" aria-label="Multiple devices can sync their own encrypted vault copies through my cloud">
            <VaultPictogram />
            <svg class="continuation" viewBox="0 0 15 3" fill="currentColor" aria-hidden="true">
              <circle cx="1.5" cy="1.5" r="1.3" />
              <circle cx="7.5" cy="1.5" r="1.3" />
              <circle cx="13.5" cy="1.5" r="1.3" />
            </svg>
            <span class="additional"><VaultPictogram /></span>
          </div>
        </div>
      </div>
    {/if}
  </div>
</figure>

<style>
  figure {
    margin:0;
  }
  figcaption { width:fit-content; max-width:100%; margin-inline:auto; }
  .caption-header { display:flex; align-items:center; gap:2px; }
  h2 { text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  .help {
    display:grid;
    flex:none;
    place-items:center;
    width:44px;
    height:44px;
    color:var(--dim);
  }
  .help:hover, .help:focus-visible, .help[aria-expanded="true"] { color:var(--ink); }
  .explanation { contain:inline-size; max-width:46ch; margin-top:16px; color:var(--quiet); }
  .intro {
    color:var(--ink);
    font-size:1.06rem;
    line-height:1.45;
    text-wrap:pretty;
  }
  .principles {
    display:grid;
    gap:9px;
    margin-top:14px;
    padding-top:14px;
    border-top:1px solid var(--rule);
    font-size:.875rem;
    line-height:1.5;
  }
  .principles > span { display:grid; grid-template-columns:18px 1fr; gap:10px; align-items:baseline; }
  .principles :global(svg) { align-self:start; margin-top:2px; color:var(--dim); }
  .principles strong { color:var(--ink); font-weight:560; }

  .locations {
    --cloud-size:calc(17 * var(--dot-pitch));
    display:grid;
    grid-template-columns:var(--setup-columns);
    grid-template-rows:auto auto;
    row-gap:10px;
    margin-top:clamp(18px,2.5vw,28px);
    padding-block:6px clamp(20px,3vw,28px);
    background:radial-gradient(ellipse closest-side, #232526 24%, transparent);
    text-align:center;
  }
  .location {
    min-width:0;
    display:grid;
    grid-template-columns:minmax(0,1fr);
    grid-row:span 2;
    grid-template-rows:subgrid;
  }
  .location-label {
    display:flex;
    justify-content:center;
    align-items:center;
    align-self:end;
    overflow-wrap:anywhere;
    gap:5px;
    margin-inline:-8px;
    color:var(--quiet);
    font-size:.875rem;
    font-weight:500;
    line-height:1.25;
  }
  .symbol {
    position:relative;
    grid-row:2;
    display:grid;
    grid-template-columns:minmax(0,1fr);
    place-items:center;
    color:var(--signal);
  }
  .location:first-child .symbol { justify-items:start; }
  .location:last-child .symbol { justify-items:end; }
  .location:first-child .location-label,
  .location:last-child .location-label { margin-inline:0; }
  .location:first-child .location-label { justify-content:start; text-align:start; }
  .location:last-child .location-label { justify-content:end; text-align:end; }
  .device-series {
    display:flex;
    align-items:center;
    justify-content:space-between;
    width:var(--last-width);
  }
  .continuation { width:calc(5 * var(--dot-pitch)); color:var(--quiet); }
  .additional { display:flex; color:var(--dim); }
  .connector {
    position:absolute;
    left:calc(-100% + var(--first-width) + 3px);
    right:calc(50% + var(--cloud-size) / 2 + 4px);
    display:flex;
    align-items:center;
    gap:2px;
    color:var(--quiet);
  }
  .connector:last-child {
    left:calc(50% + var(--cloud-size) / 2 + 4px);
    right:calc(-100% + var(--last-width) + 3px);
  }
  .receiver-cloud { grid-area:1 / 3 / span 2; }
  .receiver-sync {
    grid-area:2 / 2;
    display:flex;
    align-items:center;
    gap:2px;
    color:var(--quiet);
    margin-inline:calc(-100% + var(--first-width) + 4px) calc(-100% + var(--last-width) + 4px);
  }
  .receiver-sync::before, .receiver-sync::after,
  .connector::before, .connector::after { content:""; flex:1; height:1px; background:var(--rule); }
  @media (max-width:420px) {
    .location-label { margin-inline:0; text-wrap:balance; }
  }
</style>
