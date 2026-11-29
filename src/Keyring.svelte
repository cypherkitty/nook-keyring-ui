<script>
  import { tick } from "svelte";
  import Check from "@lucide/svelte/icons/check";
  import Link from "@lucide/svelte/icons/link";
  import Cloud from "@lucide/svelte/icons/cloud";
  import FileLock from "@lucide/svelte/icons/file-lock";
  import Pencil from "@lucide/svelte/icons/pencil";
  import Plus from "@lucide/svelte/icons/plus";
  import DeviceKey from "./DeviceKey.svelte";
  import StoragePicker from "./StoragePicker.svelte";

  let { vault, account, device, invite, onSetup, onConnect, onGenerate } = $props();
  let editing = $state(false);
  let field = $state(null);
  let urlField = $state(null);
  let copyStatus = $state("");
  const step = $derived(device || invite ? 3 : account ? 2 : vault ? 1 : 0);
  const url = $derived(invite ? new URL("#join/" + invite, location.href).href : "");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      copyStatus = "Copied";
    } catch {
      urlField?.focus();
      urlField?.select();
      copyStatus = "Link selected. Copy to share.";
    }
  }

  const count = $derived(device ? 2 : vault ? 1 : 0);

  $effect(() => {
    if (!vault || device) editing = false;
  });

  async function edit() {
    copyStatus = "";
    editing = true;
    await tick();
    field?.querySelector("button")?.focus();
  }

  async function cancel() {
    editing = false;
    await tick();
    document.getElementById(account ? "change-account" : "connect-storage")?.focus();
  }

  function connect(selection) {
    editing = false;
    onConnect(selection);
  }
</script>

