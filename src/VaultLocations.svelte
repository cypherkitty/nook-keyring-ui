<script>
  import Cloud from "@lucide/svelte/icons/cloud";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import LockKeyhole from "@lucide/svelte/icons/lock-keyhole";
  import VaultPictogram from "./VaultPictogram.svelte";

  let expanded = $state(false);
</script>

<figure>
  <figcaption>
    <div class="caption-header">
      <h2>Keys, not accounts.</h2>
      <button type="button" aria-expanded={expanded} aria-controls="nook-explanation" onclick={() => expanded = !expanded}>
        How Nook works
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
    padding-top:clamp(16px,3vw,24px);
  }
  figcaption { width:fit-content; max-width:100%; margin-inline:auto; }
  .caption-header { display:flex; align-items:center; gap:clamp(12px, 3vw, 24px); }
  h2 { text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  button {
    display:inline-flex;
    flex:none;
    align-items:center;
    gap:10px;
    min-height:44px;
    padding:8px 14px;
    border:1px solid var(--rule);
    background:var(--surface);
    color:var(--ink);
    font-size:.84rem;
    font-weight:500;
  }
  button::after {
    content:"";
    width:7px;
    height:7px;
    border:solid currentColor;
    border-width:0 1.5px 1.5px 0;
    transform:translateY(-2px) rotate(45deg);
  }
  button[aria-expanded="true"]::after { transform:translateY(2px) rotate(225deg); }
  button[aria-expanded="true"], button:hover, button:focus-visible { border-color:var(--quiet); background:var(--muted); }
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
    position:relative;
    isolation:isolate;
    margin-top:clamp(24px,4vw,36px);
    padding-block:clamp(20px,3vw,28px);
    text-align:center;
  }
  .locations::before {
    content:"";
    position:absolute;
    z-index:-1;
    inset-block:0;
    left:50%;
    width:100cqw;
    transform:translateX(-50%);
    border-top:1px solid #ffffff12;
    background:linear-gradient(to bottom, #222425 75%, transparent);
    pointer-events:none;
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
