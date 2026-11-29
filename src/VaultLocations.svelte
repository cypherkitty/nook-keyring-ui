<script>
  import VaultPictogram from "./VaultPictogram.svelte";
</script>

<figure>
  <figcaption>
    <h2>Keys, not accounts.</h2>
    <details>
      <summary>How Nook works</summary>
      <div class="explanation">
        <p class="intro">Nook is a passwordless, local first, decentralized secrets manager.</p>
        <p>Your vault is encrypted before it leaves the browser, replicated only through storage you choose, and opened only by identities you authorize.</p>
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
  details { margin-top:6px; color:var(--quiet); text-align:center; }
  summary {
    display:grid;
    justify-items:center;
    align-content:center;
    gap:4px;
    width:fit-content;
    min-height:44px;
    margin-inline:auto;
    padding-inline:8px;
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
    transform:rotate(45deg);
  }
  details[open] summary::after { transform:translateY(2px) rotate(225deg); }
  summary:hover, summary:focus-visible { color:var(--ink); }
  .explanation {
    display:grid;
    justify-items:center;
    gap:8px;
    margin:8px auto 22px;
    padding-inline:12px;
    text-wrap:balance;
  }
  .explanation p { max-width:55ch; font-size:.9rem; line-height:1.55; }
  .explanation .intro { max-width:43ch; font-size:1.05rem; line-height:1.4; color:var(--ink); }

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
