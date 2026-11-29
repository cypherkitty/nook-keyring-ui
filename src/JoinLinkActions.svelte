<script>
  import { tick } from "svelte";
  import { renderSVG } from "uqr";
  import { shareableJoinUrl } from "./join-link.js";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import Copy from "@lucide/svelte/icons/copy";
  import Check from "@lucide/svelte/icons/check";

  let { url, vault, account, backToCloud } = $props();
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

<section class="invitation" aria-labelledby="scan-title">
  <header>
    {@render backToCloud()}
    <span class="identity"><KeyRound size={18} aria-hidden="true" />{vault}</span>
  </header>
  <div class="scan">
    <img id="join-qr" tabindex="-1" src={qrImage} alt="Join link for my other device" width="168" height="168" />
    <div class="instructions">
      <h3 id="scan-title">Continue on my other device</h3>
      <ol class="next-steps" start="4" aria-label="Next steps on my other device">
        <li><span aria-hidden="true">04</span> Scan the code or open the join link.</li>
        <li><span aria-hidden="true">05</span> Sign in to the same {account} account.</li>
      </ol>
      <div class="alternatives">
        <button onclick={copyLink}>
          {#if copied}<Check size={16} aria-hidden="true" />{:else}<Copy size={16} aria-hidden="true" />{/if}
          <span aria-live="polite">{copied ? "Link copied" : "Copy join link"}</span>
        </button>
        <a href={url}>Preview on my device</a>
      </div>
      {#if manualCopy}
        <label for="join-url">Copy this link manually</label>
        <input id="join-url" bind:this={field} value={shareUrl} readonly onclick={(event) => event.currentTarget.select()} />
      {/if}
    </div>
  </div>
</section>

<style>
  .invitation { grid-column:1 / -1; min-width:0; }
  header { display:flex; justify-content:space-between; align-items:center; gap:8px; border-bottom:1px solid var(--rule); padding-bottom:8px; }
  .identity { display:flex; align-items:center; gap:6px; color:var(--quiet); font-size:.82rem; overflow-wrap:anywhere; }
  .identity :global(svg) { flex:none; }
  .scan { display:flex; gap:clamp(16px,3vw,30px); align-items:center; padding-top:20px; }
  img { display:block; flex:none; }
  .instructions { min-width:0; }
  h3 { font-size:clamp(1.15rem,2.6vw,1.5rem); font-weight:550; letter-spacing:-.025em; }
  .next-steps { display:grid; gap:6px; margin-top:10px; text-align:left; color:var(--quiet); font-size:.9rem; }
  .next-steps li { display:grid; grid-template-columns:2ch 1fr; align-items:baseline; gap:10px; }
  .next-steps span { color:var(--dim); font:.76rem var(--mono); }
  .alternatives { display:flex; flex-wrap:wrap; align-items:center; gap:0 16px; margin-top:16px; }
  .alternatives button, a { display:inline-flex; align-items:center; min-height:44px; font-size:.83rem; }
  .alternatives button { gap:7px; padding-inline:10px; border:1px solid var(--rule); }
  a { color:var(--quiet); text-decoration:underline; text-underline-offset:3px; }
  label { display:block; margin:8px 0 4px; font-size:.85rem; }
  input { width:100%; min-width:0; padding:9px; border:1px solid var(--rule); font:.8rem var(--mono); }
  @media (max-width:480px) {
    .scan { flex-direction:column; text-align:center; }
    .alternatives { justify-content:center; margin-top:8px; }
    header :global(.step-number) { display:none; }
    header :global(.back-step) { flex:none; }
    .identity { text-align:right; }
  }
</style>
