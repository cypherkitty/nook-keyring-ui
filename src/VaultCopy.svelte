<script>
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";

  let { vault, holder, kind, pending = false } = $props();
  const Icon = $derived(kind === "cloud" ? Cloud : kind === "phone" ? Phone : Laptop);
</script>

<div class="copy" class:pending class:remote={kind === "cloud"}>
  <div class="seal"><Lock size={23} strokeWidth={1.6} aria-hidden="true" /></div>
  <div class="details">
    <span class="holder"><Icon size={14} aria-hidden="true" />{holder}</span>
    <strong>{vault || "Personal vault"}</strong>
    <span class="type">{pending ? "Offline copy after setup" : kind === "cloud" ? "Encrypted sync copy" : "Available offline"}</span>
  </div>
</div>

<style>
  .copy { display: flex; align-items: stretch; border: 1px solid #dedfd6; background: #eaece3; color: #222a22; min-width: 0; }
  .seal { display: grid; place-items: center; flex: none; width: 54px; color: #81471d; border-right: 1px solid #bdbfb4; background: #e4e5d9; }
  .details { display: grid; gap: 3px; padding: 12px 14px; min-width: 0; }
  .holder { display: flex; gap: 6px; align-items: center; font: .73rem/1.4 var(--mono); overflow-wrap: anywhere; }
  .holder :global(svg) { flex: none; }
  strong { font: 610 1.15rem/1.2 var(--sans); letter-spacing: -.035em; overflow-wrap: anywhere; }
  .type { color: #4d584a; font-size: .81rem; }
  .remote { background: #35322c; color: #f8ede1; border-color: #7c6c59; }
  .remote .seal { background: #3f372d; color: #ffc998; border-color: #74634f; }
  .remote .type { color: #dbcbb9; }
  .pending { background: transparent; border: 1px dashed #73756b; color: #dfdfd6; }
  .pending .seal { background: transparent; color: #a9aa9e; border-right: 1px dashed #73756b; }
  .pending .type { color: #b9bcb1; }
  @media(prefers-reduced-motion: no-preference) {
    .copy:not(.pending) { animation: receive .3s ease-out; }
    @keyframes receive { from { opacity: .5; transform: translateY(-6px); } }
  }
</style>
