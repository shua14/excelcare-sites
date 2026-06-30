export const siteConfig = {
  location: 'wayne',
  name: 'Excelcare at Wayne',
  tagline: 'Post-Acute Rehabilitation and Nursing Center',
  phone: '(973) 790-5800',
  phoneHref: 'tel:9737905800',
  address: {
    line1: '296 Hamburg Turnpike',
    city: 'Wayne',
    state: 'NJ',
    zip: '07470',
  },
  assetBase: '/sites/wayne',
  formAction: 'https://formspree.io/f/xplaceholder',
  covidPassword: 'excelcare2024',
  apploiUrl: 'https://apploi.link/excelcareatwayne-career-page',
  social: {
    facebook: 'https://www.facebook.com/excelcarewayne/',
    instagram: 'https://www.instagram.com/excelcarewayne/',
  },
  reviews: [
    {
      label: 'Wellness.com',
      url: 'https://www.wellness.com/dir/6343703/nursing-home/nj/wayne/excel-care-at-wayne#referrer',
    },
    {
      label: 'SeniorAdvisor',
      url: 'https://www.senioradvisor.com/local/regency-gardens-wayne-nj/?reviews',
    },
  ],
} as const;
