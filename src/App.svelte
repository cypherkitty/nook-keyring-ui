<script>
  import { onMount, tick } from "svelte";
  import More from "@lucide/svelte/icons/ellipsis";
  import { Button } from "$lib/components/ui/button";
  import SecondDevice from "./SecondDevice.svelte";
  import Keyring from "./Keyring.svelte";
  import SetupDialog from "./SetupDialog.svelte";
  import { emptyWorkspace, readWorkspace, storageKey, writeWorkspace } from "./workspace.js";

  let workspace = $state(readWorkspace());
  let secondDeviceView = $state(location.hash === "#second-device");
  let phonePreview = $state(location.hash === "#keyring/phone-preview");
  let sessionOnly = $state(false);
  let dialogOpen = $state(false);
  let dialogKind = $state("cloud");
  let opener;
  let options = $state(null);
  let optionsButton = $state(null);
  const { vault, account, device } = $derived(workspace);
  const stage = $derived(!vault ? "ready" : !account ? "local" : !device ? "cloud" : "linked");
  async function focusSection(id) {
    await tick();
    const heading = document.getElementById(id);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    const rect = heading.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > innerHeight) heading.scrollIntoView({ block: "nearest" });
  }

  function followLink() {
    secondDeviceView = location.hash === "#second-device";
    phonePreview = location.hash === "#keyring/phone-preview";
    if (secondDeviceView || (phonePreview && account)) return focusSection("second-device-title");
    switch (location.hash) {
      case "#keyring/cloud":
      case "#keyring/device":
        return focusSection(location.hash.endsWith("/cloud") && account ? "location-cloud" : stage === "cloud" ? "handoff" : "vault-identity");
      case "#vault":
      case "#vault/keyring":
      case "#keyring":
        return focusSection("vault-identity");
    }
  }

  onMount(() => { followLink(); });

  function save(next) {
    workspace = next;
    if (!next.account) phonePreview = false;
    sessionOnly = !writeWorkspace(next);
  }

  function syncWorkspace(event) {
    if (event.key !== storageKey && event.key !== null) return;
    const previous = workspace;
    workspace = readWorkspace();
    sessionOnly = false;
    if (previous.vault === workspace.vault && previous.account === workspace.account && previous.device === workspace.device) return;
    dialogOpen = false;
    opener = null;
    if (!workspace.vault && !secondDeviceView) {
      phonePreview = false;
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function setUpDevice() {
    if (stage !== "ready") return;
    save({ ...workspace, vault: "Personal vault" });
    focusSection("connect-storage");
  }

  function linkDevice(name, connectedAccount) {
    const current = sessionOnly ? workspace : readWorkspace();
    if (!(secondDeviceView || phonePreview) || !current.vault || current.account !== connectedAccount || current.device) {
      workspace = current;
      return;
    }
    save({ ...current, device: name });
    focusSection("second-device-title");
  }

  function openDialog(kind, trigger) {
    dialogKind = kind;
    opener = trigger;
    dialogOpen = true;
  }

  function closeDialog(value) {
    if (!opener) return;
    if (value === null) {
      opener.focus();
    } else if (dialogKind === "reset") {
      save(emptyWorkspace());
      history.replaceState(null, "", location.pathname + location.search);
      focusSection("set-up-device");
    } else if (stage === "local" || stage === "cloud") {
      save({ ...workspace, account: value });
      focusSection("handoff");
    }
  }
</script>

<svelte:window onhashchange={followLink} onstorage={syncWorkspace} />
<svelte:head><title>{secondDeviceView ? "Second device" : vault ? "Keyring · " + vault : "Set up this device"} · Nook</title></svelte:head>

<header class="masthead">
  <div class="header-inner">
    <div class="brand">
      <span class="wordmark"><img src={import.meta.env.BASE_URL + "nook.svg"} alt="" width="23" height="23" />nook</span>
      <span class="brand-purpose">Local-first password manager</span>
    </div>
    <div class="header-actions">
      {#if sessionOnly}<span class="session-status" role="status">This session only</span>{/if}
      {#if vault && !secondDeviceView}
        <Button variant="ghost" size="icon" class="utility-button rounded-none" aria-label="Workspace actions"
          popovertarget="workspace-options" bind:ref={optionsButton}><More aria-hidden="true" /></Button>
        <div id="workspace-options" class="workspace-options" popover="auto" bind:this={options}>
          <button type="button" onclick={() => { options.hidePopover(); openDialog("reset", optionsButton); }}>Reset workspace…</button>
        </div>
      {/if}
    </div>
  </div>
</header>

<main class="workbench" data-stage={stage} aria-labelledby={secondDeviceView ? "second-device-title" : "vault-identity"}>
  {#if secondDeviceView}
    {#key account}
      <SecondDevice {vault} {account} {device} onJoin={linkDevice} />
    {/key}
  {:else}
    <Keyring {stage} {vault} {account} {device} onEdit={(trigger) => openDialog("cloud", trigger)} showPhone={phonePreview && Boolean(account)}>
      {#snippet receiver()}
        {#key account}
          <SecondDevice {vault} {account} {device} embedded onJoin={linkDevice} />
        {/key}
      {/snippet}
      {#snippet children()}
        {#if stage === "ready"}
          <Button id="set-up-device" type="button" class="action rounded-none"
            aria-describedby="device-setup-purpose" onclick={setUpDevice}>Set up this device</Button>
        {:else if stage === "local"}
          <Button id="connect-storage" type="button" class="action rounded-none"
            onclick={(event) => openDialog("cloud", event.currentTarget)}>Connect my cloud storage</Button>
        {:else if stage === "cloud"}
          {#if !phonePreview}<a class="demo-link" href="#keyring/phone-preview">Open phone preview</a>{/if}
        {/if}
      {/snippet}
    </Keyring>
  {/if}
</main>

<SetupDialog bind:open={dialogOpen} kind={dialogKind} {account} {vault} onReturn={closeDialog} />
