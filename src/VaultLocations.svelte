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
          <KeyRound size={34} strokeWidth={1.7} aria-hidden="true" />
          {#if connectsToCloud}{@render connector()}{/if}
        </div>
        <div class="caption">
          <strong>{vault || "Personal vault"}</strong>
          <small>Offline copy</small>
        </div>
      </div>
    {/snippet}

    {@render device("This device", Laptop, true)}
    <div class="location">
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
    row-gap:8px;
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
  .connector {
    position:absolute;
    left:calc(50% + 22px);
    width:calc(100% - 44px);
    display:flex;
    align-items:center;
    gap:3px;
    color:var(--dim);
  }
  .connector::before, .connector::after { content:""; flex:1; height:1px; background:var(--rule); }
  .caption {
    grid-row:3;
    padding-inline:3px;
    font-size:.91rem;
    line-height:1.35;
    overflow-wrap:anywhere;
  }
  .caption strong { font-weight:560; }
  .caption small { display:block; margin-top:2px; color:var(--quiet); font-size:.79rem; }
</style>
