<script>
  import { storageProviders } from "./storage-accounts.js";

  let { onChoose } = $props();
</script>

<fieldset>
  <legend>Choose cloud storage</legend>
  <div class="providers">
    {#each storageProviders as provider}
      <button type="button" onclick={() => onChoose(provider)}>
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
        {provider}
      </button>
    {/each}
  </div>
</fieldset>

<style>
  fieldset { max-width:490px; min-width:0; }
  legend { font-size:.85rem; margin-bottom:8px; color:var(--quiet); }
  .providers { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  button { display:flex; align-items:center; justify-content:center; gap:9px; min-height:52px; padding:6px; border:1px solid var(--rule); border-radius:6px; color:var(--ink); font:inherit; }
  button:hover,button:focus-visible { border-color:var(--signal); }
  svg { width:21px; height:21px; flex:none; }
</style>
