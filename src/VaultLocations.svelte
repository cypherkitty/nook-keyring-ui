<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import CloudSync from "@lucide/svelte/icons/cloud-sync";
  import FileLock from "@lucide/svelte/icons/file-lock";

</script>

<figure>
  <figcaption>
    <h2>One vault across your devices</h2>
  </figcaption>
  <ul aria-label="Vault locations">
    {#snippet copy(name, Icon, caption, connectionLabel = "")}
      <li>
        <span class="symbol" aria-hidden="true">
          <Icon size={42} strokeWidth={1.35} />
          <span class="file"><FileLock size={16} /></span>
        </span>
        {#if connectionLabel}
          <span class="connection" role="img" aria-label={connectionLabel}>
            <ArrowLeftRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </span>
        {/if}
        <strong>{name}</strong>
        <small>{caption}</small>
      </li>
    {/snippet}
    {@render copy("This device", Laptop, "Offline copy", "This device syncs both ways through your cloud.")}
    {@render copy("Your cloud", CloudSync, "Encrypted sync", "The other device syncs through the same cloud account.")}
    {@render copy("Another device", Phone, "Offline copy")}
  </ul>
</figure>

<style>
  figure {
    /* Trim the frame while keeping the icon centers on the workspace grid. */
    --panel-inset:max(4px,calc(100cqi / 6 - 72px));
    margin:0 var(--panel-inset);
    padding:clamp(16px,3vw,24px) 0;
    background:color-mix(in srgb,var(--canvas) 72%,black);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rule) 45%,transparent);
  }
  figcaption h2 { max-width:100%; padding-inline:14px; margin-inline:auto; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:clamp(12px,2.5vh,22px) calc(0px - var(--panel-inset)) 0; }
  li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; padding:12px 5px 0; text-align:center; }
  .connection {
    position:absolute;
    top:42px;
    z-index:1;
    left:calc(50% + 34px);
    width:calc(100% - 68px);
    display:grid;
    grid-template-columns:1fr auto 1fr;
    align-items:center;
    gap:clamp(2px,0.5vw,6px);
    transform:translateY(-50%);
    color:var(--quiet);
  }
  .connection::before, .connection::after {
    content:"";
    height:1px;
    background:var(--rule);
  }
  .symbol { display:grid; place-items:center; position:relative; width:60px; height:60px; border:1px solid var(--rule); margin-bottom:10px; color:var(--quiet); }
  .file { position:absolute; right:-1px; bottom:0; padding:3px; border:1px solid var(--dim); background:var(--surface); }
  strong { font-weight:520; font-size:.95rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
