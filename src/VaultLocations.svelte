<script>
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
          <span class="connection" role="img" aria-label={connectionLabel}></span>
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
    margin:0;
    padding:clamp(20px,4vw,32px) 0;
    border-radius:16px;
    background:color-mix(in srgb,var(--canvas) 72%,black);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rule) 45%,transparent);
  }
  figcaption h2 { max-width:100%; padding-inline:14px; margin-inline:auto; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:clamp(24px,5vh,46px) 0 0; }
  li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; padding:12px 5px 0; text-align:center; }
  .connection {
    position:absolute;
    top:42px;
    z-index:1;
    left:calc(50% + 34px);
    width:calc(100% - 68px);
    border-top:1px solid currentColor;
    color:var(--dim);
  }
  .connection::before, .connection::after {
    content:"";
    position:absolute;
    top:-3px;
    width:6px;
    height:6px;
    border:solid currentColor;
    border-width:0 1px 1px 0;
  }
  .connection::before { left:0; transform:rotate(135deg); }
  .connection::after { right:0; transform:rotate(-45deg); }
  .symbol { display:grid; place-items:center; position:relative; width:60px; height:60px; border-radius:50%; border:1px solid var(--rule); margin-bottom:10px; color:var(--quiet); }
  .file { position:absolute; right:-1px; bottom:0; padding:3px; border:1px solid var(--dim); border-radius:4px; background:var(--surface); }
  strong { font-weight:520; font-size:.95rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
