<script>
  import Vault from "@lucide/svelte/icons/vault";
  import Cloud from "@lucide/svelte/icons/cloud";
  import HardDrive from "@lucide/svelte/icons/hard-drive";
  let { vault, holder, kind, pending = false } = $props();
</script>

<div class="document" class:pending>
  <div class="cover" aria-hidden="true"><Vault size={34} strokeWidth={1.4}/></div>
  <div class="details">
    <span class="location">
      {#if kind === "cloud"}<Cloud size={14} aria-hidden="true" /> Found in {holder}
      {:else}<HardDrive size={14} aria-hidden="true" /> {holder}{/if}
    </span>
    <h2>{vault || "Personal vault"}</h2>
    <p>{pending ? "Ready to create" : kind === "cloud" ? "Encrypted copy" : "Available offline"}</p>
  </div>
</div>

<style>
  .document { display: flex; align-items: center; gap: 20px; min-width: 0; }
  .cover { display: grid; place-items: center; flex: none; width: 62px; height: 76px; border-left: 5px solid #ef8745; color: #ffbb89; background: #292c27; }
  .pending .cover { color: #686c60; background: #e3e5db; border: 1px dashed #949888; border-left: 5px solid #b5baac; }
  .details { min-width: 0; overflow-wrap: anywhere; }
  h2 { margin: 5px 0 1px; font: 580 clamp(1.55rem,4vw,2.4rem)/1.07 var(--sans); letter-spacing: -.05em; }
  p { color: #515849; font-size: .88rem; }
  .location { display: flex; align-items: center; gap: 6px; font: .76rem/1.4 var(--mono); color: #50554b; }
  .location :global(svg) { flex: none; }
  @media (max-width: 450px) { .document { gap: 13px; } .cover { width: 48px; height: 62px; } }
  @media(prefers-reduced-motion: no-preference) {
    .document:not(.pending) { animation: receive .25s ease-out; }
    @keyframes receive { from { opacity: .65; transform: translateY(-5px); } }
  }
</style>
