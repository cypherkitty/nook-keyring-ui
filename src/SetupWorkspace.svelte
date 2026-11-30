<script>
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import Check from "@lucide/svelte/icons/check";
  import VaultLocations from "./VaultLocations.svelte";

  let { current, completed, receiving = false, heading = "", action, footer } = $props();
  const sourceLabel = $derived(receiving ? "Invite sender" : "My device");
  const groups = $derived([
    { label: sourceLabel, start: 1, labels: ["Set up", "Add cloud", "Create link"] },
    { label: receiving ? "My device" : "My other device", start: 4, labels: ["Set up", "Join vault"] }
  ]);
  const fraction = $derived(current == null ? undefined : (current - 1) / 4);
</script>

<article class="workpiece" aria-labelledby="vault-identity"
  style:--step-position={fraction === undefined ? undefined : `calc(var(--marker) / 2 + (100% - var(--marker)) * ${fraction})`}>
  <VaultLocations {receiving} {sourceLabel} />

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-label={heading || "Device setup"}>
    {#if heading}<h2>{heading}</h2>{/if}
    <div class="progress" class:active={current != null}>
      <div class="journey" aria-label="Setup progress" role="group"
        style:--tick-focus={fraction === undefined ? undefined : fraction * 100 + "%"}>
        {#each groups as group}
          <ol class="steps" start={group.start} aria-label={group.label}
            style:--tracks={2 * group.labels.length - 1}>
            {#each group.labels as label, i}
              {@const number = group.start + i}
              <li style:grid-column={2 * i + 1} aria-current={number === current ? "step" : undefined} class:done={number <= completed}>
                {#if number === current}
                  <ArrowDown class="step-pointer" size={20} aria-hidden="true" />
                {/if}
                <span class="marker">
                  <span class="sr-only">Step </span>0{number}
                  {#if number <= completed}<Check class="badge" size={12} aria-hidden="true" />{/if}
                </span>
                <span class="caption">{label}</span>
                {#if number <= completed}<span class="sr-only">Complete</span>{/if}
              </li>
            {/each}
          </ol>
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
    --marker:44px;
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
  .setup-panel h2 { margin:0 0 14px; font-size:1.12rem; font-weight:560; }
  .progress.active { padding-top:20px; }
  .steps li :global(.step-pointer) {
    position:absolute;
    bottom:calc(100% + 6px);
    left:50%;
    transform:translateX(-50%);
    color:var(--quiet);
    pointer-events:none;
  }
  .journey {
    position:relative;
    display:grid;
    grid-template-columns:repeat(4, var(--marker) minmax(0,1fr)) var(--marker);
  }
  .steps { grid-column:span var(--tracks); display:grid; grid-template-columns:subgrid; }
  .steps:last-child { grid-column-end:-1; }
  .caption { width:max-content; max-width:min(19vw, 14ch); }
  .steps:first-child li:first-child .caption { align-self:start; text-align:start; }
  .steps:last-child li:last-child .caption { align-self:end; text-align:end; }
  .journey::before {
    content:"";
    position:absolute;
    pointer-events:none;
    inset-inline:calc(var(--marker) / 2);
    top:calc(var(--marker) / 2 - 7px);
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
  .steps li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; gap:9px; text-align:center; color:var(--quiet); font-size:.86rem; line-height:1.35; overflow-wrap:anywhere; }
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
    width:min(40px,var(--marker));
    height:2px;
    background:var(--signal);
  }
  @media (max-width:540px) {
    .workpiece { --marker:32px; }
    .steps li { font-size:.76rem; text-wrap:balance; }
    .dock { grid-template-columns:minmax(0,1fr); gap:16px; padding-block:16px 4px; }

    .dock :global(.primary) { width:100%; }
  }
  .dock :global(.primary) { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
</style>
