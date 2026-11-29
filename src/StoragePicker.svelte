<script>
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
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
          <CloudMark {provider} />
        </span>
        <span>{#if currentProvider}<span class="sr-only">{current ? "Keep" : "Switch to"} </span>{/if}{provider}</span>
        {#if compact}
          <span class="indicator" aria-hidden="true">
            {#if current}<Check size={16} />{:else}<ArrowRight size={16} />{/if}
          </span>
        {/if}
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
  .compact { width:100%; max-width:17rem; margin-inline:auto 0; }
  @media (max-width:540px) { .compact { max-width:none; } }
  .compact .providers { display:grid; gap:2px; }
  .compact button {
    display:grid;
    grid-template-columns:20px 1fr 16px;
    align-items:center;
    justify-items:start;
    gap:12px;
    min-width:0;
    min-height:44px;
    padding:8px 12px;
    background:var(--canvas);
    text-align:left;
    font-size:.875rem;
    font-weight:500;
  }
  .compact button[aria-current] { background:#424544; }
  .compact .seal { width:20px; height:22px; border:0; background:transparent; }
  .compact .indicator { display:grid; color:var(--dim); }
  .compact button[aria-current] .indicator { color:var(--ink); }
  .compact button:hover { background:#484b49; }
  .compact button:focus-visible { outline:2px solid var(--signal); outline-offset:-2px; }
  .compact button:focus-visible .seal { outline:0; }
</style>
