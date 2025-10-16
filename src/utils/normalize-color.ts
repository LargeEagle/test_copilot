// A simplified version of react-native normalize-colors for web
const normalizeColor = (color: string | number): number | null => {
  if (typeof color === 'number') {
    if (color >>> 0 === color && color >= 0 && color <= 0xffffffff) {
      return color;
    }
    return null;
  }

  // Ordered based on occurrence
  if (color.startsWith('#')) {
    const hexStr = color.slice(1);
    if (hexStr.length === 3) {
      const r = parseInt(hexStr[0] + hexStr[0], 16);
      const g = parseInt(hexStr[1] + hexStr[1], 16);
      const b = parseInt(hexStr[2] + hexStr[2], 16);
      return (0xff << 24) | (r << 16) | (g << 8) | b;
    } else if (hexStr.length === 6) {
      const colorNum = parseInt(hexStr, 16);
      return (0xff << 24) | colorNum;
    } else if (hexStr.length === 8) {
      return parseInt(hexStr, 16);
    }
  }

  // Handle named colors
  const namedColors: Record<string, number> = {
    transparent: 0x00000000,
    white: 0xffffffff,
    black: 0xff000000,
  };

  const lowercaseColor = color.toLowerCase();
  if (lowercaseColor in namedColors) {
    return namedColors[lowercaseColor];
  }

  return null;
};

export { normalizeColor };
export default normalizeColor;