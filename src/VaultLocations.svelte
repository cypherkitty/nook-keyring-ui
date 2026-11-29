<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Smartphone from "@lucide/svelte/icons/smartphone";
  import CloudMark from "./CloudMark.svelte";
  import VaultCopy from "./VaultCopy.svelte";

  let { vault, account } = $props();
</script>

<figure>
  <figcaption>
    <h2>One vault across your devices</h2>
  </figcaption>

  <div class="locations">
    {#snippet device(label, Icon)}
      <div class="device">
        <div class="device-label"><Icon size={16} aria-hidden="true" />{label}</div>
        <div class="copy"><VaultCopy {vault} caption="Offline copy" /></div>
      </div>
    {/snippet}

    {@render device("This device", Laptop)}
    <div class="sync">
      {#snippet connector()}
        <span class="connector" aria-hidden="true"><ArrowLeftRight size={14} /></span>
      {/snippet}
      {@render connector()}
      <span class="sync-label">
        <span class="cloud-mark"><CloudMark provider={account} size={26} /></span>
        <span>{account || "Your cloud"}</span>
      </span>
      {@render connector()}
      <span class="sr-only">keeps both offline copies in sync.</span>
    </div>
    {@render device("Another device", Smartphone)}
  </div>
</figure>

<style>
  figure {
    margin:0;
    padding:clamp(16px,3vw,24px) 0;
    background:color-mix(in srgb,var(--canvas) 90%,black);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rule) 20%,transparent);
  }
  figcaption h2 { padding-inline:14px; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }

  .locations {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    grid-template-rows:auto auto;
    row-gap:8px;
    margin:24px 0 0;
    --device-inset:14px;
  }
  .device {
    display:grid;
    grid-row:span 2;
    grid-template-rows:subgrid;
    min-width:0;
    padding-inline:var(--device-inset);
  }
  .device:last-child { grid-column:3; grid-row:1 / 3; }
  .device-label {
    display:flex;
    align-items:center;
    justify-content:center;
    gap:6px;
    color:var(--quiet);
    font-size:.82rem;
  }
  .copy {
    display:grid;
    align-items:center;
    padding:12px;
    background:var(--surface);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rule) 55%,transparent);
  }
  .sync {
    grid-column:2;
    grid-row:2;
    display:flex;
    align-items:center;
    gap:8px;
    margin-inline:calc(-1 * var(--device-inset));
  }
  .sync-label {
    position:relative;
    display:grid;
    place-items:center;
    color:var(--ink);
    font-size:.82rem;
    font-weight:520;
  }
  .cloud-mark { display:grid; place-items:center; }
  .sync-label > span:last-child {
    position:absolute;
    top:calc(100% + 3px);
    white-space:nowrap;
  }
  .connector { flex:1; display:flex; align-items:center; gap:3px; color:var(--dim); }
  .connector::before, .connector::after { content:""; flex:1; height:1px; background:var(--rule); }
  @media (max-width:600px) {
    .locations {
      grid-template-columns:minmax(0,1fr);
      grid-template-rows:auto;
      gap:0;
      padding-inline:16px;
      max-width:380px;
      margin:20px auto 0;
    }
    .device, .device:last-child {
      grid-area:auto;
      grid-template-columns:minmax(80px,.7fr) minmax(0,1.3fr);
      grid-template-rows:auto;
      align-items:center;
      padding:0;
    }
    .device-label { justify-content:start; padding-right:8px; }
    .device-label :global(svg) { flex:none; }
    .copy { --vault-gap:8px; --vault-mark-size:32px; padding:8px; }
    .sync {
      grid-area:auto;
      flex-direction:column;
      justify-self:end;
      width:65%;
      height:80px;
      gap:3px;
      margin:0;
    }
    .sync-label { display:flex; align-items:center; gap:6px; }
    .sync-label > span:last-child { position:static; }
    .connector { flex-direction:column; gap:0; }
    .connector::before, .connector::after { width:1px; height:auto; }
    .connector :global(svg) { transform:rotate(90deg); }
  }
</style>
