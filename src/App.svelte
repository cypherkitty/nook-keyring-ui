<script>
  import { onMount, tick } from "svelte";
  import More from "@lucide/svelte/icons/ellipsis";
  import { Button } from "$lib/components/ui/button";
  import { createInvite, inviteProvider } from "./join-link.js";
  import SecondDevice from "./SecondDevice.svelte";
  import Keyring from "./Keyring.svelte";
  import SetupDialog from "./SetupDialog.svelte";
  import { emptyWorkspace, readWorkspace, storageKey, writeWorkspace } from "./workspace.js";

  let workspace = $state(readWorkspace());
  let route = $state(location.hash);
  const inviteRoute = $derived(route.startsWith("#join/"));
  const token = $derived(inviteRoute ? route.slice(6) : "");
  const phoneView = $derived(inviteRoute || route === "#second-device" || route === "#keyring/phone-preview");
  let sessionOnly = $state(false);
  let dialogOpen = $state(false);
  let opener;
  let options = $state(null);
  let optionsButton = $state(null);
  const { vault, account, device, invite } = $derived(workspace);
  const demoProvider = $derived(inviteProvider(token));
  const canReceive = $derived(!inviteRoute || (demoProvider && (!vault || invite === token)));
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
    route = location.hash;
    if (phoneView) return focusSection("second-device-title");
    switch (location.hash) {
      case "#keyring/cloud":
      case "#keyring/device":
        return focusSection(location.hash.endsWith("/cloud") && account ? "location-cloud" : "vault-identity");
      case "#vault":
      case "#vault/keyring":
      case "#keyring":
        return focusSection("vault-identity");
    }
  }

  onMount(() => { followLink(); });

  function save(next) {
    workspace = next;
    sessionOnly = !writeWorkspace(next);
  }

  function syncWorkspace(event) {
    if (event.key !== storageKey && event.key !== null) return;
    const previous = workspace;
    workspace = readWorkspace();
    sessionOnly = false;
    if (previous.vault === workspace.vault && previous.account === workspace.account && previous.device === workspace.device && previous.invite === workspace.invite) return;
    dialogOpen = false;
    opener = null;
    if (!workspace.vault && !phoneView) {
      route = "";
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
    if (inviteRoute && demoProvider && !current.vault && connectedAccount === demoProvider) {
      save({ vault: "Personal vault", account: demoProvider, device: name, invite: token });
      focusSection("second-device-title");
      return;
    }
    if ((inviteRoute && current.invite !== token) || !phoneView || !current.vault || current.account !== connectedAccount || current.device) {
      workspace = current;
      return;
    }
    save({ ...current, device: name });
    focusSection("second-device-title");
  }

  function connectStorage(value) {
    if (stage !== "local" && stage !== "cloud") return;
    save({ ...workspace, account: value, invite: value === account ? invite : "" });
    focusSection(value === account && invite ? "copy-join-link" : "generate-link");
  }

  function generateLink() {
    if (!account || device || invite) return;
    save({ ...workspace, invite: createInvite(account) });
    focusSection("copy-join-link");
  }

  function openReset() {
    options.hidePopover();
    opener = optionsButton;
    dialogOpen = true;
  }

  function closeDialog(value) {
    if (!opener) return;
    if (value === null) {
      opener.focus();
    } else {
      save(emptyWorkspace());
      route = "";
      history.replaceState(null, "", location.pathname + location.search);
      focusSection("set-up-device");
    }
  }
</script>

<svelte:window onhashchange={followLink} onstorage={syncWorkspace} />
<svelte:head><title>{phoneView ? "Second device" : vault ? vault : "Set up this device"} · Nook</title></svelte:head>

<header class="masthead">
  <div class="header-inner">
    <div class="brand">
      <span class="wordmark"><img src={import.meta.env.BASE_URL + "nook.svg"} alt="" width="23" height="23" />nook</span>
      {#if !phoneView}
        <h1 class="vault-name" id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
      {/if}
    </div>
    <div class="header-actions">
      {#if sessionOnly}<span class="session-status" role="status">This session only</span>{/if}
      {#if vault && !phoneView}
        <Button variant="ghost" size="icon" class="utility-button" aria-label="Workspace actions"
          popovertarget="workspace-options" bind:ref={optionsButton}><More aria-hidden="true" /></Button>
        <div id="workspace-options" class="workspace-options" popover="auto" bind:this={options}>
          <button type="button" onclick={openReset}>Reset workspace…</button>
        </div>
      {/if}
    </div>
  </div>
</header>

<main class="workbench" data-stage={stage} aria-labelledby={phoneView ? "second-device-title" : "vault-identity"}>
  {#if phoneView}
    {#if canReceive}
      {#key [route, account].join(":")}<SecondDevice vault={vault || "Personal vault"} account={account || demoProvider} {device} onJoin={linkDevice} />{/key}
    {:else}
      <section class="workbench"><h1 id="second-device-title" tabindex="-1">Join link unavailable</h1><a class="demo-link" href="#vault">Back to vault</a></section>
    {/if}
  {:else}
    <Keyring {vault} {account} {device} {invite} onGenerate={generateLink} onSetup={setUpDevice} onConnect={connectStorage} />
  {/if}
</main>

<SetupDialog bind:open={dialogOpen} onReturn={closeDialog} />
