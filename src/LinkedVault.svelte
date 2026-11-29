<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import Cloud from "@lucide/svelte/icons/cloud";
  import Lock from "@lucide/svelte/icons/lock-keyhole";

  let { vault, device, account } = $props();
</script>

<section class="keyring" aria-labelledby="vault-identity">
  <div class="identity">
    <div class="nameplate">
      <span class="keyring-label"><Lock size={14} aria-hidden="true" /> My keyring</span>
      <h1 id="vault-identity" tabindex="-1">{vault}</h1>
    </div>
    <img src={import.meta.env.BASE_URL + "keyring/vault-ring.webp"} alt="" width="800" height="600" />
  </div>

  <div class="inventory">
    <section aria-labelledby="location-device">
      <header class="inventory-heading">
        <h2 id="location-device" tabindex="-1">Linked devices</h2>
        <span class="count">2</span>
      </header>
      <ul class="members">
        <li><span class="device-icon"><Laptop aria-hidden="true" /></span>
          <div><strong>This device</strong><small>Available offline</small></div>
        </li>
        <li><span class="device-icon"><Phone aria-hidden="true" /></span>
          <div><strong>{device}</strong><small>Available offline</small></div>
        </li>
      </ul>
    </section>
    <section class="storage" aria-labelledby="location-cloud">
      <h2 id="location-cloud" tabindex="-1"><Cloud size={19} aria-hidden="true" /> Your cloud account</h2>
      <p>{account}</p>
      <span><Lock size={13} aria-hidden="true" /> Encrypted sync copy</span>
    </section>
  </div>
</section>

<style>
  .keyring { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); border: 1px solid #3e4140; background: #1c1e1e; }
  .identity { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: space-between; background: #121213; min-width: 0; }
  .nameplate { padding: clamp(24px, 3vw, 40px) clamp(22px, 3.4vw, 44px) 0; }
  .keyring-label { display: inline-flex; align-items: center; gap: 8px; color: var(--warm); font: .8rem var(--mono); }
  h1 { margin: 12px 0 0; font: 560 clamp(2rem, 3.4vw, 3rem)/1.06 var(--sans); letter-spacing: -.052em; overflow-wrap: anywhere; }
  .identity img { width: min(92%, 440px); height: auto; aspect-ratio: 4/3; object-fit: contain; align-self: center; margin-block: 0 8px; mask-image: radial-gradient(ellipse 63% 65%, black 56%, transparent 91%); }
  .inventory { display: grid; align-content: center; gap: 32px; border-left: 1px solid #353736; padding: clamp(24px, 3.4vw, 44px); }
  .inventory-heading { display: flex; align-items: center; justify-content: space-between; padding-bottom: 14px; border-bottom: 1px solid #424542; }
  h2 { margin: 0; font: 570 1.3rem/1.2 var(--sans); letter-spacing: -.035em; }
  .count { padding: 1px 7px; background: #303331; color: #d9ddd7; font: .79rem/1.5 var(--mono); }
  .members { padding: 0; margin: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 14px; padding: 15px 0; border-bottom: 1px solid #373a37; }
  .device-icon { display: grid; place-items: center; width: 40px; height: 40px; flex: none; background: #312a24; color: var(--warm); }
  strong, small { display: block; overflow-wrap: anywhere; }
  strong { font: 580 1.04rem/1.3 var(--sans); }
  small { margin-top: 2px; color: var(--quiet); font-size: .84rem; }
  .storage h2, .storage span { display: flex; align-items: center; gap: 8px; }
  .storage h2 { font-size: 1rem; }
  .storage p { margin: 7px 0; font: .88rem/1.4 var(--mono); overflow-wrap: anywhere; }
  .storage span { color: var(--quiet); font-size: .82rem; }
  @media (max-width: 650px) {
    .keyring { grid-template-columns: 1fr; }
    .identity { display: grid; grid-template-columns: minmax(0, 1fr) 35%; align-items: center; padding: 20px; }
    .nameplate { padding: 0; }
    .identity img { width: 100%; margin: 0; }
    .inventory { border-left: 0; border-top: 1px solid #383b38; gap: 24px; padding: 22px 20px; }
  }
</style>
