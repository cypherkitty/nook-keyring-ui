<script>
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Cloud from "@lucide/svelte/icons/cloud";
  let { vault, holder, kind, pending = false } = $props();
</script>

<div class="copy" class:pending>
  <span class="seal"><Lock size={20} strokeWidth={1.6} aria-hidden="true"/></span>
  <div class="details">
    <strong>{vault || "Personal vault"}</strong>
    <span>{pending ? "Will be stored here" : kind === "cloud" ? "Encrypted sync copy" : "Available offline"}</span>
  </div>
  {#if kind === "cloud"}<small><Cloud size={13} aria-hidden="true"/>{holder}</small>{/if}
</div>

<style>
  .copy { margin: 22px 0; padding: 15px 0; display: flex; flex-wrap: wrap; gap: 8px 13px; align-items: center; border-block: 1px solid var(--rule); }
  .seal { display: grid; place-items: center; flex: none; width: 40px; height: 44px; border-radius: 7px; color: var(--signal); background: #efe5ec; }
  .pending .seal { color: #796674; background: #f4eef2; }
  .details { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  strong, span { display: block; }
  strong { font-size: 1.05rem; }
  .details span, small { color: var(--quiet); font-size: .85rem; }
  small { display: flex; align-items: center; gap: 5px; overflow-wrap: anywhere; }
  small :global(svg) { flex: none; }
</style>
