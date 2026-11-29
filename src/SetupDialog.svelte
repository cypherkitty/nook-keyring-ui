<script>
  import Cloud from "@lucide/svelte/icons/cloud";
  import { tick } from "svelte";
  import { Button } from "$lib/components/ui/button";
  import * as Dialog from "$lib/components/ui/dialog";

  let {
    open = $bindable(false),
    kind,
    account,
    vault,
    onReturn,
  } = $props();
  let picker = $state(null);
  let selection = $state("");
  const demoAccounts = ["Personal storage", "Secondary storage"];
  const choices = $derived(account && !demoAccounts.includes(account) ? [account, ...demoAccounts] : demoAccounts);
  let cancelButton = $state(null);
  let submittedValue = null;
  const actions = {
    cloud: { title: "Choose cloud storage", submit: "Use this account" },
    join: { title: "Connect storage on this device", submit: "Use this account" },
    reset: { title: "Reset this workspace?", submit: "Reset workspace" },
  };

  async function focusField(event) {
    event.preventDefault();
    submittedValue = null;
    if (kind === "reset") cancelButton?.focus();
    else {
      selection = kind === "join" ? "" : account || demoAccounts[0];
      await tick();
      (picker?.querySelector("input:checked") ?? picker?.querySelector("input"))?.focus();
    }
  }

  function submit(event) {
    event.preventDefault();
    const name = kind === "reset" ? "reset" : selection;
    if (!name) return;
    submittedValue = name;
    open = false;
  }

  function finishClose(event) {
    event.preventDefault();
    // Show the next assembly state once the dialog has released the screen.
    onReturn(submittedValue);
    submittedValue = null;
  }
</script>

<Dialog.Root bind:open>
  <Dialog.Content
    class="setup-dialog"
    showCloseButton={false}
    onOpenAutoFocus={focusField}
    onCloseAutoFocus={finishClose}
  >
    <Dialog.Header class="dialog-heading">
      <Dialog.Title class="dialog-title">
        {actions[kind].title}
      </Dialog.Title>
      <Dialog.Description class="dialog-description">
        {#if kind === "reset"}Clear the vault name, cloud account and linked devices saved in this browser.
        {:else if kind === "join"}Choose the demo account connected on the first device.
        {:else}Try connecting <strong>{vault}</strong> with a demo account. On the second device, use the same account.{/if}
      </Dialog.Description>
    </Dialog.Header>
    <form class="dialog-form" onsubmit={submit}>
      {#if kind !== "reset"}
        <fieldset class="accounts" bind:this={picker}>
          <legend>Demo storage account</legend>
          {#each choices as choice}
            <label>
              <Cloud size={18} aria-hidden="true" />
              <span>{choice}</span>
              <input type="radio" name="storage-account" value={choice} bind:group={selection} required />
            </label>
          {/each}
        </fieldset>
      {/if}
      <Dialog.Footer class="dialog-actions">
        <Dialog.Close>
          {#snippet child({ props })}
            <Button
              {...props}
              bind:ref={cancelButton}
              type="button"
              variant="outline"
              class="cancel-action"
            >
              Cancel
            </Button>
          {/snippet}
        </Dialog.Close>
        <Button type="submit" class="action" disabled={kind === "join" && !selection}>
          {actions[kind].submit}
        </Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>


<style>
  .accounts { display: grid; gap: 7px; min-width: 0; }
  legend { margin-bottom: 8px; font-size: .85rem; font-weight: 550; }
  .accounts label { display: flex; align-items: center; gap: 11px; min-height: 44px; padding: 10px 13px; border: 1px solid var(--rule); border-radius: 4px; cursor: pointer; }
  .accounts label:has(:checked) { border-color: var(--signal); background: #eaf1ff; }
  .accounts label:focus-within { outline: 2px solid var(--signal); outline-offset: 2px; }
  .accounts label span { flex: 1; overflow-wrap: anywhere; min-width: 0; }
  input { accent-color: var(--signal); }
</style>
