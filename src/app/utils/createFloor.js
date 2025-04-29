export const createFloor = () => {
    const floorChars = ['.', ',', '`', '\'', '-', ':', ';', '_', '/', '\\', '|', '^', '#', '%', '[', ']', '<', '>'];
    const char = floorChars[Math.floor(Math.random() * floorChars.length)];
  
    // Brighter color for testing
    const hue = Math.floor(Math.random() * 360);
    const saturation = Math.floor(Math.random() * 50) + 20; // 50% - 100% saturation
    const lightness = Math.floor(Math.random() * 30) + 10;  // 50% - 80% lightness
    const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  
    return { char, color };
  };