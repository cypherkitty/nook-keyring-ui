<script>
  import { Tabs } from "bits-ui";
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Sync from "@lucide/svelte/icons/arrow-left-right";
  import Forward from "@lucide/svelte/icons/arrow-right";
  import Lock from "@lucide/svelte/icons/lock-keyhole";
  import Pencil from "@lucide/svelte/icons/pencil";
  import { Button } from "$lib/components/ui/button";
  import { Progress } from "$lib/components/ui/progress";
  import KeyringScene from "./KeyringScene.svelte";

  let { stage, vault, account, device, lastAttachment, selected = $bindable(), onEdit, onResume, children } = $props();

  const locations = $derived([
    {
      id: "vault", name: "This device", icon: Laptop, identity: vault,
      status: vault ? "Available offline" : "Encrypt passwords here",
      current: stage === "ready",
      title: vault ? "Your vault is ready on this device" : "Name your vault",
    },
    {
      id: "cloud", name: "Your cloud account", icon: Cloud, identity: account,
      status: account ? "Encrypted copy saved" : "Sync an encrypted copy",
      current: stage === "local",
      title: account ? "Your connected storage" : "Sync through your own cloud",
    },
    {
      id: "device", name: device || "Second device", icon: Phone, identity: device,
      status: device ? "Available offline" : "Open your vault offline",
      current: stage === "cloud",
      title: device ? "Your vault is on both devices" : "Link your second device",
    },
  ]);
</script>

<Tabs.Root class="setup-workspace" bind:value={selected}>
  <div class="setup-goals">
    <div class="setup-goal" class:reached={!!vault}>
      <span class="goal-index" aria-hidden="true">{#if vault}<Check aria-hidden="true" />{:else}1{/if}</span>
      <div>
        <h3><span class="sr-only">Step 1. </span>{vault ? "Local vault created" : "Create a local vault"}</h3>
        <p>Open your passwords offline.</p>
      </div>
    </div>
    <div class="setup-goal" class:reached={!!device}>
      <span class="goal-index" aria-hidden="true">{#if device}<Check aria-hidden="true" />{:else}2{/if}</span>
      <div>
        <h3><span class="sr-only">Step 2. </span>{device ? "Second device linked" : "Link a second device"}{#if !account}<small>Optional</small>{/if}</h3>
        <p>Keep access to your passwords if you lose this device.</p>
      </div>
    </div>
  </div>
  <Tabs.List class="progress-menu" aria-label="Keyring setup progress">
    {#each locations as location, index (location.id)}
      {@const state = location.identity ? "done" : location.current ? "current" : "waiting"}
      {@const detail = location.id === "device" ? vault : location.identity}
      <div class="checkpoint" role="presentation" data-location={location.id}
        data-status={state} data-selected={selected === location.id}>
        <Tabs.Trigger value={location.id} class="checkpoint-button"
          aria-current={location.current ? "step" : undefined}>
          <span class="copy-symbol" aria-hidden="true">
            <location.icon class="location-icon" strokeWidth={1.25} />
            <Lock class="copy-mark" strokeWidth={2} />
          </span>
          <span class="checkpoint-label">
            <span class:named-device={location.id === "device" && !!device} title={location.name}>{location.name}</span>
            {#if location.identity}<Check class="saved-check" strokeWidth={2.7} aria-hidden="true" />{/if}
          </span>
          <span class="checkpoint-detail">
            <span class="sr-only">{state === "done" ? "Complete" : location.current ? "Current" : "Waiting"}. </span>
            <span>{location.status}</span>
            {#if location.identity}
              <span class="checkpoint-identity" title={detail}> · {detail}</span>
            {/if}
          </span>
        </Tabs.Trigger>
        <Progress class="checkpoint-meter rounded-none" value={location.identity ? 1 : 0} max={1}
          aria-hidden="true" />
        {#if index > 0}
          <span class="sync-bridge" class:connected={!!location.identity} aria-hidden="true"><Sync /></span>
        {/if}
      </div>
    {/each}
  </Tabs.List>

  <div class="checkpoint-body">
    {#each locations as location (location.id)}
      <Tabs.Content value={location.id} class="checkpoint-panel" tabindex={-1}>
        <div class="panel-intro">
          <h2 id={"location-" + location.id} tabindex="-1">
            {#if location.current && location.id === "vault"}<label for="vault-name">{location.title}</label>
            {:else}{location.title}{/if}
          </h2>
          {#if location.current && location.id === "vault"}
            <p>Your vault stays on this device until you choose to sync.</p>
          {:else if location.id === "vault" && vault}
            <p>Your encrypted passwords are available on this device offline.</p>
          {:else if location.id === "device" && device}
            <p>If one device is unavailable, you can open your passwords on the other.</p>
          {:else if location.current && location.id === "cloud"}
            <p>Your local vault is ready. Connect your storage to share encrypted updates between devices.</p>
          {:else if location.current && location.id === "device"}
            <p id="join-account">Open Nook on the other device with <strong>{account}</strong> to get its own offline copy.</p>
          {:else if location.id === "cloud" && account}
            <p class="connected-account"><Lock aria-hidden="true" />{account}</p>
          {:else if !location.current && !location.identity}
            <p>{location.id === "cloud" ? "Your storage will hold an encrypted copy of your vault." : "Keep a second offline copy so you can still open your passwords if the first device is unavailable."}</p>
          {/if}
        </div>
        {#if location.current}
          {@render children()}
        {:else if location.id === "cloud" && account && !device}
          <Button variant="outline" class="secondary-action rounded-none" aria-haspopup="dialog"
            onclick={(event) => onEdit(event.currentTarget)}><Pencil aria-hidden="true" />Change cloud account</Button>
        {:else if !location.identity}
          <Button variant="outline" class="secondary-action rounded-none" onclick={onResume}>
            {vault ? "Connect your cloud first" : "Create your vault first"}<Forward aria-hidden="true" />
          </Button>
        {/if}
      </Tabs.Content>
    {/each}
    <div class="ring-view"><KeyringScene {stage} attach={lastAttachment === "vault"} /></div>
  </div>
</Tabs.Root>
