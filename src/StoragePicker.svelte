<script>
  import { storageProviders } from "./storage-accounts.js";

  let { onChoose, compact = false, currentProvider = "" } = $props();
</script>

<fieldset class:compact>
  <legend class:sr-only={compact}>Choose cloud storage</legend>
  <div class="providers">
    {#each storageProviders as provider}
      <button type="button" aria-current={provider === currentProvider ? "true" : undefined} onclick={() => onChoose(provider)}>
        <span class="seal">
        {#if provider === "Google Drive"}
          <svg viewBox="0 0 32 28" aria-hidden="true">
            <path fill="#34a853" d="M11 1h10L6 27 1 18z"/>
            <path fill="#fbbc04" d="M11 1h10l10 17H21z"/>
            <path fill="#4285f4" d="M11 18h20l-5 9H6z"/>
          </svg>
        {:else}
          <svg viewBox="0 0 32 28" aria-hidden="true" fill="#598aff">
            <path d="m8 1 8 5-8 5-8-5zm16 0 8 5-8 5-8-5zM8 11l8 5-8 5-8-5zm16 0 8 5-8 5-8-5zm-8 7 8 5-8 5-8-5z"/>
          </svg>
        {/if}
        </span>
        <span>{#if currentProvider}{provider === currentProvider ? "Keep" : "Switch to"} {provider}{:else}{provider}{/if}</span>
      </button>
    {/each}
  </div>
</fieldset>

<style>
  fieldset { min-width:0; margin:auto; text-align:center; }
  legend { width:100%; font-size:1.05rem; margin-bottom:12px; }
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
  svg { width:21px; height:21px; }
</style>
