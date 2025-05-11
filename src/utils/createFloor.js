export const createFloor = () => {
    const floorChars = ['.', ',', '`', '#', '%'];
    const char = floorChars[Math.floor(Math.random() * floorChars.length)];
  
    // Brighter color for testing
    const hue = Math.floor(Math.random() * 360);
    const saturation = Math.floor(Math.random() * 50) + 20; // 50% - 100% saturation
    const lightness = Math.floor(Math.random() * 20) + 10;  // 10% - 30% lightness
    const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  
    return { char, color };
  };