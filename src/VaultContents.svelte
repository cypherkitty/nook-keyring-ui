<script>
  import { tick } from "svelte";
  import Chevron from "@lucide/svelte/icons/chevron-right";
  import Key from "@lucide/svelte/icons/key-round";
  import Mail from "@lucide/svelte/icons/mail";
  import Plus from "@lucide/svelte/icons/plus";
  import { Button } from "$lib/components/ui/button";

  let { vault, example, onExample } = $props();
  let library;
  let revealed = $state(false);

  async function setExample(value) {
    revealed = false;
    onExample(value);
    await tick();
    library.querySelector(value ? "summary" : ".add-example")?.focus();
  }
</script>

<section class="passwords" aria-labelledby="vault" bind:this={library}>
  <div class="passwords-toolbar">
    <div class="passwords-title">
      <h2 id="vault" tabindex="-1">Saved passwords</h2>
      {#if vault}<span>Available offline</span>{/if}
    </div>
    {#if vault && !example}
      <Button variant="outline" class="add-example secondary-action rounded-none" onclick={() => setExample(true)}>
        <Plus aria-hidden="true" />Add example login
      </Button>
    {/if}
  </div>
  {#if example}
    <details class="example-login">
      <summary>
        <Mail aria-hidden="true" />
        <span><strong>Example Mail</strong><small>reader@example.com</small></span>
        <Chevron aria-hidden="true" />
      </summary>
      <div class="login-details">
        <div class="example-secret">
          <span>Example password</span>
          <code aria-live="polite">{revealed ? "nook-example-only" : "••••••••••••"}</code>
          <button type="button" class="text-action" aria-pressed={revealed} onclick={() => revealed = !revealed}>
            {revealed ? "Hide" : "Show"}
          </button>
        </div>
        <button type="button" class="text-action" onclick={() => setExample(false)}>Remove example</button>
      </div>
    </details>
  {:else}
    <div class="empty-list">
      <Key aria-hidden="true" />
      <p>No saved passwords</p>
      {#if !vault}<a class="text-action" href="#keyring">Set up this vault</a>{/if}
    </div>
  {/if}
</section>
