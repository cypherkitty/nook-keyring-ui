<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import CloudSync from "@lucide/svelte/icons/cloud-sync";
  import FileLock from "@lucide/svelte/icons/file-lock";

  let { vault, account, device } = $props();
</script>

<figure>
  <figcaption>Open the same vault offline on either device</figcaption>
  <ul>
    {#snippet copy(name, Icon, ready, pending)}
      <li class:ready>
        <span class="symbol" aria-hidden="true">
          <Icon size={42} strokeWidth={1.35} />
          <span class="file"><FileLock size={16} /></span>
        </span>
        <strong>{name}</strong>
        <small>{ready ? "Available offline" : pending}</small>
      </li>
    {/snippet}
    {@render copy("This device", Laptop, vault, "After setup")}
    {@render copy(device || "Another device", Phone, device, "After joining")}
  </ul>
  <div class="sync" class:connected={!!account}>
    <CloudSync size={21} strokeWidth={1.6} aria-hidden="true" />
    {account ? `Encrypted sync via ${account}` : "Sync encrypted copies through your cloud"}
  </div>
</figure>

<style>
  figure { margin:18px 0 22px; border:1px solid var(--rule); border-radius:10px; overflow:hidden; background:var(--surface); }
  figcaption { padding:14px 16px 4px; font-size:1rem; font-weight:600; letter-spacing:-.02em; }
  ul { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:12px 0 16px; }
  li { min-width:0; display:grid; justify-items:center; align-content:start; padding-inline:6px; text-align:center; }
  li + li { border-left:1px solid var(--rule); }
  .symbol { display:grid; place-items:center; position:relative; width:56px; height:44px; margin-bottom:6px; color:var(--quiet); }
  .file { position:absolute; right:0; bottom:1px; padding:3px; border:1px dashed var(--quiet); border-radius:4px; background:var(--surface); }
  .ready .file { color:var(--canvas); background:var(--signal); border:1px solid var(--signal); }
  strong { font-size:.92rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
  .sync { display:flex; gap:8px; align-items:center; padding:9px 14px; border-top:1px solid var(--rule); color:var(--quiet); font-size:.83rem; }
  .sync :global(svg) { flex:none; }
  .connected :global(svg) { color:var(--signal); }
</style>
