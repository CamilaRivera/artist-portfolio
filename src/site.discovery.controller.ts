import { Controller, Get, Header } from '@nestjs/common';
import { getLanguage } from './app.internationalization';
import { getPageUrl, getSiteConfig, pagePaths } from './site.config';
import { galleryDrawings } from './db.images';
import { previewImagePath } from './image.assets';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

@Controller()
export class SiteDiscoveryController {
  private readonly config = getSiteConfig();

  @Get('/robots.txt')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  robots() {
    const origin = this.config.origins[getLanguage()];
    return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
  }

  @Get('/sitemap.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  sitemap() {
    const language = getLanguage();
    const entries = pagePaths.map((path) => {
      const url = escapeXml(getPageUrl(this.config, language, path));
      if (path !== '/gallery') return `  <url><loc>${url}</loc></url>`;
      // Keep the original filename case in these content-versioned image URLs.
      const images = galleryDrawings.map((image) => {
        const src = new URL(
          previewImagePath(image),
          this.config.origins[language],
        );
        return `    <image:image><image:loc>${escapeXml(src.href)}</image:loc></image:image>`;
      });
      return [`  <url><loc>${url}</loc>`, ...images, '  </url>'].join('\n');
    });
    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n');
  }
}
