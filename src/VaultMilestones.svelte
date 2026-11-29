<script>
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import { Button } from "$lib/components/ui/button";
  import VaultAccess from "./VaultAccess.svelte";

  let { stage, vault, account, device, selected, onChoose, onEdit, children } = $props();
  const preview = $derived(stage === "ready");
  const configureCloud = $derived(stage === "local" && selected !== "vault");
  const inspectAccount = $derived(!!account && selected === "cloud");
</script>

<div class="configurator">
  <section class="settings-sheet" aria-label="Vault configuration">
    {#if preview}
      <h2 tabindex="-1" id="setup-title">Create your local vault</h2>
      <p class="sheet-note">Keep your passwords here, encrypted and available offline. Next, link a second device through your own cloud account.</p>
      {@render children()}
    {:else if configureCloud}
      <h2 id="location-cloud" tabindex="-1">Connect your own storage</h2>
      <p class="sheet-note">Your local vault is ready. Your cloud account will hold the encrypted copy your devices use to sync.</p>
      <div id="location-device" tabindex="-1">{@render children()}</div>
    {:else if inspectAccount}
      <h2 id="location-cloud" tabindex="-1">Your cloud account</h2>
      <p class="account-detail"><Lock aria-hidden="true" />{account}</p>
      <p class="sheet-note">Your storage holds an encrypted copy. Each linked device keeps its own offline vault.</p>
      {#if !device}
        <Button class="action" onclick={() => onChoose("device")}>Continue linking</Button>
        <button class="sheet-link" onclick={(event) => onEdit(event.currentTarget)}>Change cloud account</button>
      {/if}
    {:else if stage === "cloud" && selected === "device"}
      <h2 id="location-device" tabindex="-1">Bring in your second device</h2>
      <p class="sheet-note" id="join-account">Open Nook on that device with <strong>{account}</strong> to get its own offline copy.</p>
      {@render children()}
    {:else}
      <h2 id={selected === "device" ? "location-device" : "location-vault"} tabindex="-1">{device ? "Your vault is on both devices" : "Your local vault is ready"}</h2>
      <p class="sheet-note">{device ? "Either device can open your passwords offline. Changes sync through your own cloud account." : "Your passwords can stay here, encrypted and available offline."}</p>
      {#if !account}
        <Button class="action" onclick={() => onChoose("cloud")}>Link another device</Button>
        <p class="action-hint">Add a second offline copy through your own cloud.</p>
      {:else if !device}
        <Button class="action" onclick={() => onChoose("device")}>Continue linking</Button>
      {/if}
    {/if}
  </section>

  <VaultAccess {vault} {account} {device} {onChoose} />
</div>
