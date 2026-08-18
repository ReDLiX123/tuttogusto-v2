export function getImageUrl(src: string): string {
  if (!src) return '';
  if (src.startsWith('http') || src.startsWith('data:')) {
    return src;
  }

  let cleanSrc = src;
  if (cleanSrc.startsWith('/tuttogusto-v2/')) {
    cleanSrc = cleanSrc.replace('/tuttogusto-v2', '');
  }
  if (cleanSrc.startsWith('/tuttogusto/')) {
    cleanSrc = cleanSrc.replace('/tuttogusto', '');
  }
  if (!cleanSrc.startsWith('/')) {
    cleanSrc = `/${cleanSrc}`;
  }

  // Dynamically detect GitHub Pages subpath environment vs Vercel / Localhost
  const isGithubPages =
    typeof window !== 'undefined'
      ? window.location.hostname.includes('github.io')
      : process.env.BUILD_TARGET === 'gh-pages';

  const basePath = isGithubPages ? '/tuttogusto-v2' : '';
  return `${basePath}${cleanSrc}`;
}
