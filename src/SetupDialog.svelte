<script>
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

  function focusField(event) {
    event.preventDefault();
    submittedValue = null;
    if (kind === "reset") cancelButton?.focus();
    else {
      selection = kind === "join" ? "" : account || demoAccounts[0];
      picker?.focus();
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
    class="setup-dialog rounded-none"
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
        <div class="field">
          <label for="setup-account">Demo storage account</label>
          <select id="setup-account" class="setup-input" bind:this={picker} bind:value={selection}>
            {#if kind === "join"}<option value="" disabled>Choose an account</option>{/if}
            {#each choices as choice}<option value={choice}>{choice}</option>{/each}
          </select>
        </div>
      {/if}
      <Dialog.Footer class="dialog-actions">
        <Dialog.Close>
          {#snippet child({ props })}
            <Button
              {...props}
              bind:ref={cancelButton}
              type="button"
              variant="outline"
              class="cancel-action rounded-none"
            >
              Cancel
            </Button>
          {/snippet}
        </Dialog.Close>
        <Button type="submit" class="action rounded-none" disabled={kind === "join" && !selection}>
          {actions[kind].submit}
        </Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
