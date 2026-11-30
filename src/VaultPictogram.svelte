<script module>
  // Each character in a silhouette is one dot pitch.
  const device = [
    ".#########.",
    "#.........#",
    "#...###...#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#.........#",
    "#..#####..#",
    "#.........#",
    ".#########."
  ];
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
  const rows = $derived(isDevice ? device : cloud);
  const width = $derived(rows[0].length);
  const height = $derived(rows.length);
  const decorative = $derived(compact || !isDevice);
</script>

<svg
  width={compact ? 12 : `calc(var(--dot-pitch) * ${width})`}
  viewBox={`0 0 ${width} ${height}`}
  fill="currentColor"
  role={decorative ? undefined : "img"}
  aria-label={decorative ? undefined : "Encrypted vault copy"}
  aria-hidden={decorative ? "true" : undefined}
>
  {#each rows as row, y}
    {#each row as cell, x}
      {#if cell === "#"}<circle cx={x + 0.5} cy={y + 0.5} r=".38" />{/if}
    {/each}
  {/each}
  {#if isDevice}
    <g transform={`translate(${width / 2} ${height / 2})`}>
      <path d="M-1.5 0v-1.25a1.5 1.5 0 0 1 3 0V0" fill="none" stroke="currentColor" stroke-width=".85" />
      <rect x="-2.3" y="-.45" width="4.6" height="3.5" rx=".5" />
    </g>
  {/if}
</svg>
