<script>
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import LinkedDeviceDiagram from "./LinkedDeviceDiagram.svelte";
  import VaultPictogram from "./VaultPictogram.svelte";

  let { vault, account, members } = $props();
  const count = $derived(vault ? members.length + 1 : 0);
</script>

<section class="devices" aria-labelledby="devices-title">
  <a class="back" href="#vault"><ArrowLeft size={16} aria-hidden="true" />Back to vault</a>
  <h2 id="devices-title" tabindex="-1">My devices <span aria-label={count + " linked"}>{count}</span></h2>
  {#if account}
    <LinkedDeviceDiagram {members} />
  {:else if vault}
    <div class="local"><VaultPictogram kind="laptop" /><span>My device</span></div>
  {:else}
    <a class="demo-link" href="#vault">Set up my device</a>
  {/if}
</section>

<style>
  .devices { --dot-pitch:clamp(3px,.55vw,3.5px); max-width:704px; margin:24px auto; width:calc(100% - 32px); }
  .back { display:inline-flex; align-items:center; gap:8px; min-height:44px; color:var(--quiet); font-size:.875rem; }
  .back:hover { color:var(--ink); }
  h2 { display:flex; align-items:center; gap:12px; margin:16px 0; font-size:clamp(1.8rem,4vw,2.6rem); line-height:1.1; font-weight:480; letter-spacing:-.045em; }
  h2 span { color:var(--quiet); font:.9rem var(--mono); }
  .local { display:grid; justify-items:center; gap:8px; width:fit-content; padding:20px 0; }
</style>
