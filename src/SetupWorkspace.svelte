<script>
  import Check from "@lucide/svelte/icons/check";
  import VaultLocations from "./VaultLocations.svelte";

  let { steps, activeStep, receiving = false, heading = "", action, actionStep = activeStep, footer } = $props();
  const firstStep = $derived(receiving ? 4 : 1);
</script>

<article class="workpiece" class:receiving aria-labelledby="vault-identity">
  <VaultLocations {receiving} />

  <section class="setup-panel" id="location-cloud" tabindex="-1" aria-label={heading || "Device setup"}>
    {#if heading}<h2>{heading}</h2>{/if}
    <ol class="steps" start={firstStep} aria-label="Setup progress" style:--tick-focus={activeStep === null ? undefined : activeStep * 100 / (steps.length - 1) + "%"}>
      {#each steps as step, i}
        {@const done = step.complete && i !== activeStep}
        <li class:done aria-current={i === activeStep ? "step" : undefined}>
          {#if i === activeStep}<span class="step-pointer" aria-hidden="true"></span>{/if}
          <span class="marker" aria-hidden="true">
            {#if done && !receiving}
              <Check size={18} />
            {:else}
              0{firstStep + i}
              {#if done}<Check class="badge" size={14} />{/if}
            {/if}
          </span>
          <span>{step.label}</span>
          {#if done}<span class="sr-only">Complete</span>{/if}
        </li>
      {/each}
    </ol>
  </section>

  {#if action}
    <section class="dock" data-anchored={actionStep !== null ? "" : undefined} style:--position={actionStep === null ? undefined : actionStep / (steps.length - 1)} aria-label="Current setup action">
      {@render action()}
    </section>
  {/if}
  {#if footer}<div class="membership">{@render footer()}</div>{/if}
</article>

<style>
  .workpiece {
    --dot-pitch:clamp(3px,.55vw,3.5px);
    --first-width:calc(21 * var(--dot-pitch));
    --last-width:calc(11 * var(--dot-pitch));
    --end-track:clamp(92px,20vw,132px);
    --first-inset:calc((var(--end-track) - var(--first-width)) / 2);
    --last-inset:calc((var(--end-track) - var(--last-width)) / 2);
    --setup-columns:var(--end-track) minmax(0,1fr) var(--end-track);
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
    left:calc(50% + (var(--last-inset) - var(--first-inset)) / 2);
    width:100cqw;
    transform:translateX(-50%);
    pointer-events:none;
  }
  .setup-panel {
    --marker:44px;
    --diagram-gap:clamp(28px,5vh,44px);
    margin-top:var(--diagram-gap);
  }
  .receiving {
    --first-width:calc(11 * var(--dot-pitch));
    --last-width:calc(17 * var(--dot-pitch));
  }
  .receiving .steps li:last-child { grid-column:3; }
  .marker :global(.badge) { position:absolute; right:-2px; bottom:-2px; background:var(--canvas); border-radius:50%; }
  .setup-panel h2 { margin:0 0 16px; font-size:1.12rem; font-weight:560; }
  .steps {
    position:relative;
    display:grid;
    grid-template-columns:var(--setup-columns);
  }
  .steps::before {
    content:"";
    position:absolute;
    pointer-events:none;
    inset-inline:calc(var(--end-track) / 2);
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
  .steps:has([aria-current="step"])::before {
    opacity:1;
    mask-image:linear-gradient(90deg,
      #0002 calc(var(--tick-focus) - 85%),
      #0004 calc(var(--tick-focus) - 45%),
      #000 var(--tick-focus),
      #0004 calc(var(--tick-focus) + 45%),
      #0002 calc(var(--tick-focus) + 85%));
  }
  .steps li { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; gap:9px; padding-inline:4px; text-align:center; color:var(--quiet); font-size:.86rem; line-height:1.35; overflow-wrap:anywhere; }
  .step-pointer {
    position:absolute;
    left:50%;
    top:calc(0px - var(--diagram-gap));
    height:calc(var(--diagram-gap) - 6px);
    width:2px;
    transform:translateX(-50%);
    background:var(--quiet);
    pointer-events:none;
  }
  .step-pointer::after {
    content:"";
    position:absolute;
    left:50%;
    bottom:0;
    width:9px;
    height:9px;
    border:solid var(--quiet);
    border-width:0 2px 2px 0;
    transform:translateX(-50%) rotate(45deg);
  }
  .marker { box-shadow:0 0 0 6px var(--canvas); position:relative; display:grid; place-items:center; width:var(--marker); height:var(--marker); border-radius:50%; border:1px solid var(--rule); background:var(--canvas); font:400 .82rem var(--mono); }
  .steps [aria-current] { color:var(--ink); font-weight:560; }
  .steps [aria-current="step"] .marker { border:2px solid #fc6701; background:var(--signal); color:var(--canvas); }
  .done .marker { border-color:var(--quiet); color:var(--ink); }
  .membership { margin-top:16px; text-align:center; color:var(--quiet); font:.72rem var(--mono); }
  .dock {
    position:relative;
    isolation:isolate;
    --track-length:calc(100% - (var(--first-width) + var(--last-width)) / 2);
    --anchor:calc(var(--first-width) / 2 + var(--position) * var(--track-length));
    display:grid;
    grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);
    gap:20px;
    align-items:center;
    margin-top:20px;
    margin-inline:var(--first-inset) var(--last-inset);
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
    left:var(--anchor);
    top:-1px;
    transform:translateX(-50%);
    width:40px;
    height:2px;
    background:var(--signal);
  }
  @media (max-width:540px) {
    .dock { grid-template-columns:minmax(0,1fr); gap:16px; padding-block:16px 4px; }

    .dock :global(.primary) { width:100%; }
  }
  .dock :global(.primary) { min-height:44px; padding:10px 20px; background:var(--signal); color:var(--canvas); font-weight:600; }
</style>
