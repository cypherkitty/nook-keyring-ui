<script>
  import Laptop from "@lucide/svelte/icons/laptop";
  import Phone from "@lucide/svelte/icons/smartphone";
  import FileLock from "@lucide/svelte/icons/file-lock";
  import Plus from "@lucide/svelte/icons/plus";

  let { name, phone = false, onSetup } = $props();
</script>

{#snippet keyFace()}
  <span class="metal" aria-hidden="true">
    <span class="blade"></span>
    <span class="head">
      <span class="eye"></span>
      {#if phone}<Phone size={34}/>{:else}<Laptop size={36}/>{/if}
      {#if !onSetup}<span class="copy"><FileLock size={16}/></span>{/if}
    </span>
  </span>
  <strong>{#if onSetup}<Plus size={14}/>{/if}{name}</strong>
  {#if !onSetup}<small>Offline copy</small>{/if}
{/snippet}

{#if onSetup}
  <button type="button" class="device-key blank" id="set-up-device" onclick={onSetup}>{@render keyFace()}</button>
{:else}
  <div class="device-key" class:phone>{@render keyFace()}</div>
{/if}

<style>
  .device-key { position:relative; display:flex; flex-direction:column; align-items:center; max-width:100%; color:var(--ink); }
  .metal { width:94px; height:166px; position:relative; display:block; filter:drop-shadow(1px 5px 3px #0004); }
  .head { position:absolute; inset:0 0 auto; height:83px; display:grid; place-content:end center; padding-bottom:11px; border-radius:23px 23px 18px 18px; color:#43240d; border:1px solid #ffd4a2; background:linear-gradient(120deg,#d98947,#ffcb91 29%,#e3934c 67%,#b46b32); box-shadow:inset 0 0 0 3px #89471c4d; }
  .eye { position:absolute; top:8px; left:calc(50% - 6px); width:12px; height:12px; border-radius:50%; background:#151819; box-shadow:0 1px 1px #ffdeb2,inset 0 2px 2px #000; }
  .blade { position:absolute; top:70px; left:calc(50% - 15px); width:30px; height:90px; background:linear-gradient(90deg,#d7a176 0 19%,#83522e 20% 26%,#f7bd84 29% 41%,#d89b68 43%); clip-path:polygon(0 0,100% 0,100% 37%,69% 46%,100% 55%,100% 65%,63% 74%,84% 80%,38% 100%,0 89%); }
  .copy { position:absolute; bottom:4px; right:5px; background:#44291a; color:#ffca92; border-radius:3px; padding:2px; }
  strong { display:inline-flex; align-items:center; justify-content:center; gap:4px; overflow-wrap:anywhere; max-width:100%; font-size:.91rem; margin-top:10px; }
  small { color:var(--quiet); font-size:.76rem; }
  .phone .metal { filter:grayscale(1) drop-shadow(1px 5px 3px #0004); }
  .blank .metal { transform:translateY(9px) rotate(-8deg); filter:none; transition:transform .18s; }
  .blank .head { color:#d4c4ac; background:#292825; border:1px dashed #ad9a82; box-shadow:none; }
  .blank .blade { background:linear-gradient(90deg,#61594f 0 18%,#373531 20% 34%,#544e46 35%); }
  .blank strong { background:var(--signal); color:var(--canvas); padding:8px 10px; border-radius:5px; font-weight:620; }
  .blank:hover .metal, .blank:focus-visible .metal { transform:translateY(4px) rotate(-3deg); }
  @media(prefers-reduced-motion:no-preference) {
    .device-key:not(.blank) .metal { transform-origin:50% 12px; animation:attach .42s ease-out; }
    @keyframes attach { from { transform:translateY(10px) rotate(-7deg); } 70% { transform:rotate(2deg); } }
  }
  @media(prefers-reduced-motion:reduce) { .blank .metal { transition:none; } }
</style>
