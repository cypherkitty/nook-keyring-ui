<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Cloud from "@lucide/svelte/icons/cloud";
  import VaultCopy from "./VaultCopy.svelte";

  let { stage, vault, account, device, onEdit, children } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="keyring">
  <header class="heading">
    <h1 id="vault-identity" tabindex="-1">My keyring</h1>
    <span role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
  </header>
  <div class="workspace">
    <div class="location"><Laptop size={17} aria-hidden="true" />This device</div>
    <div class="vault-body">
      <VaultCopy {vault} pending={!vault} caption={vault ? "Available offline on this device" : "Your encrypted offline vault"} />
      {#if stage === "ready"}
        <p id="device-setup-purpose">Start your keyring here. You can sync this vault through your own cloud later.</p>
        {@render children()}
      {:else}
        <section class="storage" id="location-cloud" tabindex="-1" aria-labelledby="storage-name">
          <div class="storage-heading">
            <Cloud size={19} aria-hidden="true" />
            <h2 id="storage-name">{account || "My cloud storage"}</h2>
            {#if account && !device}
              <button class="demo-link" aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change</button>
            {/if}
          </div>
          {#if !account}
            <p>Keep an encrypted copy in your cloud so another device can join.</p>
            {@render children()}
          {:else if !device}
            <p id="handoff" tabindex="-1">On your other device, open Nook and connect this same account to get an offline copy.</p>
            <a href="#second-device">Try the join flow</a>
          {:else}
            <p><strong>{device}</strong> has an offline copy through this account.</p>
          {/if}
        </section>
      {/if}
    </div>
  </div>
</section>

<style>
  .keyring { max-width:640px; margin:auto; }
  .heading, .location, .storage-heading { display:flex; align-items:center; gap:9px; }
  .heading { justify-content:space-between; margin-bottom:15px; }
  h1 { font-size:clamp(1.7rem,3vw,2.1rem); font-weight:580; letter-spacing:-.055em; }
  .heading span { color:#d4c9d4; font-size:.82rem; }
  .workspace { overflow:hidden; border-radius:12px; background:var(--surface); color:var(--ink); }
  .location { padding:13px clamp(20px,4vw,32px); border-bottom:1px solid var(--rule); color:var(--quiet); font-size:.84rem; }
  .vault-body { padding:clamp(20px,4vw,32px); }
  .vault-body :global(.vault-file strong) { font-size:1.65rem; letter-spacing:-.05em; }
  p { margin:16px 0; max-width:52ch; color:var(--quiet); line-height:1.5; overflow-wrap:anywhere; }
  .storage { border-top:1px solid var(--rule); margin-top:22px; padding-top:20px; }
  .storage-heading :global(svg) { flex:none; }
  h2 { overflow-wrap:anywhere; font-size:1rem; font-weight:600; }
  .storage p { margin:7px 0 14px; }
  .storage p:last-child { margin-bottom:0; }
  .storage button.demo-link { margin-left:auto; }
  .storage a { color:var(--signal); font-weight:550; font-size:.88rem; text-decoration:underline; text-underline-offset:3px; }
</style>
