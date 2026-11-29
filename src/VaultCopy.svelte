<script>
  import Download from "@lucide/svelte/icons/download";
  import FileLock from "@lucide/svelte/icons/file-lock-2";
  import Cloud from "@lucide/svelte/icons/cloud";
  import HardDrive from "@lucide/svelte/icons/hard-drive";
  let { vault = "", holder, kind, account = "", pending = false } = $props();
  const receiving = $derived(kind !== "local");
  const Icon = $derived(kind === "inbox" ? Download : FileLock);
</script>

<section class="transfer" aria-label="Vault copy">
  <header>
    <div class="file" aria-hidden="true"><Icon size={38} strokeWidth={1.4}/></div>
    <div><h2>{kind === "inbox" ? "Receive your vault" : vault || "Personal vault"}</h2>
      <p>{kind === "inbox" ? "Connect the same account to find your copy." : pending ? "New offline vault" : kind === "cloud" ? "Encrypted sync copy" : "Available offline"}</p>
    </div>
  </header>
  <dl>
    <div><dt>{receiving ? "From cloud" : "Local device"}</dt>
      <dd>{#if receiving}<Cloud size={16} aria-hidden="true"/>{account}{:else}<HardDrive size={16} aria-hidden="true"/>{holder}{/if}</dd>
    </div>
    <div><dt>{kind === "phone" ? "Saved offline on" : receiving ? "Save offline on" : "Cloud storage"}</dt>
      <dd>{#if receiving}<HardDrive size={16} aria-hidden="true"/>{holder}{:else}<Cloud size={16} aria-hidden="true"/>{account || "Not connected"}{/if}</dd>
    </div>
  </dl>
</section>

<style>
  .transfer { padding: clamp(22px,3.6vw,38px) var(--tray-pad) 22px; }
  header { display: flex; gap: 17px; align-items: center; }
  .file { flex: none; display: grid; place-items: center; width: 64px; height: 70px; color: #ecf4ff; background: var(--signal); }
  h2 { font: 630 clamp(1.65rem,4vw,2.6rem)/1.05 var(--sans); letter-spacing: -.055em; overflow-wrap: anywhere; }
  p { color: var(--quiet); margin-top: 5px; font-size: .92rem; }
  dl { display: flex; flex-wrap: wrap; gap: 14px 32px; margin-top: 23px; border-top: 1px solid var(--rule); padding-top: 15px; }
  dl div { flex: 1 1 150px; min-width: 0; }
  dt { color: var(--quiet); font: .7rem var(--mono); margin-bottom: 5px; }
  dd { display: flex; align-items: center; gap: 7px; font-size: .96rem; overflow-wrap: anywhere; }
  dd :global(svg) { flex: none; color: #465d79; }
  @media(max-width: 460px) { .file { width: 48px; height: 56px; } dl { gap: 12px; } dl div { flex-basis: 112px; } }
</style>
