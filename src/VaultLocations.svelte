<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";

  let { vault } = $props();
  const vaultName = $derived(vault || "Personal vault");
</script>

<figure>
  <figcaption>
    <h2>One vault across your devices</h2>
  </figcaption>
  <ul aria-label="Vault locations">
    {#snippet location(name, kind, caption, connectionLabel = "")}
      <li>
        <div class="symbol">
          {#if kind === "cloud"}
            <span class="cloud" aria-hidden="true">
              <Cloud size={54} strokeWidth={1.25} />
              <span class="cloud-lock"><Lock size={15} strokeWidth={2} /></span>
            </span>
          {:else}
            <div class="screen" class:laptop={kind === "laptop"} class:phone={kind === "phone"}>
              <span class="vault-copy" title={vaultName}>
                <KeyRound size={18} aria-hidden="true" />
                <span class="copy-name">{vaultName}</span>
              </span>
            </div>
          {/if}
        </div>
        {#if connectionLabel}
          <span class="connection" role="img" aria-label={connectionLabel}>
            <ArrowLeftRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </span>
        {/if}
        <strong>{name}</strong>
        <small>{caption}</small>
      </li>
    {/snippet}
    {@render location("This device", "laptop", "Offline copy", "This device syncs both ways through your cloud.")}
    {@render location("Your cloud", "cloud", "Syncs both copies", "The other device syncs through the same cloud account.")}
    {@render location("Another device", "phone", "Offline copy")}
  </ul>
</figure>

<style>
  figure {
    --node-width:clamp(72px,17vw,136px);
    --node-height:88px;
    margin:0;
    padding:clamp(16px,3vw,24px) 0;
    background:color-mix(in srgb,var(--canvas) 90%,black);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rule) 20%,transparent);
  }
  figcaption h2 { max-width:100%; padding-inline:14px; margin-inline:auto; text-align:center; text-wrap:balance; font-size:clamp(1.6rem,4.1vw,2.7rem); font-weight:440; letter-spacing:-.052em; line-height:1.08; }
  ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:clamp(12px,2.5vh,22px) 0 0; }
  li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; padding:12px 5px 0; text-align:center; }
  .connection {
    position:absolute;
    top:calc(12px + var(--node-height)/2);
    z-index:1;
    left:calc(50% + var(--node-width)/2 + 2px);
    width:calc(100% - var(--node-width) - 4px);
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
  .symbol { display:grid; place-items:center; width:var(--node-width); height:var(--node-height); margin-bottom:10px; color:var(--quiet); }
  .cloud { position:relative; display:grid; place-items:center; }
  .cloud-lock { position:absolute; transform:translate(-3px,1px); color:var(--ink); }
  .screen { position:relative; display:grid; place-items:center; border:2px solid var(--dim); background:var(--canvas); }
  .laptop { width:90%; height:64px; margin-bottom:6px; }
  .laptop::after { content:""; position:absolute; top:calc(100% + 4px); width:112%; height:3px; background:var(--dim); }
  .phone { width:min(100%,78px); height:84px; padding-bottom:4px; }
  .phone::after { content:""; position:absolute; bottom:4px; width:14px; height:2px; background:var(--dim); }
  .vault-copy { width:min(calc(var(--node-width) * .90 - 8px),64px); min-width:0; display:grid; justify-items:center; gap:3px; padding:3px 1px; background:var(--signal); color:var(--canvas); }
  .copy-name { max-width:100%; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; overflow-wrap:anywhere; font-size:.70rem; font-weight:600; line-height:1.2; }
  strong { font-weight:520; font-size:.95rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
