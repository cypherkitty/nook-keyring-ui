<script>
  import Key from "@lucide/svelte/icons/key-round";
  import Check from "@lucide/svelte/icons/check";
  import Cloud from "@lucide/svelte/icons/cloud";
  import VaultCopy from "./VaultCopy.svelte";

  let { stage, vault, account, device, onEdit, children, showPhone, receiver } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="keyring-workspace" aria-labelledby="vault-identity">
  <header>
    <div class="identity"><Key aria-hidden="true" size={25} /><h1 id="vault-identity" tabindex="-1">My keyring</h1></div>
    <span class="count" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
  </header>
  <ol class="members" aria-label="Build your keyring">
    <li class:built={vault} aria-current={!vault ? "step" : undefined}>
      <span class="binding" aria-hidden="true">{#if vault}<Check size={14}/>{:else}1{/if}</span>
      <div class="entry">
        <div class="instruction">
          {#if vault}
            <h2>First device added</h2>
          {:else}
            <h2>Start your keyring here</h2>
            <p id="device-setup-purpose">Keep your passwords on this device, even offline.</p>
            {@render children()}
          {/if}
        </div>
        {#key Boolean(vault)}
          <VaultCopy {vault} kind="local" holder="This device" pending={!vault} />
        {/key}
      </div>
    </li>
    <li class:built={device} class:upcoming={!vault} aria-current={vault && !device ? "step" : undefined}>
      <span class="binding" aria-hidden="true">{#if device}<Check size={14}/>{:else}2{/if}</span>
      <div class="entry" class:single={!account}>
        <div class="instruction">
          {#if device}
            <h2>Phone added to your keyring</h2>
            <p>Copy received through <strong>{account}</strong>.</p>
          {:else if stage === "cloud"}
            <h2 id="handoff" tabindex="-1">Continue on your phone</h2>
            <p>Open Nook on your phone and connect <strong>{account}</strong> to join this keyring.</p>
            {@render children()}
            {#if showPhone}<div class="origin"><VaultCopy {vault} kind="cloud" holder={account} /></div>{/if}
          {:else}
            <h2>Give your phone an offline copy</h2>
            <p>Your phone gets the same vault through your own cloud account.</p>
            {#if stage === "local"}{@render children()}{/if}
          {/if}
        </div>
        {#if showPhone}
          {@render receiver()}
        {:else if device}
          <VaultCopy {vault} kind="phone" holder={device} />
        {:else if account}
          <VaultCopy {vault} kind="cloud" holder={account} />
        {/if}
      </div>
      {#if account}
        <div class="source" id="location-cloud" tabindex="-1">
          <Cloud size={16} aria-hidden="true"/>
          <span>{device ? "Encrypted sync" : "Connected storage"} · {account}</span>
          {#if !device}<button aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>{/if}
        </div>
      {/if}
    </li>
  </ol>
</section>

<style>
  .keyring-workspace { max-width: 850px; margin: 8px auto; }
  header, .identity { display: flex; align-items: center; }
  header { flex-wrap: wrap; justify-content: space-between; gap: 10px 20px; margin-bottom: 22px; }
  .identity { gap: 12px; }
  .identity :global(svg) { color: var(--signal); }
  h1 { font: 580 clamp(1.85rem, 4vw, 2.65rem)/1.1 var(--sans); letter-spacing: -.055em; }
  .count { color: var(--quiet); font: .78rem var(--mono); }
  .members { margin: 0; padding: 0 0 0 15px; list-style: none; }
  li { position: relative; padding: clamp(22px,3vw,32px) clamp(16px,3vw,30px) clamp(22px,3vw,32px) clamp(24px,4vw,44px); border-left: 2px solid #72756b; background: #202320; }
  li + li { border-top: 1px solid #40443e; }
  li[aria-current] { border-left-color: var(--signal); }
  li.built { border-left-color: #c7cdbd; }
  li.upcoming { background: #191b19; }
  .binding { position: absolute; left: -13px; top: clamp(22px,3vw,32px); display: grid; place-items: center; width: 24px; height: 24px; color: #b4b7ab; background: #1d201d; border: 1px solid #73766b; border-radius: 50%; font: .75rem var(--mono); }
  [aria-current] .binding { color: #231e18; background: var(--signal); border-color: var(--signal); }
  .built .binding { background: #eaece3; color: #2a3828; border-color: #eaece3; }
  .entry { display: grid; grid-template-columns: minmax(0,1fr) minmax(190px, .76fr); align-items: center; gap: clamp(15px,3vw,32px); }
  .entry:has(:global(.receiver)) { grid-template-columns: minmax(0,.8fr) minmax(0,1fr); align-items: start; }
  .entry.single { grid-template-columns: 1fr; }
  .origin { margin-top: 16px; }
  .instruction { min-width: 0; }
  h2 { font: 580 clamp(1.15rem,2.8vw,1.65rem)/1.14 var(--sans); letter-spacing: -.04em; overflow-wrap: anywhere; }
  .upcoming h2 { font-size: 1.15rem; color: #cecec5; }
  p { margin: 7px 0 0; max-width: 49ch; color: var(--quiet); font-size: .93rem; line-height: 1.45; overflow-wrap: anywhere; }
  .instruction :global(button), .instruction :global(a) { display: inline-flex; margin-top: 16px; }
  .source { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; margin-top: 20px; padding-top: 13px; border-top: 1px solid #41463d; color: var(--quiet); font-size: .8rem; overflow-wrap: anywhere; }
  .source button { margin-left: auto; color: var(--warm); text-decoration: underline; text-underline-offset: 3px; }
  @media(max-width: 620px) {
    .entry, .entry:has(:global(.receiver)) { grid-template-columns: 1fr; }
    .entry :global(.copy) { max-width: 28rem; }
    header { margin-bottom: 16px; }
  }
</style>
