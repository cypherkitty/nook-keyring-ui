<script>
  import Cloud from "@lucide/svelte/icons/cloud";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import LockKeyhole from "@lucide/svelte/icons/lock-keyhole";
  import VaultPictogram from "./VaultPictogram.svelte";
</script>

<figure>
  <figcaption>
    <h2>Keys, not accounts.</h2>
    <details>
      <summary>How Nook works</summary>
      <div class="explanation">
        <p class="intro">Nook is a passwordless, local first, decentralized secrets manager.</p>
        <p class="principles">
          <span><LockKeyhole size={17} aria-hidden="true" /><span>Your vault is <strong>encrypted</strong> before it leaves the browser,</span></span>
          <span><Cloud size={17} aria-hidden="true" /><span><strong>replicated</strong> only through storage you choose,</span></span>
          <span><KeyRound size={17} aria-hidden="true" /><span>and <strong>opened</strong> only by identities you authorize.</span></span>
        </p>
      </div>
    </details>
  </figcaption>

  <div class="locations">
    {#snippet connector()}
      <span class="connector" aria-hidden="true"><VaultPictogram kind="sync" /></span>
    {/snippet}
    {#snippet device(label, kind)}
      <div class="location">
        <div class="location-label">{label}</div>
        <div class="symbol"><VaultPictogram {kind} /></div>
      </div>
    {/snippet}

    {@render device("My device", "laptop")}
    <div class="location">
      <div class="location-label">My cloud<span class="sr-only"> keeps both device copies in sync.</span></div>
      <div class="symbol">
        {@render connector()}
        <VaultPictogram kind="cloud" />
        {@render connector()}
      </div>
    </div>
    {@render device("My other device", "phone")}
  </div>
</figure>

<style>
  figure {
    margin:0;
    padding:clamp(16px,3vw,24px) 0;
  }
  figcaption h2 { padding-inline:14px; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  details { margin-top:8px; color:var(--quiet); }
  summary {
    display:flex;
    align-items:center;
    gap:8px;
    width:fit-content;
    min-height:44px;
    margin-inline:auto;
    padding-inline:6px;
    cursor:pointer;
    font-size:.84rem;
    font-weight:500;
  }
  summary::-webkit-details-marker { display:none; }
  summary::after {
    content:"";
    width:7px;
    height:7px;
    border:solid currentColor;
    border-width:0 1.5px 1.5px 0;
    transform:translateY(-2px) rotate(45deg);
  }
  details[open] summary::after { transform:translateY(2px) rotate(225deg); }
  summary:hover, summary:focus-visible { color:var(--ink); }
  .explanation {
    max-width:46ch;
    margin:0 auto 24px;
    padding:12px 12px 4px;
  }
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
    margin-top:8px;
    text-align:center;
  }
  .location {
    min-width:0;
    display:grid;
    grid-row:span 2;
    grid-template-rows:subgrid;
  }
  .location-label {
    display:flex;
    justify-content:center;
    align-items:center;
    align-self:end;
    gap:5px;
    padding-inline:2px;
    color:var(--quiet);
    font-size:.875rem;
    font-weight:500;
    line-height:1.25;
  }
  .symbol {
    position:relative;
    grid-row:2;
    display:grid;
    place-items:center;
    color:var(--signal);
  }
  .connector {
    position:absolute;
    left:calc(3px - var(--laptop-inset));
    right:calc(50% + var(--cloud-size) / 2 + 4px);
    display:flex;
    align-items:center;
    gap:3px;
    color:var(--dim);
  }
  .connector:last-child {
    left:calc(50% + var(--cloud-size) / 2 + 4px);
    right:calc(3px - var(--phone-inset));
  }
  .connector::before, .connector::after { content:""; flex:1; height:1px; background:var(--rule); }
</style>
