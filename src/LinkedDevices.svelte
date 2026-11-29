<script>
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Plus from "@lucide/svelte/icons/plus";

  let { members, account, onAdd } = $props();
</script>

<section class="roster" aria-labelledby="devices-title">
  <div class="toolbar">
    <div>
      <h2 id="devices-title">Linked devices <span>{members.length + 1}</span></h2>
      <p><Cloud size={15} aria-hidden="true" /> Offline copies · {account} sync</p>
    </div>
    <button id="add-device" onclick={onAdd}><Plus size={16} aria-hidden="true" />Add device</button>
  </div>
  <ul aria-label="Devices with offline copies">
    <li><Laptop size={19} aria-hidden="true" />First device</li>
    {#each members as member (member.id)}
      <li><Lock size={17} aria-hidden="true" />{member.name}</li>
    {/each}
  </ul>
</section>

<style>
  .roster { width:min(100% - 32px, 640px); margin:clamp(24px,5vw,54px) auto; }
  .toolbar { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
  h2 { display:flex; align-items:center; gap:10px; font-size:clamp(1.45rem,4vw,2rem); letter-spacing:-.04em; }
  h2 span { color:var(--quiet); font:.875rem var(--mono); letter-spacing:normal; }
  p, button, li { display:flex; align-items:center; gap:8px; }
  p { color:var(--quiet); font-size:.86rem; margin-top:4px; }
  button { min-height:44px; padding:8px 14px; background:var(--signal); color:var(--canvas); font-weight:600; }
  ul { margin-top:22px; border-top:1px solid var(--rule); }
  li { min-height:48px; padding:10px 2px; border-bottom:1px solid var(--rule); overflow-wrap:anywhere; }
  li :global(svg) { flex:none; width:22px; color:var(--quiet); }
</style>