<article class="workpiece" aria-labelledby="vault-identity">
  <header><h2>My devices</h2><span role="status">{count} {count === 1 ? "device" : "devices"} linked</span></header>

  {#if !device}
    <ol class="steps" aria-label="Device setup">
      {#each ["Set up device", "Add your cloud", "Generate join link"] as label, i}
        <li class:done={i < step} aria-current={i === step ? "step" : undefined}>
          <span class="marker">{#if i < step}<Check size={13} aria-label="Complete" />{:else}{i + 1}{/if}</span>
          {label}
        </li>
      {/each}
    </ol>
  {/if}

  <div class="workmat">
    <div class="assembly" class:empty={!vault} class:pair={!!device}>
      <div class="loop" aria-hidden="true"></div>
      {#if !vault}
        <div class="keys"><DeviceKey name="Set up this device" {onSetup}/></div>
      {:else}
        <ul class="keys" aria-label="Devices with offline copies">
          <li><DeviceKey name="This device"/></li>
          {#if device}<li><DeviceKey name={device} phone/></li>{/if}
        </ul>
      {/if}
    </div>
  </div>

  <section class="dock" id="location-cloud" tabindex="-1" aria-label="Personal cloud storage">
    {#if editing && !device}
      <div class="picker" bind:this={field}>
        <StoragePicker onChoose={connect} />
        <button class="demo-link" onclick={cancel}>Cancel</button>
      </div>
    {:else}
      <div class="storage">
        <span class="pocket" class:loaded={!!account} aria-hidden="true">
          {#if account}<FileLock class="file" size={22}/>{/if}<Cloud size={40} strokeWidth={1.3}/>
        </span>
        <div class="destination">
          {#if account}
            <strong>{account}</strong><small>Encrypted sync copy</small>
          {:else if vault}
            <button class="add" id="connect-storage" onclick={edit}><Plus size={15} aria-hidden="true"/>Add your cloud</button>
          {:else}
            <span>Your cloud</span>
          {/if}
        </div>
        {#if account && !device}
          <button class="change" id="change-account" aria-label="Change cloud account" title="Change account" onclick={edit}><Pencil size={15} aria-hidden="true"/></button>
        {/if}
      </div>
      {#if account && !device}
        <div class="invite">
          {#if invite}
            <label for="join-url">Open on your other device</label>
            <div class="share"><input id="join-url" bind:this={urlField} value={url} readonly onclick={(event) => event.currentTarget.select()} /><button onclick={copyLink}>Copy link</button></div>
            <span role="status">{copyStatus}</span>
            <a class="demo-link" href={url}>Preview join link</a>
          {:else}
            <button class="generate" id="generate-link" onclick={onGenerate}><Link size={16} aria-hidden="true"/>Generate join link</button>
          {/if}
        </div>
      {/if}
    {/if}
  </section>
</article>

<style>
  .workpiece { width:min(calc(100% - 32px),490px); margin:clamp(20px,5vh,50px) auto; }
  header,.storage,.add { display:flex; align-items:center; gap:9px; }
  header { justify-content:space-between; padding-bottom:12px; border-bottom:1px solid var(--rule); }
  h2 { font-size:1.2rem; font-weight:600; letter-spacing:-.035em; }
  header span { color:var(--quiet); font-size:.78rem; }
  .workmat { padding:24px 12px 18px; background:radial-gradient(ellipse at center,#2528297a,transparent 70%); }
  .assembly { position:relative; width:100%; padding-top:57px; }
  .loop { position:absolute; width:186px; height:78px; top:0; left:50%; transform:translateX(-50%) rotate(-6deg); border-radius:50%; border:6px solid #a7aba9; border-top-color:#e7e7e3; border-left-color:#686c6d; box-shadow:inset 0 2px 1px #363a3b,0 2px 0 #4e5254,0 3px 5px #0007; }
  .keys { display:flex; position:relative; align-items:start; justify-content:center; gap:16px; }
  .keys li { min-width:0; max-width:45%; }
  .keys::after { content:""; position:absolute; top:6px; left:calc(50% - 3px); width:6px; height:10px; border-radius:5px; background:linear-gradient(90deg,#606565,#edefed,#878b8c); pointer-events:none; }
  .assembly.empty .keys::after { display:none; }
  .pair .keys { display:grid; grid-template-columns:repeat(2,minmax(0,105px)); }
  .pair .keys li { max-width:100%; }
  .pair .keys::after { display:none; }
  .pair li { position:relative; }
  .pair li::after { content:""; position:absolute; left:calc(50% - 3px); top:0; width:6px; height:16px; border-radius:6px; background:linear-gradient(90deg,#686c6d,#e6e8e7,#858989); }
  .dock { padding:12px 0; border-block:1px solid var(--rule); }
  .storage { min-height:44px; }
  .pocket { display:grid; place-items:center; position:relative; flex:none; width:54px; color:#8e9595; }
  .pocket.loaded { color:var(--signal); }
  .pocket :global(.file) { position:absolute; top:-3px; left:15px; background:var(--canvas); border-radius:2px; }
  .destination { min-width:0; overflow-wrap:anywhere; font-size:.92rem; }
  .destination small { display:block; color:var(--quiet); font-size:.78rem; }
  .change { margin-left:auto; padding:12px; }
  .add { min-height:44px; text-align:left; color:var(--signal); font-weight:550; }
  .steps { display:flex; margin-top:16px; gap:8px; }
  .steps li { flex:1; position:relative; color:var(--quiet); font-size:.77rem; line-height:1.25; }
  .marker { display:grid; place-items:center; width:21px; height:21px; border:1px solid currentColor; border-radius:50%; margin-bottom:5px; font-family:var(--mono); }
  .steps li:not(:last-child)::after { content:""; position:absolute; left:29px; right:0; top:10px; height:1px; background:var(--rule); }
  .steps [aria-current], .steps .done { color:var(--ink); }
  .steps [aria-current] .marker { background:var(--signal); border-color:var(--signal); color:var(--canvas); }
  .steps .done .marker { color:var(--signal); }
  .invite { border-top:1px solid var(--rule); margin-top:9px; padding-top:12px; }
  .generate,.share button { display:inline-flex; align-items:center; gap:7px; background:var(--signal); color:var(--canvas); min-height:42px; padding:8px 12px; border-radius:5px; font-weight:600; }
  .invite label { font-weight:600; font-size:.9rem; }
  .share { display:flex; gap:8px; margin:7px 0; }
  .share input { min-width:0; flex:1; padding:8px; border:1px solid var(--rule); border-radius:5px; font: .78rem var(--mono); }
  .invite [role=status]:not(:empty) { display:block; color:var(--quiet); font-size:.82rem; }
  .picker .demo-link { margin-top:9px; }
  @media(prefers-reduced-motion:no-preference) {
    .pocket :global(.file) { animation:receive .3s ease-out; }
    @keyframes receive { from { opacity:0; transform:translateY(-10px); } }
  }
</style>
