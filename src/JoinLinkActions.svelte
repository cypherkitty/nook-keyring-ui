<script>
  import { tick } from "svelte";
  import Copy from "@lucide/svelte/icons/copy";
  import Check from "@lucide/svelte/icons/check";

  let { url } = $props();
  let copied = $state(false);
  let manualCopy = $state(false);
  let field = $state(null);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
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
  <button class="primary" id="copy-join-link" onclick={copyLink}>
    {#if copied}<Check size={16} aria-hidden="true" />{:else}<Copy size={16} aria-hidden="true" />{/if}
    <span aria-live="polite">{copied ? "Link copied" : "Copy join link"}</span>
  </button>
  {#if manualCopy}
    <label for="join-url">Copy this link manually</label>
    <input id="join-url" bind:this={field} value={url} readonly onclick={(event) => event.currentTarget.select()} />
  {/if}
  <a class="demo-link" href={url}>Preview on this device</a>
</div>

<style>
  .handoff { display:grid; justify-items:end; gap:10px; }
  button { display:flex; align-items:center; justify-content:center; gap:8px; }
  a { color:var(--quiet); font-size:.82rem; }
  label { font-size:.85rem; }
  input { width:100%; min-width:0; padding:9px; border:1px solid var(--rule); font:.8rem var(--mono); }
  @media (max-width:540px) {
    .handoff { justify-items:stretch; }
    a { justify-self:center; }
  }
</style>
