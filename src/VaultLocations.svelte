<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import CloudSync from "@lucide/svelte/icons/cloud-sync";
  import FileLock from "@lucide/svelte/icons/file-lock";

  let { vault, account, device, invite, activeStep } = $props();
</script>

<figure>
  <figcaption>
    <h2><span>One vault on your devices.</span> <span>In sync through your cloud.</span></h2>
  </figcaption>
  <ul aria-label="Vault locations">
    {#snippet copy(index, name, Icon, ready, caption, connection = null)}
      <li class:ready aria-current={activeStep === index ? "step" : undefined}>
        <span class="symbol" aria-hidden="true">
          <Icon size={42} strokeWidth={1.35} />
          <span class="file"><FileLock size={16} /></span>
        </span>
        {#if connection}
          <span class="connection" class:connected={connection.active} role="img" aria-label={connection.label}></span>
        {/if}
        <strong>{name}</strong>
        <small>{caption}</small>
      </li>
    {/snippet}
    {@render copy(0, "This device", Laptop, vault, vault ? "Available offline" : "After setup", {
      active: !!account,
      label: account ? `This device syncs both ways with ${account}.` : "Connect your cloud to sync this device’s vault."
    })}
    {@render copy(1, account || "Your cloud", CloudSync, account, "Encrypted sync", {
      active: !!device,
      label: device ? `${device} syncs both ways with ${account}.` : "The other device will sync through your cloud after joining."
    })}
    {@render copy(2, device || "Another device", Phone, device, device ? "Available offline" : invite ? "Waiting to join" : "After joining")}
  </ul>
</figure>

<style>
  figure { margin:0; }
  figcaption h2 { max-width:100%; margin-inline:auto; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  h2 span { display:block; }
  ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:clamp(24px,5vh,46px) 0 0; }
  li[aria-current] { background:var(--setup-highlight); border-radius:14px 14px 0 0; }
  li[aria-current] .symbol { color:var(--signal); border-color:var(--signal); }
  li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; padding:12px 5px 0; text-align:center; }
  .connection {
    position:absolute;
    top:42px;
    z-index:1;
    left:calc(50% + 34px);
    width:calc(100% - 68px);
    border-top:1px dashed currentColor;
    color:var(--dim);
  }
  .connection.connected { border-top-style:solid; color:var(--signal); }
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
  .file { position:absolute; right:-1px; bottom:0; padding:3px; border:1px dashed var(--quiet); border-radius:4px; background:var(--surface); }
  .ready .file { color:var(--canvas); background:var(--signal); border:1px solid var(--signal); }
  strong { font-weight:520; font-size:.95rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
