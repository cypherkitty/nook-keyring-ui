<script>
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Devices from "@lucide/svelte/icons/monitor-smartphone";
  import Sync from "@lucide/svelte/icons/arrow-left-right";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import { Button } from "$lib/components/ui/button";
  import { Progress } from "$lib/components/ui/progress";
  import KeyringScene from "./KeyringScene.svelte";

  let { stage, vault, account, device, lastAttachment, plan = $bindable(), selected, onChoose, onEdit, children } = $props();
  const choosing = $derived(stage === "ready");
  const configureCloud = $derived(stage === "local" && selected !== "vault");
  const inspectAccount = $derived(!!account && selected === "cloud");
  const paired = $derived(choosing ? plan === "linked" : !!account || configureCloud);
  const artStage = $derived(choosing ? (paired ? "linked" : "local") : stage);
  const locations = $derived([
    { id: "vault", label: "This device", role: "Encrypted offline vault", icon: Laptop, saved: !!vault },
    { id: "cloud", label: "Your cloud account", role: paired ? "Encrypted sync copy" : "Not connected", icon: Cloud, saved: !!account },
    { id: "device", label: device || "Second device", role: paired ? "Offline vault copy" : "Not linked", icon: Phone, saved: !!device },
  ]);
</script>

<div class="configurator">
  <section class="settings-sheet" aria-label="Vault configuration">
    {#if choosing}
      <h2 tabindex="-1" id="setup-title">Where will you use your vault?</h2>
      <fieldset class="mode-list">
        <legend class="sr-only">Choose where to use your passwords</legend>
        <label class="mode" class:chosen={plan === "local"}>
          <Laptop aria-hidden="true" />
          <span><strong>Just this device</strong><small>Open passwords offline. Nothing goes to the cloud.</small></span>
          <input type="radio" name="vault-mode" value="local" bind:group={plan} />
        </label>
        <label class="mode" class:chosen={plan === "linked"}>
          <Devices aria-hidden="true" />
          <span><strong>This device and another</strong><small>Sync through your own cloud. Keep access if you lose one device.</small></span>
          <input type="radio" name="vault-mode" value="linked" bind:group={plan} />
        </label>
      </fieldset>
      {@render children()}
    {:else if configureCloud}
      <h2 id="location-cloud" tabindex="-1">Connect your own storage</h2>
      <p class="sheet-note">Your local vault is ready. Your cloud account will hold the encrypted copy your devices use to sync.</p>
      <div id="location-device" tabindex="-1">{@render children()}</div>
      <button class="sheet-link" onclick={() => onChoose("vault")}>Keep this vault local</button>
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

  <section class="object-view" aria-label="Vault storage layout">
    <div class="object-header">
      <h2>{choosing ? "Keyring preview" : "Your keyring"}</h2>
      <span aria-live="polite">{choosing ? (paired ? "Two-device setup" : "Local setup") : device ? "In sync" : account ? "Storage connected" : "Local only"}</span>
    </div>
    <div class="object-stage"><KeyringScene stage={artStage} attach={!choosing && lastAttachment === "vault"} /></div>
    <div class="storage-path">
      {#each locations as place, index (place.id)}
        <button type="button" class="place" class:included={index === 0 || paired} class:saved={place.saved}
          aria-label={'Inspect ' + place.label + ', ' + place.role} onclick={() => onChoose(place.id)}>
          <span class="place-icon"><place.icon aria-hidden="true" /><Lock class="place-lock" aria-hidden="true" /></span>
          <strong title={place.label}>{place.label}</strong><small>{place.role}</small>
          <Progress class="place-progress" value={place.saved ? 1 : 0} max={1} aria-hidden="true" />
          {#if place.saved}<Check class="saved-mark" aria-hidden="true" />{/if}
          {#if index > 0}<Sync class="bridge" aria-hidden="true" />{/if}
        </button>
      {/each}
    </div>
  </section>
</div>
