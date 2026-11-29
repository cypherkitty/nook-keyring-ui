<script>
  import KeyRound from "@lucide/svelte/icons/key-round";
  let { vault, caption } = $props();
</script>

<div class="vault-file">
  <span class="vault-mark"><KeyRound size={32} strokeWidth={1.7} aria-hidden="true" /></span>
  <div><strong>{vault || "Personal vault"}</strong><small>{caption}</small></div>
</div>

<style>
  .vault-file { display:flex; align-items:center; gap:14px; min-width:0; }
  .vault-mark { flex:none; display:grid; place-items:center; width:46px; height:46px; color:var(--canvas); background:var(--signal); }
  strong, small { display:block; overflow-wrap:anywhere; }
  strong { font-size:1.06rem; letter-spacing:-.025em; }
  small { font-size:.82rem; margin-top:3px; color:var(--quiet); }
</style>
