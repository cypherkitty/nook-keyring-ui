<script>
  import CloudMark from "./CloudMark.svelte";
  import { storageProviders } from "./storage-accounts.js";

  let { onChoose, compact = false, currentProvider = "" } = $props();
</script>

<fieldset class:compact>
  <legend class:sr-only={compact}>Choose cloud storage</legend>
  <div class="providers">
    {#each storageProviders as provider}
      <button type="button" aria-current={provider === currentProvider ? "true" : undefined} onclick={() => onChoose(provider)}>
        <span class="seal">
          <CloudMark {provider} />
        </span>
        <span>{#if currentProvider}{provider === currentProvider ? "Keep" : "Switch to"} {provider}{:else}{provider}{/if}</span>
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
  .compact .providers { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  .compact button { display:flex; justify-content:center; align-items:center; gap:7px; min-width:0; min-height:44px; border:1px solid var(--rule); }
  .compact button[aria-current] { border-color:var(--quiet); }
  .compact .seal { width:auto; height:auto; border:0; }
  .compact button:hover, .compact button:focus-visible { border-color:var(--ink); }
  .compact button:focus-visible { outline:2px solid var(--signal); outline-offset:2px; }
  .compact button:focus-visible .seal { outline:0; }
</style>
