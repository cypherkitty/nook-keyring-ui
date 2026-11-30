<script>
  import ArrowDownUp from "@lucide/svelte/icons/arrow-down-up";
  import VaultPictogram from "./VaultPictogram.svelte";

  let { members } = $props();
  const devices = $derived([{ id:"first", name:"My device" }, ...members]);
  const rows = $derived.by(() => {
    const pairs = [];
    for (let i = 0; i < devices.length; i += 2) pairs.push(devices.slice(i, i + 2));
    return pairs;
  });
</script>

<div class="cluster" role="group" aria-label="Linked devices syncing through my cloud">
  <div class="cloud">
    <span>My cloud</span>
    <VaultPictogram kind="cloud" />
    <ArrowDownUp class="sync" size={15} aria-hidden="true" />
  </div>
  {#each rows as row}
    <div class="device-row" class:single={row.length === 1}>
      {#if row.length === 2}
        <svg class="fork" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 C50 22 0 6 0 32 M50 0 C50 22 100 6 100 32"
            fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" />
        </svg>
      {/if}
      {#each row as device (device.id)}
        <div class="endpoint">
          <VaultPictogram />
          <span>{device.name}</span>
        </div>
      {/each}
    </div>
  {/each}
</div>

<style>
  .cluster {
    --branch-height:32px;
    width:min(100%, 440px);
    margin:clamp(24px,4vw,40px) auto;
    text-align:center;
    color:var(--signal);
  }
  .cloud, .endpoint {
    display:grid;
    align-content:start;
    justify-items:center;
    gap:8px;
  }
  .cloud span, .endpoint span { font-size:.9rem; font-weight:520; line-height:1.35; }
  .cloud { color:var(--quiet); }
  .cloud :global(.sync) { margin-bottom:3px; color:var(--dim); }
  .device-row {
    position:relative;
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    padding-top:var(--branch-height);
  }
  .device-row:not(:last-child) { padding-bottom:16px; }
  .device-row:not(:last-child)::before, .single::before {
    content:"";
    position:absolute;
    top:0;
    bottom:0;
    left:50%;
    border-left:1px solid var(--rule);
  }
  .fork {
    position:absolute;
    left:25%;
    top:0;
    width:50%;
    height:var(--branch-height);
    overflow:visible;
    color:var(--rule);
  }
  .single { grid-template-columns:minmax(0,1fr); }
  .single::before { height:var(--branch-height); }
  .endpoint { padding-inline:8px; min-width:0; }
  .endpoint span { max-width:100%; overflow-wrap:anywhere; }
</style>
