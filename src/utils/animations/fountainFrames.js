export const fountainFrames = [
  // Frame 0 - Bubble starts in the middle, rises a bit
  [
    { char: '·', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 1 - Bubble rises higher and starts to drift left
  [
    { char: '°', dx: -2, dy: -4 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 2 - Bubble reaches the top and moves further left
  [
    { char: '·', dx: -4, dy: -5 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 3 - Bubble resets, no bubble this frame
  [
    { char: ' ', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 4 - Bubble starts in the middle again, this time drifting right
  [
    { char: '·', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 5 - Bubble rises higher and starts to drift right
  [
    { char: '°', dx: 2, dy: -4 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 6 - Bubble reaches the top and moves further right
  [
    { char: '·', dx: 4, dy: -5 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
  // Frame 7 - Bubble resets, no bubble this frame
  [
    { char: ' ', dx: 0, dy: -3 },
    { char: 'u', dx: 0, dy: 3 },
    { char: '_', dx: 0, dy: 1 }
  ],
];