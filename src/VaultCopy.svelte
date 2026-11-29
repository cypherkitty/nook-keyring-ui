<script>
  import Key from "@lucide/svelte/icons/key-round";
  let { vault, caption, pending = false } = $props();
</script>

<div class="vault-file" class:pending>
  <span class="cover"><Key size={23} strokeWidth={1.7} aria-hidden="true" /></span>
  <div><strong>{vault || "Personal vault"}</strong><small>{caption}</small></div>
</div>

<style>
  .vault-file { display:flex; align-items:center; gap:14px; min-width:0; }
  .cover { flex:none; display:grid; place-items:center; width:46px; height:57px; border-radius:3px 7px 7px 3px; color:#642934; background:#ffa393; border-left:5px solid #ce716a; box-shadow:inset 0 -3px #0001; }
  .pending .cover { background:transparent; border:1px dashed #978b94; color:#817380; box-shadow:none; }
  strong, small { display:block; overflow-wrap:anywhere; }
  strong { font-size:1.06rem; letter-spacing:-.025em; }
  small { font-size:.82rem; margin-top:3px; color:var(--quiet); }
</style>
