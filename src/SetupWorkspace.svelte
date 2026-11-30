<script>
  import Check from "@lucide/svelte/icons/check";
  import VaultPictogram from "./VaultPictogram.svelte";
  import VaultLocations from "./VaultLocations.svelte";

  let { current, completed, receiving = false, heading = "", action, footer } = $props();
  const groups = $derived([
    { label: receiving ? "My other device" : "My device", start: 1, column: 0, span: 2, labels: ["Set up", "Add cloud", "Create link"] },
    { label: receiving ? "My device" : "My other device", start: 4, column: 2, span: 1, labels: ["Set up", "Join vault"] }
  ]);
  const centers = $derived(groups.flatMap(group => group.labels.map((_, index) =>
    (group.column + group.span * (index + 0.5) / group.labels.length) / 3
  )));
  const position = $derived(current == null ? undefined : centers[current - 1]);
  const first = $derived(centers[0]);
  const last = $derived(centers[centers.length - 1]);
</script>

<article class="workpiece" class:receiving aria-labelledby="vault-identity"
  style:--step-position={position === undefined ? undefined : position * 100 + "%"}>
  <VaultLocations {receiving} />

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-label={heading || "Device setup"}>
    {#if heading}<h2>{heading}</h2>{/if}
    <div class="progress" class:active={current != null}>
      {#if current}
        <div class="step-pointer" aria-hidden="true"
          data-source={current === 2 || current === 5 ? "cloud" : "device"}>
          <span class="pointer-tip"></span>
        </div>
      {/if}
      <div class="journey" aria-label="Setup progress" role="group"
        style:--first-marker={first * 100 + "%"} style:--last-marker={last * 100 + "%"}
        style:--tick-focus={position === undefined ? undefined : (position - first) / (last - first) * 100 + "%"}>
        {#each groups as group}
          <div class="phase" style:--span={group.span} style:--count={group.labels.length}>
            <h3 class:current-group={current >= group.start && current < group.start + group.labels.length}>
              <VaultPictogram compact />{group.label}
            </h3>
            <ol class="steps" start={group.start} aria-label={group.label}>
              {#each group.labels as label, i}
                {@const number = group.start + i}
                <li aria-current={number === current ? "step" : undefined} class:done={number <= completed}>
                  <span class="marker">
                    <span class="sr-only">Step </span>0{number}
                    {#if number <= completed}<Check class="badge" size={12} aria-hidden="true" />{/if}
                  </span>
                  <span>{label}</span>
                  {#if number <= completed}<span class="sr-only">Complete</span>{/if}
                </li>
              {/each}
            </ol>
          </div>
        {/each}
      </div>
    </div>
  </section>

  {#if action}
    <section class="dock" data-anchored={current !== null ? "" : undefined} aria-label="Current setup action">
      {@render action()}
    </section>
  {/if}
  {#if footer}<div class="membership">{@render footer()}</div>{/if}
</article>

<style>
  .workpiece {
    --dot-pitch:clamp(2.6px,.7vw,3.5px);
    --first-width:calc(11 * var(--dot-pitch));
    /* Two devices, five columns of dots and two two-column gaps. */
    --last-width:calc(2 * var(--first-width) + 9 * var(--dot-pitch));
    --setup-columns:repeat(3,minmax(0,1fr));
    container-type:inline-size;
    display:grid;
    grid-template-columns:minmax(0, min(704px, 100% - 32px));
    justify-content:center;
    margin:clamp(12px,2vw,20px) auto clamp(24px,6vh,68px);
  }
  .dock::after {
    content:"";
    position:absolute;
    z-index:-1;
    inset-block:0;
    left:50%;
    width:100cqw;
    transform:translateX(-50%);
    pointer-events:none;
  }
  .setup-panel {
    --marker:44px;
  }
  .receiving {
    --last-width:calc(17 * var(--dot-pitch));
  }
  .setup-panel h2 { margin:0 0 14px; font-size:1.12rem; font-weight:560; }
  .progress {
    position:relative;
    --group-height:30px;
    --step-gap:12px;
  }
  .progress.active { --step-gap:clamp(34px,5vh,46px); }
  .step-pointer {
    --source:50%;
    position:absolute;
    inset:var(--group-height) 0 auto;
    height:calc(var(--step-gap) - 6px);
    color:var(--quiet);
    pointer-events:none;
  }
  .step-pointer[data-source="device"] { --source:calc(var(--first-width) / 2); }
  .receiving .step-pointer[data-source="cloud"] { --source:calc(100% - var(--last-width) / 2); }
  .step-pointer::before, .step-pointer::after, .pointer-tip { position:absolute; }
  .step-pointer::before, .step-pointer::after { content:""; }
  .step-pointer::before { left:var(--source); top:0; bottom:50%; border-left:2px solid; }
  .step-pointer::after { left:min(var(--source), var(--step-position)); right:calc(100% - max(var(--source), var(--step-position))); top:50%; border-top:2px solid; }
  .pointer-tip { left:var(--step-position); top:50%; bottom:0; border-left:2px solid; }
  .pointer-tip::after {
    content:""; position:absolute; left:-1px; bottom:0; width:8px; height:8px;
    border:solid currentColor; border-width:0 2px 2px 0; transform:translateX(-50%) rotate(45deg);
  }
  .journey {
    position:relative;
    display:grid;
    grid-template-columns:var(--setup-columns);
  }
  .phase { grid-column:span var(--span); min-width:0; display:grid; grid-template-rows:var(--group-height) auto; row-gap:var(--step-gap); }
  .phase h3 {
    display:flex;
    align-items:center;
    justify-content:center;
    gap:6px;
    height:var(--group-height);
    margin:0 4px;
    border-bottom:1px solid var(--rule);
    font-size:.78rem;
    font-weight:500;
    color:var(--dim);
  }
  .phase h3.current-group { color:var(--ink); border-color:var(--quiet); }
  .phase:first-child h3 { margin-inline-start:0; }
  .phase:last-child h3 { margin-inline-end:0; }
  .steps { display:grid; grid-template-columns:repeat(var(--count), minmax(0,1fr)); }
  .journey::before {
    content:"";
    position:absolute;
    pointer-events:none;
    inset-inline:var(--first-marker) calc(100% - var(--last-marker));
    top:calc(var(--group-height) + var(--step-gap) + var(--marker) / 2 - 7px);
    height:14px;
    --tick-spacing:8px;
    background:
      repeating-linear-gradient(90deg,var(--ink) 0 1px,transparent 1px calc(6 * var(--tick-spacing)))
        center / 100% 14px no-repeat,
      repeating-linear-gradient(90deg,var(--signal) 0 1px,transparent 1px var(--tick-spacing))
        center / 100% 7px no-repeat;
    opacity:.4;
  }
  .journey:has([aria-current="step"])::before {
    opacity:1;
    mask-image:linear-gradient(90deg,
      #0002 calc(var(--tick-focus) - 85%),
      #0004 calc(var(--tick-focus) - 45%),
      #000 var(--tick-focus),
      #0004 calc(var(--tick-focus) + 45%),
      #0002 calc(var(--tick-focus) + 85%));
  }
  .steps li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; gap:9px; padding-inline:4px; text-align:center; color:var(--quiet); font-size:.86rem; line-height:1.35; overflow-wrap:anywhere; }
  .marker :global(.badge) { position:absolute; right:-2px; bottom:-2px; background:var(--canvas); color:var(--ink); border-radius:50%; stroke-width:3; }
  .marker { box-shadow:0 0 0 6px var(--canvas); position:relative; display:grid; place-items:center; width:var(--marker); height:var(--marker); border-radius:50%; border:1px solid var(--rule); background:var(--canvas); font:400 .82rem var(--mono); }
  .steps [aria-current] { color:var(--ink); font-weight:560; }
  .steps [aria-current="step"] .marker { border:2px solid #fc6701; background:var(--signal); color:var(--canvas); }
  .done .marker { border-color:var(--quiet); color:var(--ink); }
  .membership { margin-top:16px; text-align:center; color:var(--quiet); font:.72rem var(--mono); }
  .dock {
    position:relative;
    isolation:isolate;
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);
    gap:20px;
    align-items:center;
    margin-top:20px;
    border-top:1px solid var(--rule);
    padding:20px 0 8px;
  }
  .dock::after {
    inset-block:0 -16px;
    background:linear-gradient(to bottom, #343638, #323436 calc(100% - 24px), transparent);
  }

  .dock[data-anchored]::before {
    content:"";
    position:absolute;
    left:var(--step-position);
    top:-1px;
    transform:translateX(-50%);
    width:40px;
    height:2px;
    background:var(--signal);
  }
  @media (max-width:540px) {
    .setup-panel { --marker:32px; }
    .steps li { font-size:.76rem; padding-inline:2px; text-wrap:balance; }
    .dock { grid-template-columns:minmax(0,1fr); gap:16px; padding-block:16px 4px; }

    .dock :global(.primary) { width:100%; }
  }
  @media (max-width:420px) {
    .phase h3 { margin-inline:2px; font-size:.75rem; text-align:center; line-height:1.15; }
    .phase h3 :global(svg) { display:none; }
  }
  .dock :global(.primary) { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
</style>
