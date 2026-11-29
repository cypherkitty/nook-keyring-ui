<script>
  import Cloud from "@lucide/svelte/icons/cloud";

  let { provider, size = 21 } = $props();
</script>

{#if provider === "Google Drive"}
  <svg width={size} height={size} viewBox="0 0 32 28" aria-hidden="true">
    <path fill="#34a853" d="M11 1h10L6 27 1 18z"/>
    <path fill="#fbbc04" d="M11 1h10l10 17H21z"/>
    <path fill="#4285f4" d="M11 18h20l-5 9H6z"/>
  </svg>
{:else if provider === "Dropbox"}
  <svg width={size} height={size} viewBox="0 0 32 28" aria-hidden="true" fill="#598aff">
    <path d="m8 1 8 5-8 5-8-5zm16 0 8 5-8 5-8-5zM8 11l8 5-8 5-8-5zm16 0 8 5-8 5-8-5zm-8 7 8 5-8 5-8-5z"/>
  </svg>
{:else}
  <Cloud {size} strokeWidth={1.6} aria-hidden="true" />
{/if}
