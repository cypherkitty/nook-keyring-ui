<script>
  import Check from "@lucide/svelte/icons/check";
  import CloudMark from "./CloudMark.svelte";
  import { storageProviders } from "./storage-accounts.js";

  let { onChoose, compact = false, currentProvider = "" } = $props();
</script>

<fieldset class:compact>
  <legend class:sr-only={compact}>Choose cloud storage</legend>
  <div class="providers">
    {#each storageProviders as provider}
      {@const current = provider === currentProvider}
      <button type="button" aria-current={current ? "true" : undefined} onclick={() => onChoose(provider)}>
        <span class="seal">
          <CloudMark {provider} size={compact ? 29 : 21} />
          {#if current}
            <span class="connected" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>
          {/if}
        </span>
        <span>{#if currentProvider}<span class="sr-only">{current ? "Keep" : "Switch to"} </span>{/if}{provider}</span>
      </button>
    {/each}
  </div>
</fieldset>

<style>
  fieldset { min-width:0; margin:auto; text-align:center; }
  legend:not(.sr-only) { width:100%; font-size:1.05rem; margin-bottom:12px; }
  .providers { display:flex; flex-wrap:wrap; justify-content:center; gap:18px; }
  button { display:grid; justify-items:center; gap:6px; min-width:85px; font:.8rem var(--sans); color:var(--ink); }
  .seal { display:grid; place-items:center; width:50px; height:50px; border:1px solid var(--dim); }
  button:hover .seal,button:focus-visible .seal { border-color:var(--ink); background:var(--surface); }
  button:focus-visible { outline:none; }
  button:focus-visible .seal { outline:2px solid var(--signal); outline-offset:3px; }
  .compact { width:fit-content; max-width:100%; margin-inline:auto 0; }
  .compact .providers { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; }
  .compact button { min-width:0; padding:4px; gap:8px; font-size:.85rem; font-weight:500; }
  .compact .seal {
    position:relative;
    width:54px;
    height:54px;
    border:1px solid var(--rule);
    background:var(--canvas);
  }
  .compact button[aria-current] .seal { background:#393c3b; border-color:var(--quiet); }
  .compact button:hover .seal { background:#424544; border-color:var(--ink); }
  .compact button:focus-visible .seal { border-color:var(--ink); outline:1px dashed var(--ink); outline-offset:3px; }
  .connected {
    position:absolute;
    right:-5px;
    bottom:-4px;
    display:grid;
    place-items:center;
    width:17px;
    height:17px;
    border-radius:50%;
    background:var(--signal);
    color:var(--canvas);
  }
  @media (max-width:540px) {
    .compact { margin-inline:auto; }
  }
</style>
