module.exports = {
  siteMetadata: {
    title: 'Web studio | digital solutions',
    siteUrl: 'https://www.creatiweb.ca',
    description: 
      'CREATIWEB is a web studio who helps store owners increase their sales. We are specialized in developing Shopify ecommerce websites for clients all over the world.',
    keywords: 
      'developer,digital,solutions,ecommerce,shopify,partner,web,studio,design,cloud'
  },
  pathPrefix: `/cds`,
  plugins: [
    {
      resolve: `gatsby-plugin-google-gtag`,
      options: {
        trackingIds: [process.env.GATSBY_GOOGLE_ANALYTICS_TRACKING_ID || "none"],
      },
    },
    {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: process.env.GATSBY_GOOGLE_TAGMANAGER_ID || "none",
        includeInDevelopment: false,
        defaultDataLayer: { platform: "gatsby" },
        routeChangeEventName: process.env.GATSBY_ROUTE_CHANGE || "gatsby-route-change",
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'CREATIWEB studio',
        short_name: 'Creatiweb',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#0062ff',
        display: 'browser',
        icon: `src/images/logo-manifest.png`,
      },
    },
    {
      resolve: 'gatsby-theme-carbon',
      options: {
        navigationStyle: 'header', 
        iconPath: './src/images/logo-manifest.png',
        additionalFontWeights: ['200', '200i'],
        mdxExtensions: ['.mdx'],
        titleType: 'page',
      },
    },
    `gatsby-plugin-sitemap`,
  ],
};
