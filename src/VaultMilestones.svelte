<script>
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Sync from "@lucide/svelte/icons/arrow-left-right";
  import Forward from "@lucide/svelte/icons/arrow-right";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import { Button } from "$lib/components/ui/button";
  import { Progress } from "$lib/components/ui/progress";
  import KeyringScene from "./KeyringScene.svelte";

  let { stage, vault, account, device, lastAttachment, preview = $bindable(false), selected, onChoose, onEdit, children } = $props();
  const locations = $derived([
    { id: "vault", name: "This device", icon: Laptop, saved: !!vault, role: "Offline vault" },
    { id: "cloud", name: "Your cloud account", icon: Cloud, saved: !!account, role: "Encrypted sync copy" },
    { id: "device", name: device || "Second device", icon: Phone, saved: !!device, role: "Offline vault" },
  ]);
  const linking = $derived(!!vault && !device && (selected === "cloud" || selected === "device"));
</script>

<div class="keyring-desk">
  <section class="studio" class:preview aria-label="Keyring and sync path">
    <div class="scene-head">
      <h2 aria-live="polite">{preview ? "Preview · This device is lost" : "Your devices"}</h2>
      {#if !device}
        <button type="button" class="preview-toggle" aria-pressed={preview}
          onclick={() => preview = !preview}>
          {preview ? "Back to my keyring" : "Why link a device?"} <Forward aria-hidden="true" />
        </button>
      {/if}
    </div>
    <div class="ring-view"><KeyringScene stage={preview ? "linked" : stage} attach={!preview && lastAttachment === "vault"} /></div>
    <div class="sync-path" aria-label="Vault locations">
      {#each locations as place, i (place.id)}
        <button type="button" class="route-stop" class:saved={place.saved} class:active={!preview && selected === place.id}
          aria-label={'Inspect ' + place.name + ', ' + place.role} onclick={() => onChoose(place.id)}>
          <span class="route-icon" class:unavailable={preview && place.id === "vault"}>
            <place.icon aria-hidden="true" strokeWidth={1.5} />
            <Lock class="small-lock" aria-hidden="true" />
          </span>
          <strong title={place.name}>{place.name}</strong>
          <small>{preview && place.id === "vault" ? "Unavailable" : preview && place.id === "device" ? "Still opens offline" : place.role}</small>
          <Progress class="route-meter" value={place.saved ? 1 : 0} max={1} aria-hidden="true" />
          {#if i > 0}<Sync class="route-arrow" aria-hidden="true" />{/if}
        </button>
      {/each}
    </div>
  </section>

  <section class="setup-steps" aria-label="Vault setup">
    <div class="setup-heading">
      <h2>Vault setup</h2>
      <span role="progressbar" aria-label="Setup progress" aria-valuemin="0" aria-valuemax="2"
        aria-valuenow={device ? 2 : vault ? 1 : 0}>{device ? 2 : vault ? 1 : 0} of 2 complete</span>
    </div>
    <ol class="journey">
      <li class:complete={!!vault} class:working={!vault}>
        <span class="step-index" aria-hidden="true">{#if vault}<Check />{:else}1{/if}</span>
        <div class="step-content">
          <h3 id="location-vault" tabindex="-1">{vault ? "Your local vault is ready" : "Keep passwords on this device"}</h3>
          <p>{vault ? "You can open your passwords here, even offline." : "Create an encrypted vault you can open offline. No cloud account needed."}</p>
          {#if stage === "ready"}{@render children()}{/if}
        </div>
      </li>
      <li class:complete={!!device} class:working={linking}>
        <span class="step-index" aria-hidden="true">{#if device}<Check />{:else}2{/if}</span>
        <div class="step-content">
          {#if !account}<small class="optional">Optional</small>{/if}
          <h3 id="location-device" tabindex="-1">{device ? "Your vault is on both devices" : "Keep a second copy"}</h3>
          {#if device}
            <p>If one device is unavailable, your passwords still open on the other.</p>
          {:else if stage === "cloud" && selected !== "cloud"}
            <p id="join-account">Open Nook on your other device with <strong>{account}</strong> to get its own offline vault.</p>
            {@render children()}
          {:else if selected === "cloud" || (selected === "device" && stage === "local")}
            <h4 id="location-cloud" tabindex="-1">Your cloud account</h4>
            <p>{account ? account : "Your storage holds only an encrypted copy and keeps changes in sync between devices."}</p>
            {#if stage === "local"}{@render children()}
            {:else if account}<Button class="secondary-action" onclick={(event) => onEdit(event.currentTarget)}>Change cloud account</Button>
              <Button class="secondary-action" onclick={() => onChoose("device")}>Continue linking <Forward /></Button>
            {/if}
          {:else}
            <p>If you lose this device, you can still open your passwords on the other. Your own cloud keeps them in sync.</p>
            {#if stage === "local"}
              <Button class="secondary-action" onclick={() => onChoose("cloud")}>Link another device <Forward /></Button>
            {/if}
          {/if}
          {#if device && selected === "cloud"}<p id="location-cloud" tabindex="-1"><Lock class="inline-icon" /> {account}</p>{/if}
        </div>
      </li>
    </ol>
  </section>
</div>
