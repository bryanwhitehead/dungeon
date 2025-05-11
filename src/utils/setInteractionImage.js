// src/utils/setInteractionImage.js
export const getAbsoluteImagePath = (imagePath) => {
  // Clean the incoming image path
  const cleanPath = imagePath.replace(/^\.?\//, '').replace(/\/+/g, '/');

  // Determine the base path
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const basePath = isLocalhost ? '' : '/dungeon';

  // Prevent double prefixing
  const fullPath = `${basePath}/${cleanPath}`.replace(/\/+/g, '/');

  // Remove any accidental double prefixes
  const normalizedPath = fullPath.replace(/\/dungeon\/dungeon\//g, '/dungeon/');

  console.log('🚀 Full Image Path:', normalizedPath);  // Debugging

  return normalizedPath;
};