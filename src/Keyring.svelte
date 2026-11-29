<script>
  import { tick } from "svelte";
  import Key from "@lucide/svelte/icons/key-round";
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import { Button } from "$lib/components/ui/button";
  import { storageAccounts } from "./storage-accounts.js";

  let { vault, account, device, onSetup, onConnect } = $props();
  let picking = $state(false);
  let selection = $state("");
  let selectField = $state(null);
  let trigger = $state(null);
  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) picking = false;
  });

  async function editStorage() {
    selection = account || storageAccounts(account)[0];
    picking = true;
    await tick();
    selectField?.focus();
  }

  async function cancel() {
    picking = false;
    await tick();
    trigger?.focus();
  }

  function connect(event) {
    event.preventDefault();
    picking = false;
    onConnect(selection);
  }
</script>

<article class="vault-card" aria-labelledby="vault-identity">
  <header>
    <div class="context"><Key size={16} aria-hidden="true" /> My keyring</div>
    <div class="identity">
      <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
      <span class="count" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
    </div>
  </header>

  {#if device}
    <section class="finished" id="location-cloud" tabindex="-1">
      <Check size={22} aria-hidden="true"/>
      <div>
        <h2>Available offline on 2 devices</h2>
        <p>This device and <strong>{device}</strong> sync through <strong>{account}</strong>.</p>
      </div>
    </section>
  {:else}
    <ol aria-label="Keyring setup">
      <li class:complete={!!vault} aria-current={!vault ? "step" : undefined}>
        <span class="marker" aria-hidden="true">{#if vault}<Check size={16}/>{:else}1{/if}</span>
        {#if vault}
          <h2>Available offline on this device</h2>
        {:else}
          <h2>Keep passwords on this device</h2>
          <div class="step-body">
            <p id="device-setup-purpose">Create your keyring and encrypted vault together. Open your passwords here, even offline.</p>
            <Button id="set-up-device" class="action" aria-describedby="device-setup-purpose" onclick={onSetup}>Set up this device</Button>
          </div>
        {/if}
      </li>
      <li class:pending={!vault} aria-current={vault ? "step" : undefined}>
        <span class="marker" aria-hidden="true">2</span>
        <h2>{account ? "Continue on your other device" : "Sync through your own cloud"}</h2>
        {#if !vault}
          <p class="upcoming">Give another device its own offline copy.</p>
        {:else}
          <div class="step-body" id="location-cloud" tabindex="-1">
            {#if picking}
              <form onsubmit={connect}>
                <label for="account">Demo storage account</label>
                <select id="account" class="setup-input" bind:this={selectField} bind:value={selection}>
                  {#each storageAccounts(account) as choice}<option>{choice}</option>{/each}
                </select>
                <div class="commands">
                  <Button type="submit" class="action">Use this account</Button>
                  <button class="demo-link" type="button" onclick={cancel}>Cancel</button>
                </div>
              </form>
            {:else if !account}
              <p id="sync-purpose">Connect your storage so another device can find this vault and save a copy offline.</p>
              <Button bind:ref={trigger} id="connect-storage" class="action" aria-describedby="sync-purpose" onclick={editStorage}>Connect my cloud storage</Button>
            {:else}
              <div class="account"><Cloud size={16} aria-hidden="true"/><strong>{account}</strong>
                <button bind:this={trigger} class="demo-link" aria-label="Change cloud account" onclick={editStorage}>Change</button>
              </div>
              <p id="handoff" tabindex="-1">Open Nook there and connect <strong>{account}</strong> to join this keyring.</p>
              <a class="demo-link" href="#second-device">Try the join flow</a>
            {/if}
          </div>
        {/if}
      </li>
    </ol>
  {/if}
</article>

<style>
  .vault-card { max-width: 740px; margin-inline: auto; overflow: hidden; background: var(--surface); border: 1px solid #b2c0bc; border-radius: 14px; box-shadow: 0 10px 30px #1e302f0c; }
  header { padding: 20px clamp(18px, 4vw, 34px) 24px; background: #153c46; color: white; }
  .context, .identity, .commands, .account, .finished { display: flex; align-items: center; gap: 9px; }
  .context { color: #c6dedc; font: .78rem var(--mono); }
  .identity { justify-content: space-between; flex-wrap: wrap; margin-top: 10px; }
  h1 { font: 580 clamp(1.8rem, 4vw, 2.6rem)/1.12 var(--sans); letter-spacing: -.055em; overflow-wrap: anywhere; }
  .count { color: #e0eeeb; font-size: .85rem; }
  ol { --marker: 30px; margin: 0; list-style: none; padding: clamp(20px, 4vw, 32px); }
  li { position: relative; padding-left: calc(var(--marker) + 17px); min-height: var(--marker); }
  li + li { margin-top: 23px; }
  li:first-child::before { content: ""; position: absolute; left: 14px; top: var(--marker); bottom: -23px; width: 2px; background: #cad3ce; }
  li.complete::before { background: #42716f; }
  .marker { position: absolute; inset: 0 auto auto 0; width: var(--marker); height: var(--marker); display: grid; place-items: center; border-radius: 50%; background: var(--signal); color: white; font: .9rem var(--mono); }
  .complete .marker { color: #275e51; background: #d9ebe2; }
  .pending .marker { background: transparent; border: 1px solid #a5b2aa; color: var(--quiet); }
  h2 { font-size: clamp(1.15rem, 2.7vw, 1.5rem); line-height: 1.3; letter-spacing: -.035em; font-weight: 610; padding-block: 2px; }
  .complete h2, .pending h2 { font-size: 1rem; line-height: 26px; }
  .complete h2 { color: #275e51; }
  .pending h2, p { color: var(--quiet); }
  p { line-height: 1.45; overflow-wrap: anywhere; }
  .upcoming { font-size: .88rem; }
  .step-body { margin-top: 10px; padding: clamp(13px, 2.5vw, 21px); background: #eff3ef; border-left: 3px solid var(--signal); border-radius: 0 6px 6px 0; }
  .step-body p { max-width: 45ch; margin-bottom: 14px; }
  form { display: grid; gap: 7px; max-width: 370px; }
  label { font-size: .85rem; font-weight: 560; }
  .commands { margin-top: 5px; flex-wrap: wrap; gap: 14px; }
  .account { flex-wrap: wrap; margin-bottom: 10px; overflow-wrap: anywhere; }
  .account button { margin-left: auto; }
  .finished { align-items: flex-start; padding: clamp(20px, 4vw, 32px); }
  .finished :global(svg) { color: var(--signal); flex: none; margin-top: 5px; }
  .finished p { margin-top: 6px; }
  @media(max-width: 450px) {
    li { padding-left: calc(var(--marker) + 10px); }
    .step-body :global(.action) { max-width: 100%; white-space: normal; }
  }
  @media(prefers-reduced-motion: no-preference) {
    .step-body { animation: reveal .2s ease-out; }
    @keyframes reveal { from { opacity: .4; transform: translateY(-4px); } }
  }
</style>
