export const preserveUTMParams = (path: string): string => {
  if (typeof window === 'undefined') return path;
  
  const urlParams = new URLSearchParams(window.location.search);
  const utmParams = new URLSearchParams();
  
  // Extract only UTM parameters
  urlParams.forEach((value, key) => {
    if (key.startsWith('utm_')) {
      utmParams.append(key, value);
    }
  });
  
  const utmString = utmParams.toString();
  if (!utmString) return path;
  
  // Add UTM params to the path
  const separator = path.includes('?') ? '&' : '?';
  return `${path}${separator}${utmString}`;
};
