(() => {
  'use strict';
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;

  const sugarProducts = [
    {
      category:'sugar',
      title:'Tatcan Powdered Sugar',
      pack:'18946 - 1kg',
      group:'Sugar & Sugar Cubes',
      image:'/assets/cloudinary-shama/sugar/sucre-en-poudre-tatcan-1kg-b367e49d2153.webp'
    },
    {
      category:'sugar',
      title:'Dousuc Sugar Cubes',
      pack:'0018A - 1kg',
      group:'Sugar & Sugar Cubes',
      image:'/assets/cloudinary-shama/sugar/sucre-morceau-dousuc-1kg-d5ee549d5f9e.webp'
    },
    {
      category:'sugar',
      title:'Granulated Sugar',
      pack:'18945 - 25kg',
      group:'Sugar & Sugar Cubes',
      image:'/assets/cloudinary-shama/sugar/sucre-en-poudre-25kg-cef38c060c3a.webp'
    },
    {
      category:'sugar',
      title:'Shama Desi Gur',
      pack:'3858B - 500g',
      group:'Shama Desi Gur',
      image:'/assets/cloudinary-shama/sugar/shama-desi-gur-500g-1a7270cff446.webp'
    },
    {
      category:'sugar',
      title:'Shama Desi Shakkar',
      pack:'19087 - 500g',
      group:'Shama Desi Shakkar',
      image:'/assets/cloudinary-shama/sugar/shama-desi-shakkar-500g-a8828f084958.webp'
    },
    {
      category:'sugar',
      title:'Shakkar',
      pack:'19048 - 1kg',
      group:'Shama Desi Shakkar',
      image:'/assets/cloudinary-shama/sugar/shakkar-1kg-50a8e4eda1c0.webp'
    },
    {
      category:'sugar',
      title:'Shama Desi Shakkar',
      pack:'1kg',
      group:'Shama Desi Shakkar',
      image:'/assets/cloudinary-shama/sugar/shama-desi-shakkar-1kg-1f87915709e4.webp'
    },
    {
      category:'sugar',
      title:'Shama Desi Gur',
      pack:'3865B - 1kg x 6',
      group:'Shama Desi Gur',
      image:'/assets/cloudinary-shama/sugar/shama-desi-gur-1kg-x6-dd18cf75fc1d.webp'
    }
  ];

  const others = productData.filter(item => item.category !== 'sugar');
  productData.splice(0, productData.length, ...others, ...sugarProducts);
})();