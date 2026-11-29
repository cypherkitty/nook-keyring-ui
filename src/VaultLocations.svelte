<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import CloudSync from "@lucide/svelte/icons/cloud-sync";
  import FileLock from "@lucide/svelte/icons/file-lock";

  let { vault, account, device, invite, activeStep } = $props();
</script>

<figure>
  <figcaption><h2>Open the same vault offline on either device</h2></figcaption>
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
  figure { margin:0; border:1px solid var(--rule); border-radius:10px; overflow:hidden; background:var(--surface); }
  figcaption { padding:14px 16px 4px; font-size:1rem; font-weight:600; letter-spacing:-.02em; }
  ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:12px 0 16px; }
  li[aria-current] .symbol { color:var(--signal); }
  li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; padding:0 5px; text-align:center; }
  .connection {
    position:absolute;
    top:21px;
    z-index:1;
    left:calc(50% + 31px);
    width:calc(100% - 62px);
    border-top:2px dashed currentColor;
    color:var(--dim);
  }
  .connection.connected { border-top-style:solid; color:var(--signal); }
  .connection::before, .connection::after {
    content:"";
    position:absolute;
    top:-4px;
    width:6px;
    height:6px;
    border:solid currentColor;
    border-width:0 2px 2px 0;
  }
  .connection::before { left:0; transform:rotate(135deg); }
  .connection::after { right:0; transform:rotate(-45deg); }
  .symbol { display:grid; place-items:center; position:relative; width:56px; height:44px; margin-bottom:6px; color:var(--quiet); }
  .file { position:absolute; right:0; bottom:1px; padding:3px; border:1px dashed var(--quiet); border-radius:4px; background:var(--surface); }
  .ready .file { color:var(--canvas); background:var(--signal); border:1px solid var(--signal); }
  strong { font-size:.92rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
