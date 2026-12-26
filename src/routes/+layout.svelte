<script>
  import { onMount } from "svelte";
  // Chrome (topbar/footer) belongs to each route, not here.
  let { children } = $props();
  // app.html's bundle-failure fallback: once mounted, a stray rejection must not strip .js
  onMount(() => window.removeEventListener("unhandledrejection", window.dropJs));
</script>

{@render children()}
