<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Vault from "@lucide/svelte/icons/vault";
  import Check from "@lucide/svelte/icons/check";

  let { stage, vault, account, device, onEdit, children } = $props();
  const count = $derived(device ? 2 : vault ? 1 : 0);
</script>

<section class="keyring" aria-labelledby="vault-identity">
  <div class="record">
    <header class="identity">
      <div class="vault-mark"><Vault aria-hidden="true" strokeWidth={1.4} /></div>
      <div class="name">
        <p>My keyring</p>
        <h1 id="vault-identity" tabindex="-1">{vault || "Personal vault"}</h1>
      </div>
      <span class="count" role="status">{count} {count === 1 ? "device" : "devices"} linked</span>
    </header>

    <section class="access" aria-label="Offline access" aria-live="polite">
      <span class="caption">Offline access</span>
      {#each [{ icon: Laptop, name: "This device", saved: vault }, { icon: Phone, name: device || "Second device", saved: device }] as member}
        <div class="member" class:saved={member.saved}>
          <span class="mark"><member.icon size={20} aria-hidden="true" /></span>
          <div>
            <h2>{member.name}</h2>
            <small>{member.saved ? "Available offline" : "No copy yet"}</small>
          </div>
          {#if member.saved}<Check class="tick" size={16} aria-hidden="true" />{/if}
        </div>
      {/each}
    </section>
  </div>

  <div class="operation">
    <ol class="steps" aria-label="Keyring setup progress">
      {#each [{ label: "This device", done: Boolean(vault) }, { label: "Second device", done: Boolean(device) }] as step, i}
        <li class:done={step.done} aria-current={!step.done && i === (vault ? 1 : 0) ? "step" : undefined}>
          <span>{#if step.done}<Check size={13} aria-label="Complete" />{:else}{i + 1}{/if}</span>{step.label}
        </li>
      {/each}
    </ol>
    <div class="task">
      <div class="instruction">
        {#if stage === "ready"}
          <h2>Keep passwords on this device</h2>
          <p id="device-setup-purpose">Start with an offline vault here. Add your other device through your own cloud.</p>
        {:else if stage === "local"}
          <h2>Bring your vault to another device</h2>
          <p>Use your cloud account to give the second device its own encrypted copy.</p>
        {:else if stage === "cloud"}
          <h2 id="handoff" tabindex="-1">Continue on your second device</h2>
          <p>Open Nook there. Connect <strong>{account}</strong>, then choose <strong>Join this keyring</strong>.</p>
        {:else}
          <h2>Your vault opens offline on either device</h2>
          <p>Changes sync through your cloud when you’re back online.</p>
        {/if}
      </div>
      {@render children()}
    </div>
    {#if account}
      <div class="connection" id="location-cloud" tabindex="-1">
        <Cloud size={17} aria-hidden="true" /> <span>Encrypted sync · {account}</span>
        {#if !device}<button aria-label="Change cloud account" onclick={(e) => onEdit(e.currentTarget)}>Change account</button>{/if}
      </div>
    {/if}
  </div>
</section>

<style>
  .keyring { max-width: 860px; margin: 12px auto; }
  .record { padding: 0 clamp(18px, 4vw, 38px); color: #202522; background: #ebece4; border-left: 5px solid #f48948; }
  .identity { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; padding: 26px 0; border-bottom: 1px solid #bdc1b7; }
  .vault-mark { display: grid; place-items: center; width: 50px; height: 56px; background: #242a26; color: #ffd2ac; }
  .vault-mark :global(svg) { width: 32px; height: 32px; }
  .name { flex: 1; min-width: 0; }
  .name p, .caption, .count { font: .76rem/1.4 var(--mono); }
  .name p, .caption { color: #50584f; }
  h1 { margin: 2px 0 0; font: 600 clamp(1.75rem, 4vw, 2.65rem)/1.08 var(--sans); letter-spacing: -.055em; overflow-wrap: anywhere; }
  .count { color: #384137; }
  .access { display: grid; grid-template-columns: .8fr 1fr 1fr; align-items: center; gap: 16px; padding: 20px 0 24px; }
  .member { display: flex; gap: 10px; align-items: center; min-width: 0; }
  .mark { display: grid; place-items: center; width: 36px; height: 36px; flex: none; border: 1px dashed #8d9488; color: #606859; }
  .saved .mark { color: #f2f3e9; background: #314d3e; border: 1px solid #314d3e; }
  .member h2 { font: 620 .98rem/1.3 var(--sans); overflow-wrap: anywhere; }
  .member small { display: block; color: #576052; font-size: .8rem; }
  .member :global(.tick) { flex: none; color: #314d3e; }
  .operation { border: 1px solid #454741; border-top: 0; padding: 24px clamp(18px,4vw,40px); background: #1a1c1a; }
  .steps { display: flex; align-items: center; gap: 12px; list-style: none; margin: 0; padding: 0; }
  .steps li { display: flex; align-items: center; gap: 7px; color: #a8aca2; font: .76rem/1.3 var(--mono); }
  .steps li + li::before { content: ""; width: clamp(12px, 3vw, 36px); height: 1px; background: #64675e; margin-right: 4px; }
  .steps li span { display: grid; place-items: center; width: 19px; height: 19px; flex: none; border: 1px solid #74796f; }
  .steps li[aria-current] { color: #ffc299; }
  .steps li[aria-current] span { color: #21180f; border-color: var(--signal); background: var(--signal); }
  .steps li.done span { color: #b1d2b9; border-color: #749982; }
  .task { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 24px 0 4px; }
  .instruction { min-width: 0; }
  .instruction h2 { font: 570 clamp(1.4rem,3vw,1.85rem)/1.12 var(--sans); letter-spacing: -.045em; }
  .instruction p { margin-top: 8px; max-width: 49ch; color: var(--quiet); font-size: .95rem; line-height: 1.48; overflow-wrap: anywhere; }
  .instruction strong { color: var(--ink); font-weight: 520; }
  .connection { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 22px; padding-top: 14px; border-top: 1px solid #393c36; color: var(--quiet); font-size: .84rem; overflow-wrap: anywhere; }
  .connection button { margin-left: auto; text-decoration: underline; text-underline-offset: 3px; color: var(--warm); }
  .task :global(.demo-link) { flex: 0 0 auto; max-width: 18ch; }
  @media(max-width: 680px) {
    .task { flex-direction: column; align-items: start; gap: 16px; }
    .access { grid-template-columns: repeat(2,minmax(0,1fr)); }
    .caption { grid-column: 1/-1; }
    .steps { gap: 5px; }
    .task :global(.demo-link) { max-width: none; }
  }
  @media(max-width: 440px) {
    .identity { gap: 10px; padding: 18px 0; }
    .count { width: 100%; }
    .access { gap: 12px 6px; }
    .member { display: grid; grid-template-columns: 1fr auto; align-content: start; justify-items: start; gap: 5px; }
    .member > div { grid-row: 2; grid-column: 1/-1; }
    .member :global(.tick) { grid-row: 1; grid-column: 2; align-self: center; }
    .member .mark { width: 26px; height: 26px; }
    .steps li { font-size: .68rem; gap: 4px; }
    .steps li + li::before { margin: 0; width: 8px; }
  }
</style>
