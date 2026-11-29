<script>
  import ArrowRightLeft from "@lucide/svelte/icons/arrow-right-left";
  import VaultPictogram from "./VaultPictogram.svelte";

  let { members } = $props();
  let width = $state(0);
  const devices = $derived([{ id:"first", name:"My device", kind:"laptop" }, ...members.map(member => ({
    ...member,
    kind: /phone|pixel|galaxy/i.test(member.name) ? "phone" : /laptop|macbook|notebook/i.test(member.name) ? "laptop" : "screen"
  }))]);
  const columns = $derived(Math.min(devices.length, width >= 570 ? 4 : width >= 400 ? 3 : 2));
  const rows = $derived.by(() => {
    const result = [];
    for (let i = 0; i < devices.length; i += columns) result.push(devices.slice(i, i + columns));
    return result;
  });
</script>

<div class="cluster" bind:clientWidth={width} style:--columns={columns} role="group" aria-label="Linked devices syncing through my cloud">
  <div class="cloud">
    <VaultPictogram kind="cloud" />
    <span>My cloud</span>
  </div>
  <div class="branches">
    {#each rows as row}
      <div class="branch" style:--occupied={row.length}>
        {#each row as device (device.id)}
          <div class="endpoint">
            <div class="portrait"><VaultPictogram kind={device.kind} /></div>
            <span>{device.name}</span>
          </div>
        {/each}
      </div>
    {/each}
    <span class="sync" aria-hidden="true"><ArrowRightLeft size={16} /></span>
  </div>
</div>

<style>
  .cluster {
    --cloud-column:clamp(70px,15vw,110px);
    --lead:clamp(18px,4vw,40px);
    --rail:var(--rule);
    display:grid; grid-template-columns:var(--cloud-column) minmax(0,1fr);
    align-items:start; column-gap:12px; margin:clamp(20px,4vw,32px) auto 0;
    padding-block:10px; background:radial-gradient(ellipse closest-side,#232526,transparent);
  }
  .cloud { position:relative; display:grid; justify-items:center; gap:8px; }
  .cloud span,.endpoint span { color:var(--ink); font-size:.9rem; font-weight:520; line-height:1.3; text-align:center; }
  .branches { position:relative; padding-top:calc(var(--dot-pitch) * 5.5); }
  .branch { position:relative; display:grid; grid-template-columns:repeat(var(--columns),minmax(0,1fr)); padding-bottom:16px; }
  .branch:last-of-type { padding-bottom:0; }
  .branch:not(:last-of-type)::after { content:""; position:absolute; inset:0 auto 0 0; border-left:1px solid var(--rail); }
  .branch::before {
    content:""; position:absolute; top:0; left:0;
    width:calc(100% * (var(--occupied) - .5) / var(--columns)); border-top:1px solid var(--rail);
  }
  .sync {
    position:absolute; right:100%; top:calc(var(--dot-pitch) * 5.5); transform:translateY(-50%);
    width:calc((var(--cloud-column) - var(--dot-pitch) * 17) / 2 + 12px);
    display:grid; justify-items:center; color:var(--quiet);
  }
  .sync::before { content:""; position:absolute; top:50%; width:100%; border-top:1px solid var(--rail); }
  .sync :global(svg) { z-index:1; background:var(--canvas); }
  .endpoint { display:grid; align-content:start; justify-items:center; min-width:0; padding-inline:3px; }
  .endpoint::before { content:""; height:var(--lead); border-left:1px solid var(--rail); }
  .portrait { height:calc(17 * var(--dot-pitch)); display:grid; place-items:center; color:var(--signal); }
  .endpoint span { max-width:100%; overflow-wrap:anywhere; margin-top:8px; }
</style>
