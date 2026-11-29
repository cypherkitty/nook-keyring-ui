<script>
  import ArrowLeftRight from "@lucide/svelte/icons/arrow-left-right";
  import Laptop from "@lucide/svelte/icons/laptop-minimal";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";

</script>

<figure>
  <figcaption>
    <h2>One vault across your devices</h2>
  </figcaption>
  <ul aria-label="Vault locations">
    {#snippet copy(name, Icon, caption, connectionLabel = "")}
      <li>
        <span class="symbol" aria-hidden="true">
          <Icon size={54} strokeWidth={1.25} />
          {#if Icon === Cloud}
            <span class="cloud-lock"><Lock size={15} strokeWidth={2} /></span>
          {:else}
            <span class="password">•••</span>
          {/if}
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
    {@render copy("This device", Laptop, "Passwords offline", "This device syncs both ways through your cloud.")}
    {@render copy("Your cloud", Cloud, "Encrypted sync", "The other device syncs through the same cloud account.")}
    {@render copy("Another device", Phone, "Passwords offline")}
  </ul>
</figure>

<style>
  figure {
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
  .symbol { display:grid; place-items:center; position:relative; width:60px; height:60px; margin-bottom:10px; color:var(--quiet); }
  .cloud-lock { position:absolute; transform:translate(-3px,1px); color:var(--ink); }
  .password {
    position:absolute;
    transform:translateY(-3px);
    padding:0 2px;
    border:1px solid var(--dim);
    color:var(--ink);
    font:12px/10px var(--mono);
    letter-spacing:-1px;
  }
  strong { font-weight:520; font-size:.95rem; overflow-wrap:anywhere; max-width:100%; }
  small { color:var(--quiet); font-size:.78rem; }
</style>
