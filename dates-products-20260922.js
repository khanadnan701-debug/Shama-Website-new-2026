(() => {
  'use strict';
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;
  if (typeof categories === 'undefined' || !Array.isArray(categories)) return;

  const items = [
    ['Shama Ajwa Dates','6347 - 800g / 6392 - 400g','/assets/cloudinary-shama/dates/shama-ajwa-dates-800g-734a417a7b85.webp?v=6acc9c430edb'],
    ['Shama Sagai Dates','6361 - 800g / 6415 - 400g','/assets/cloudinary-shama/dates/shama-sagai-dates-800g-8ef529bc35d1.webp?v=e887951cf09e'],
    ['Shama Khudri Dates','6378 - 800g / 6422 - 400g','/assets/cloudinary-shama/dates/shama-khudri-dates-800g-2d98445d8d49.webp?v=8582f1801b9e'],
    ['Shama Safawi Dates','6354 - 800g / 6408 - 400g','/assets/cloudinary-shama/dates/shama-safawi-dates-800g-41ca20a5d657.webp?v=d7e4458ebc58'],
    ['Shama Khudri Dates (New Pack)','800g / 400g','/assets/cloudinary-shama/dates/shama-khudri-new-dates-800g-165017aba30a.webp?v=d5a6c017ee94'],
    ['Shama Ajwa Dates (New Pack)','800g / 400g','/assets/cloudinary-shama/dates/shama-ajwa-new-dates-800g-4534f3e296aa.webp?v=9fcff69e191b'],
    ['Shama Sukkari Dates','6385 - 800g / 6439 - 400g','/assets/cloudinary-shama/dates/shama-sukkari-dates-800g-9b8641bad644.webp?v=0eb5679f9360'],
    ['Shama Sukkari Dates (Pack 2)','800g / 400g','/assets/cloudinary-shama/dates/shama-sukkari-dates-800g-e6bc639f53a3.webp?v=7660c4706b0c'],
    ['Shama Anber Dates','5722 - 800g / 400g','/assets/cloudinary-shama/dates/shama-anber-dates-800g-583327241983.webp?v=f164d7e19023']
  ].map(([title,pack,image])=>({category:'dates',title,pack,image}));

  productData.push(...items);
  if (!categories.some(x=>x.slug==='dates')) categories.push({
    slug:'dates', name:'Dates', desc:'Premium date varieties selected for retail and gifting',
    image:items[0].image
  });
})();