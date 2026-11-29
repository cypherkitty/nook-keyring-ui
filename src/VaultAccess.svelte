<script>
  import Check from "@lucide/svelte/icons/check";
  import Minus from "@lucide/svelte/icons/minus";
  import Lock from "@lucide/svelte/icons/lock-keyhole";

  let { vault, account, device, onChoose } = $props();
  let situation = $state("lost");
  const cases = [
    { id: "normal", label: "Both devices available" },
    { id: "offline", label: "No internet" },
    { id: "lost", label: "First device lost" },
  ];
  const lost = $derived(situation === "lost");
  const offline = $derived(situation === "offline");
  const other = $derived(device || "your second device");
</script>

<section class="access-preview" aria-labelledby="access-title">
  <div class="access-heading">
    <h2 id="access-title">Where can I open my passwords?</h2>
    <span>Scenario preview</span>
  </div>
  <fieldset class="access-cases">
    <legend class="sr-only">Preview a situation</legend>
    {#each cases as item}
      <label class:chosen={situation === item.id}>
        <input type="radio" name="access-scenario" value={item.id} bind:group={situation} />
        {item.label}
      </label>
    {/each}
  </fieldset>

  <dl class="access-results" aria-live="polite" aria-atomic="true">
    <div class:unavailable={lost}>
      <dt>After creating the local vault{#if vault}<small>Created</small>{/if}</dt>
      <dd>
        <span class="access-mark" aria-hidden="true">{#if lost}<Minus />{:else}<Check />{/if}</span>
        <strong>{lost ? "No other device has your vault" : offline ? "Opens here offline" : "Opens on this device"}</strong>
      </dd>
    </div>
    <div>
      <dt>After linking a second device{#if device}<small>Linked</small>{/if}</dt>
      <dd>
        <span class="access-mark" aria-hidden="true"><Check /></span>
        <strong>{lost ? "Still opens on " + other : offline ? "Opens offline on either device" : "Opens on either device"}</strong>
      </dd>
    </div>
  </dl>
  <div class="sync-note">
    <Lock aria-hidden="true" />
    <p>{offline ? "Your devices sync again when you’re online. Your cloud account holds the encrypted copy." : "Your own cloud account syncs an encrypted copy. Each device keeps a copy you can open offline."}</p>
  </div>
  {#if vault}
    <nav class="inspect-links" aria-label="Keyring details">
      <button type="button" onclick={() => onChoose("vault")}>This device</button>
      {#if account}<button type="button" onclick={() => onChoose("cloud")}>Your cloud account</button>{/if}
      {#if device}<button type="button" onclick={() => onChoose("device")}>{device}</button>{/if}
    </nav>
  {/if}
</section>
