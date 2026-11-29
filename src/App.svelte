<script>
  import { onMount, tick } from "svelte";
  import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
  import { createInvite, inviteProvider } from "./join-link.js";
  import SecondDevice from "./SecondDevice.svelte";
  import MyDevices from "./MyDevices.svelte";
  import Keyring from "./Keyring.svelte";
  import { emptyWorkspace, readWorkspace, storageKey, writeWorkspace } from "./workspace.js";

  let workspace = $state(readWorkspace());
  let route = $state(location.hash);
  const devicesView = $derived(route === "#devices");
  const inviteRoute = $derived(route.startsWith("#join/"));
  const token = $derived(inviteRoute ? route.slice(6) : "");
  const phoneView = $derived(inviteRoute || route === "#second-device" || route === "#keyring/phone-preview");
  let sessionOnly = $state(false);
  const { vault, account, members, invite } = $derived(workspace);
  const demoProvider = $derived(inviteProvider(token));
  const invitation = $derived(inviteRoute ? token : invite || members.at(-1)?.id || "");
  const joinedMember = $derived(members.find(member => member.id === invitation));
  const canReceive = $derived(inviteRoute ? !!demoProvider && (!vault || invite === token || !!joinedMember) : !!invitation);
  const stage = $derived(!vault ? "ready" : !account ? "local" : members.length ? "linked" : "cloud");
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
    if (phoneView) return focusSection(canReceive ? "vault-identity" : "second-device-title");
    switch (location.hash) {
      case "#devices":
        return focusSection("devices-title");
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
    workspace = readWorkspace();
    sessionOnly = false;
    if (!workspace.vault && !phoneView && !devicesView) {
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
    const standalone = inviteRoute && !current.vault && demoProvider === connectedAccount;
    if (!phoneView || !invitation || (!standalone && (current.invite !== invitation || current.account !== connectedAccount))) {
      workspace = current;
      return;
    }
    save({
      vault: current.vault || "Personal vault",
      account: connectedAccount,
      members: [...current.members, { id: invitation, name }],
      invite: ""
    });
    focusSection("join-result");
  }

  function connectStorage(value) {
    if (stage !== "local" && stage !== "cloud") return;
    save({ ...workspace, account: value, invite: value === account ? invite : "" });
    focusSection(value === account && invite ? "join-qr" : "generate-link");
  }

  function generateLink() {
    const current = sessionOnly ? workspace : readWorkspace();
    if (!current.account) return;
    if (current.invite) workspace = current;
    else save({ ...current, invite: createInvite(current.account) });
    focusSection("join-qr");
  }

  function cancelInvite() {
    const current = sessionOnly ? workspace : readWorkspace();
    if (current.invite === invite) save({ ...current, invite: "" });
    else workspace = current;
    focusSection("add-device");
  }

  function resetWorkspace() {
    save(emptyWorkspace());
    route = "";
    history.replaceState(null, "", location.pathname + location.search);
    focusSection("set-up-device");
  }
</script>

<svelte:window onhashchange={followLink} onstorage={syncWorkspace} />
<svelte:head><title>{devicesView ? "My devices" : phoneView ? "Link my device" : vault ? vault : "Set up my device"} · Nook</title></svelte:head>

<header class="masthead">
  <div class="header-inner">
    <div class="brand">
      <span class="wordmark"><img src={import.meta.env.BASE_URL + "nook.svg"} alt="" width="23" height="23" />nook</span>
      <h1 class="vault-name" id="vault-identity" tabindex="-1">{vault || (phoneView && !canReceive ? "Device setup" : "Personal vault")}</h1>
    </div>
    <div class="header-actions">
      {#if sessionOnly}<span class="session-status" role="status">This session only</span>{/if}
      {#if vault && !phoneView}
        <button class="workspace-reset" type="button" onclick={resetWorkspace}>
          <RotateCcw size={15} aria-hidden="true" />
          Reset workspace
        </button>
      {/if}
    </div>
  </div>
</header>

<main class="workbench" data-stage={stage} aria-labelledby="vault-identity">
  {#if devicesView}
    <MyDevices {vault} {account} {members} />
  {:else if phoneView}
    {#key [route, account, invitation].join(":")}
      <SecondDevice vault={vault || "Personal vault"} account={account || demoProvider} device={joinedMember?.name} count={members.length + 1}
        {invitation} available={canReceive} showBack={!!vault} onJoin={linkDevice} />
    {/key}
  {:else}
    <Keyring {vault} {account} {invite} {members} onCancelInvite={cancelInvite} onGenerate={generateLink} onSetup={setUpDevice} onConnect={connectStorage} />
  {/if}
</main>
