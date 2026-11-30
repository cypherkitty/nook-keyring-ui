<script module>
  // Each character in the cloud silhouette is one dot pitch.
  const cloud = [
    "........###......",
    ".......#...#.....",
    "......#.....#....",
    "...##.#.....#....",
    "..#..#......#.##.",
    ".#...........#..#",
    ".#..............#",
    "#...............#",
    "#...............#",
    ".#.............#.",
    "..#############.."
  ];
</script>

<script>
  let { kind = "device", compact = false } = $props();
  const isDevice = $derived(kind === "device");
  const size = 13;
  const width = $derived(isDevice ? size : cloud[0].length);
  const height = $derived(isDevice ? size : cloud.length);
  const decorative = $derived(compact || !isDevice);
</script>

<svg
  width={compact ? 16 : `calc(var(--dot-pitch) * ${width})`}
  viewBox={`0 0 ${width} ${height}`}
  fill="currentColor"
  role={decorative ? undefined : "img"}
  aria-label={decorative ? undefined : "Encrypted vault copy"}
  aria-hidden={decorative ? "true" : undefined}
>
  {#if isDevice}
    <rect x=".5" y=".5" width={size - 1} height={size - 1} fill="none"
      stroke="currentColor" stroke-width={compact ? 1 : .76}
      stroke-linecap="round" stroke-dasharray={compact ? undefined : "0 1"} />
    <g transform={`translate(${size / 2} ${size / 2})`}>
      <path d="M-1.5 0v-1.25a1.5 1.5 0 0 1 3 0V0" fill="none" stroke="currentColor" stroke-width=".85" />
      <rect x="-2.3" y="-.45" width="4.6" height="3.5" rx=".5" />
    </g>
  {:else}
    {#each cloud as row, y}
      {#each row as cell, x}
        {#if cell === "#"}<circle cx={x + 0.5} cy={y + 0.5} r=".38" />{/if}
      {/each}
    {/each}
  {/if}
</svg>
