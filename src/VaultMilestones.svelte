<script>
  import Check from "@lucide/svelte/icons/check";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import WifiOff from "@lucide/svelte/icons/wifi-off";

  let { stage, vault, account, device, onEdit, children } = $props();
</script>

<section class="setup-list" aria-label="Build your keyring">
  <article class="step" class:active={!vault} class:saved={!!vault}>
    <div class="step-number" aria-label={vault ? "Step 1 complete" : "Step 1"}>{#if vault}<Check />{:else}01{/if}</div>
    <div class="gain">
      <div class="device-label"><Laptop />This device</div>
      <h2 id="location-vault" tabindex="-1">Open passwords offline</h2>
      <div class="capability"><Lock />Encrypted here</div>
    </div>
    <div class="step-action">
      {#if stage === "ready"}
        {@render children()}
      {:else}
        <div class="vault-copy"><Lock /><span>{vault}</span><WifiOff aria-label="Available offline" /></div>
      {/if}
    </div>
  </article>

  <article class="step" class:active={!!vault && !device} class:saved={!!device}>
    <div class="step-number" aria-label={device ? "Step 2 complete" : "Step 2"}>{#if device}<Check />{:else}02{/if}</div>
    <div class="gain">
      <div class="device-label"><Phone />{device || "Second device"}</div>
      <h2 id="location-device" tabindex="-1">Keep access if you lose a device</h2>
      <div class="capability"><Cloud />Encrypted sync via your cloud</div>
    </div>
    <div class="step-action">
      {#if stage === "ready"}
        <div class="future-copy"><Lock /><span>Second offline copy</span><span class="status">Up next</span></div>
      {:else if stage === "local"}
        {@render children()}
      {:else}
        {#if device}
          <div class="vault-copy"><Lock /><span>{vault}</span><WifiOff aria-label="Available offline" /></div>
        {/if}
        <div class="account-line" id="location-cloud" tabindex="-1">
          <Cloud /><span id="join-account">{#if !device}On your next device, use <strong>{account}</strong>{:else}{account}{/if}</span>
          {#if !device}<button type="button" onclick={(event) => onEdit(event.currentTarget)} aria-label="Change cloud account">Change</button>{/if}
        </div>
        {#if !device}{@render children()}{/if}
      {/if}
    </div>
  </article>
</section>
