<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import VaultPictogram from "./VaultPictogram.svelte";
</script>

<figure>
  <figcaption>
    <h2>One vault, offline on each device</h2>
  </figcaption>

  <div class="locations">
    {#snippet connector()}
      <span class="connector" aria-hidden="true"><ArrowLeftRight size={14} /></span>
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

  .locations {
    --cloud-size:calc(17 * var(--dot-pitch));
    display:grid;
    grid-template-columns:var(--setup-columns);
    grid-template-rows:auto auto;
    row-gap:10px;
    margin-top:24px;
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
