/**
 * Generates a placeholder image data-URL for slides
 * whose real images haven't been added yet.
 *
 * Usage:
 *   import { placeholder } from '../assets/placeholder';
 *   <SlideImage src={placeholder('My Diagram')} alt="..." />
 */
export function placeholder(label: string, w = 600, h = 400): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect fill="#f1f5f9" width="${w}" height="${h}" rx="12"/>
    <rect fill="#e2e8f0" x="20" y="20" width="${w - 40}" height="${h - 40}" rx="8" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 4"/>
    <text x="${w / 2}" y="${h / 2 - 10}" text-anchor="middle" fill="#64748b" font-family="system-ui" font-size="15" font-weight="600">[图片占位]</text>
    <text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" fill="#94a3b8" font-family="system-ui" font-size="13">${label}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
