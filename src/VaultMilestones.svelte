<script>
  import Check from "@lucide/svelte/icons/check";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";

  let { stage, vault, account, onEdit, children } = $props();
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
        <div class="vault-copy"><Lock /><span>{vault}</span></div>
      {/if}
    </div>
  </article>

  <article class="step" class:active={!!vault}>
    <div class="step-number" aria-label="Step 2">02</div>
    <div class="gain">
      <div class="device-label"><Phone />Second device</div>
      <h2 id="location-device" tabindex="-1">Keep access if you lose a device</h2>
      <div class="capability"><Cloud />Encrypted sync via your cloud</div>
    </div>
    <div class="step-action">
      {#if stage === "ready"}
        <div class="future-copy"><Lock /><span>Second offline copy</span><span class="status">Up next</span></div>
      {:else if stage === "local"}
        {@render children()}
      {:else}
        <div class="account-line" id="location-cloud" tabindex="-1">
          <Cloud /><span id="join-account">On your next device, use <strong>{account}</strong></span>
          <button type="button" onclick={(event) => onEdit(event.currentTarget)} aria-label="Change cloud account">Change</button>
        </div>
        {@render children()}
      {/if}
    </div>
  </article>
</section>
