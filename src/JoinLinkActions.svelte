<script>
  import { tick } from "svelte";
  import { renderSVG } from "uqr";
  import { shareableJoinUrl } from "./join-link.js";
  import Copy from "@lucide/svelte/icons/copy";
  import Check from "@lucide/svelte/icons/check";

  let { url } = $props();
  const shareUrl = $derived(shareableJoinUrl(url));
  const qrImage = $derived("data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    renderSVG(shareUrl, { border: 4, ecc: "M", pixelSize: 1 })
  ));
  let copied = $state(false);
  let manualCopy = $state(false);
  let field = $state(null);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      copied = true;
      manualCopy = false;
    } catch {
      copied = false;
      manualCopy = true;
      await tick();
      field?.focus();
      field?.select();
    }
  }
</script>

<div class="handoff">
  <img id="join-qr" tabindex="-1" class="qr" src={qrImage} alt="Scan with your phone camera to open the join link" width="196" height="196" />
  <button class="copy-link" onclick={copyLink}>
    {#if copied}<Check size={16} aria-hidden="true" />{:else}<Copy size={16} aria-hidden="true" />{/if}
    <span aria-live="polite">{copied ? "Link copied" : "Copy join link"}</span>
  </button>
  {#if manualCopy}
    <label for="join-url">Copy this link manually</label>
    <input id="join-url" bind:this={field} value={shareUrl} readonly onclick={(event) => event.currentTarget.select()} />
  {/if}
  <a class="demo-link" href={url}>Preview on this device</a>
</div>

<style>
  .handoff { display:grid; justify-items:center; gap:10px; }
  .qr { display:block; max-width:100%; height:auto; }
  .copy-link { min-height:44px; padding:8px 14px; border:1px solid var(--rule); }
  button { display:flex; align-items:center; justify-content:center; gap:8px; }
  a { color:var(--quiet); font-size:.82rem; }
  label { font-size:.85rem; }
  input { width:100%; min-width:0; padding:9px; border:1px solid var(--rule); font:.8rem var(--mono); }
</style>
