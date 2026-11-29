<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Smartphone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import KeyRound from "@lucide/svelte/icons/key-round";

  let { vault } = $props();
</script>

<figure>
  <figcaption>
    <h2>One vault across your devices</h2>
  </figcaption>

  <div class="locations">
    {#snippet connector()}
      <span class="connector" aria-hidden="true"><ArrowLeftRight size={14} /></span>
    {/snippet}
    {#snippet device(label, Icon, connectsToCloud)}
      <div class="location">
        <div class="device-label"><Icon size={15} aria-hidden="true" /><span>{label}</span></div>
        <div class="symbol">
          <span class="vault" aria-hidden="true">
            <KeyRound size={27} strokeWidth={1.8} />
          </span>
          {#if connectsToCloud}{@render connector()}{/if}
        </div>
        <div class="caption">
          <strong>{vault || "Personal vault"}</strong>
          <small>Offline copy</small>
        </div>
      </div>
    {/snippet}

    {@render device("This device", Laptop, true)}
    <div class="location relay">
      <div class="symbol">
        <Cloud size={30} strokeWidth={1.6} aria-hidden="true" />
        {@render connector()}
      </div>
      <div class="caption">Your cloud<span class="sr-only"> keeps both offline copies in sync.</span></div>
    </div>
    {@render device("Another device", Smartphone, false)}
  </div>
</figure>

<style>
  figure {
    margin:0;
    padding:clamp(16px,3vw,24px) 0;
  }
  figcaption h2 { padding-inline:14px; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }

  .locations {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    grid-template-rows:auto auto auto;
    --vault-width:clamp(58px, 10vw, 76px);
    row-gap:10px;
    margin-top:24px;
    text-align:center;
  }
  .location {
    min-width:0;
    display:grid;
    grid-row:span 3;
    grid-template-rows:subgrid;
  }
  .device-label {
    display:flex;
    justify-content:center;
    align-items:center;
    align-self:end;
    gap:5px;
    padding-inline:2px;
    color:var(--quiet);
    font-size:.82rem;
    line-height:1.25;
  }
  .device-label :global(svg) { flex:none; }
  .symbol {
    position:relative;
    grid-row:2;
    display:grid;
    place-items:center;
    color:var(--signal);
  }
  .vault {
    position:relative;
    display:grid;
    place-items:center;
    width:var(--vault-width);
    aspect-ratio:1.26;
    padding-left:5px;
    color:#303633;
    background:linear-gradient(135deg, #dadcd6, #a5ada8 68%, #959c98);
    outline:1px solid #69716d;
    outline-offset:-1px;
    box-shadow:inset 0 1px #eceee7, inset 0 -4px #6e7671;
  }
  .vault::after {
    content:"";
    position:absolute;
    inset:4px 4px 7px 5px;
    border:1px solid #7b837d;
    box-shadow:inset 1px 1px #dce0d9;
  }
  .vault::before {
    content:"";
    position:absolute;
    z-index:1;
    top:20%;
    bottom:24%;
    left:3px;
    width:6px;
    mask:linear-gradient(to bottom, black 30%, transparent 30% 70%, black 70%);
    background:linear-gradient(to right, #616a64, #87918a 70%, #646d67);
    border-right:1px solid #d5d9d2;
  }
  .connector {
    position:absolute;
    left:calc(50% + var(--vault-width) / 2 + 3px);
    right:calc(-50% + 19px);
    display:flex;
    align-items:center;
    gap:3px;
    color:var(--dim);
  }
  .relay .connector {
    left:calc(50% + 19px);
    right:calc(-50% + var(--vault-width) / 2 + 3px);
  }
  .connector::before, .connector::after { content:""; flex:1; height:1px; background:var(--rule); }
  .caption {
    grid-row:3;
    padding-inline:3px;
    font-size:.86rem;
    line-height:1.35;
    overflow-wrap:anywhere;
  }
  .caption strong { font-weight:520; }
  .caption small { display:block; margin-top:2px; color:var(--quiet); font-size:.79rem; }
</style>
