<script>
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import LinkedDeviceDiagram from "./LinkedDeviceDiagram.svelte";
  import VaultPictogram from "./VaultPictogram.svelte";

  let { vault, account, members } = $props();
  const count = $derived(vault ? members.length + 1 : 0);
</script>

<section class="devices" aria-labelledby="devices-title">
  <div class="devices-header">
    <a class="back" href="#vault"><ArrowLeft size={16} aria-hidden="true" />Back to vault</a>
    <h2 id="devices-title" tabindex="-1">{count} {count === 1 ? "device" : "devices"}</h2>
  </div>
  {#if account}
    <LinkedDeviceDiagram {members} />
  {:else if vault}
    <div class="local"><VaultPictogram /><span>My device</span></div>
  {:else}
    <a class="demo-link" href="#vault">Set up my device</a>
  {/if}
</section>

<style>
  .devices { --dot-pitch:clamp(3px,.55vw,3.5px); max-width:704px; margin:24px auto; width:calc(100% - 32px); }
  .devices-header { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:12px; }
  .back { display:inline-flex; align-items:center; gap:8px; min-height:44px; color:var(--quiet); font-size:.875rem; }
  .back:hover { color:var(--ink); }
  h2 { margin:0; color:var(--quiet); font:.875rem var(--sans); }
  .local { display:grid; justify-items:center; gap:8px; width:fit-content; padding:20px 0; }
</style>
