/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://quickminitools.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [
    '/api/*',
    '/_next/*',
    '/admin/*',
    '/private/*',
    '/temp/*',
    '/draft/*',
    '/*.json',
    '/*.xml',
    '/*.txt',
    '/search?*',
    '/filter?*',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
          '/temp/',
          '/draft/',
          '/*.json$',
          '/*.xml$',
          '/*.txt$',
          '/search?',
          '/filter?',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
        ],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
        ],
      },
    ],
    additionalSitemaps: [
      'https://quickminitools.com/sitemap.xml',
    ],
  },
  // Custom function to generate additional pages
  additionalPaths: async (config) => {
    const result = [];
    
    // Read tools from JSON file
    const allTools = require('./public/tools.json');
    
    // Utility functions
    const getToolById = (id) => allTools.find(tool => tool.id === id && tool.ready !== false);
    const getAllToolIds = () => allTools.filter(tool => tool.ready !== false).map(tool => tool.id);
    
    // Get all ready tool IDs
    const toolIds = getAllToolIds();
    
    // Generate entries for all tool pages with their actual updatedAt dates
    for (const toolId of toolIds) {
      const tool = getToolById(toolId);
      if (tool && tool.ready !== false) {
        result.push({
          loc: `/${tool.category}/${toolId}`,
          lastmod: tool.updatedAt || new Date().toISOString(),
          changefreq: 'monthly',
          priority: 0.8,
          // Add image sitemap data for tools that might have images
          alternateRefs: [
            {
              href: `https://quickminitools.com/${tool.category}/${toolId}`,
              hreflang: 'en',
            },
          ],
        });
      }
    }
    
    // Add category pages
    const categories = [
      'development',
      'finance', 
      'network',
      'health',
      'chemistry',
      'physics',
      'converter',
      'text-tools',
      'biology',
      'ecology',
      'construction'
    ];
    
    for (const category of categories) {
      result.push({
        loc: `/${category}`,
        lastmod: new Date().toISOString(),
        changefreq: 'weekly',
        priority: 0.9,
        alternateRefs: [
          {
            href: `https://quickminitools.com/${category}`,
            hreflang: 'en',
          },
        ],
      });
    }
    
    // Add static pages
    const staticPages = [
      { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
      { path: '/terms', priority: 0.3, changefreq: 'yearly' },
    ];
    
    for (const page of staticPages) {
      result.push({
        loc: page.path,
        lastmod: new Date().toISOString(),
        changefreq: page.changefreq,
        priority: page.priority,
        alternateRefs: [
          {
            href: `https://quickminitools.com${page.path}`,
            hreflang: 'en',
          },
        ],
      });
    }
    
    return result;
  },
  // Transform function to add additional metadata
  transform: async (config, path) => {
    // Add custom metadata for tool pages
    if (path !== '/' && !path.startsWith('/api') && !path.startsWith('/_next')) {
      // Check if this is a tool page: /[category]/[toolId]
      const pathParts = path.split('/').filter(Boolean);
      if (pathParts.length === 2) {
        const [category, toolId] = pathParts;
        
        try {
          const allTools = require('./public/tools.json');
          const tool = allTools.find(t => t.id === toolId && t.category === category && t.ready !== false);
          
          if (tool) {
            return {
              loc: path,
              lastmod: tool.updatedAt || new Date().toISOString(),
              changefreq: 'monthly',
              priority: 0.8,
              // Add image sitemap data if tool has images
              ...(tool.icon && {
                images: [
                  {
                    loc: tool.icon,
                    title: tool.name,
                    caption: tool.description,
                  },
                ],
              }),
            };
          }
        } catch (error) {
          console.log('Error getting tool info:', error);
        }
      }
    }
    
    return {
      loc: path,
      lastmod: new Date().toISOString(),
      changefreq: 'weekly',
      priority: 1.0,
    };
  },
  // Sitemap size configuration - set to a high number to avoid splitting
  sitemapSize: 50000,
  // Compression
  compress: true,
  // Custom headers
  headers: {
    '/sitemap.xml': [
      {
        key: 'Cache-Control',
        value: 'public, max-age=3600, must-revalidate',
      },
    ],
    '/robots.txt': [
      {
        key: 'Cache-Control',
        value: 'public, max-age=3600, must-revalidate',
      },
    ],
  },
}; 