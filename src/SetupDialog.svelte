<script>
  import { Button } from "$lib/components/ui/button";
  import * as Dialog from "$lib/components/ui/dialog";

  let {
    open = $bindable(false),
    onReturn,
  } = $props();
  let cancelButton = $state(null);
  let submittedValue = null;
  function focusField(event) {
    event.preventDefault();
    submittedValue = null;
    cancelButton?.focus();
  }

  function submit(event) {
    event.preventDefault();
    submittedValue = "reset";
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
        Reset this workspace?
      </Dialog.Title>
      <Dialog.Description class="dialog-description">
        Clear the vault name, cloud account and linked devices saved in this browser.
      </Dialog.Description>
    </Dialog.Header>
    <form class="dialog-form" onsubmit={submit}>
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
        <Button type="submit" class="action">
          Reset workspace
        </Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog.Root>
