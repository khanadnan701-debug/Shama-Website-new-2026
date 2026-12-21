// Spices shared by the catalogue and product navigation.
(() => {
  const spiceProducts20260910 = [
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Ajwain (Lovage Seeds)","pack":"2806C - 100g x 20\n2882A - 300g x 10\n19047 - 1kg x 6","image":"/assets/spices/shama-ajwain-7d51c81d33b9.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Bay Leaves","pack":"","image":"/assets/spices/shama-bay-leaves-84987862f5a6.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Black Cardamom","pack":"3339C - 50g x 20\n3551C - 200g x 10\n3735C - 750g x 6","image":"/assets/spices/shama-black-cardamom-1df0048db39c.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Black Mustard Seed","pack":"3179C - 100g x 20\n3414 - 400g x 10\n1kg x 6","image":"/assets/spices/shama-black-mustard-218785518dec.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Black Pepper Whole","pack":"50g x 20\n3254C - 100g\n200g x 10\n750g x 6\n0840A - 1kg","image":"/assets/spices/shama-black-pepper-whole-dc460c051518.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Brown Mustard Seed","pack":"2820C - 100g\n3414C - 400g","image":"/assets/spices/shama-brown-mustard-seed-35232e6b924a.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Cloves Whole","pack":"3308A - 50g x 20\n3520C - 200g x 10\n3704C - 750g x 6","image":"/assets/spices/shama-cloves-whole-b1e79bc4d2ac.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Dalchini Whole (Cinnamon Sticks)","pack":"3360C - 50g x 20\n3582C - 200g x 10\n3766 - 400g x 6\n2486A - 1.5kg x 1","image":"/assets/spices/shama-dalchini-whole-df38e5fd3f3d.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Dhania Whole (Coriander Seeds)","pack":"3315C - 100g x 20\n200g\n400g x 10\n3711C - 750g\n1kg x 6","image":"/assets/spices/shama-dhania-whole-24a7fc4a2834.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Green Cardamom","pack":"3346C - 50g x 20\n3568C - 200g x 10\n3742C - 750g x 6","image":"/assets/spices/shama-green-cardamom-cba4152eca69.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Jeera Whole (Cumin)","pack":"3292C - 100g x 20\n3513C - 400g x 10\n3698C - 1kg x 6","image":"/assets/spices/shama-jeera-whole-1bcb7fc1711a.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Kalonji (Nigella Seeds)","pack":"2950C - 100g x 20\n2967C - 300g x 10\n1250A - 800g","image":"/assets/spices/shama-kalonji-d1a7d4f8e001.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Kasuri Methi","pack":"3681B - 100g","image":"/assets/spices/shama-kasuri-methi-100g-768febefc55c.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Kasuri Methi","pack":"5210 - 1kg","image":"/assets/spices/shama-kasuri-methi-1kg-25527bd245b5.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Methi Seeds (Fenugreek)","pack":"3285C - 100g x 20\n3506C - 400g x 10\n3681C - 1kg x 6","image":"/assets/spices/shama-methi-seeds-110be87863e7.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Panch Puran","pack":"0154A - 100g / 4756B - 1kg","image":"/assets/spices/shama-punchpooran-100g-dbd3f4462b7f.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Saunf (Fennel Seeds)","pack":"3247C - 100g x 20\n3469C - 400g x 10\n3650C - 1kg x 6","image":"/assets/spices/shama-saunf-e39926cc824f.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Heera Black Cardamom","pack":"19160 - 50g","image":"/assets/spices/heera-black-cardamom-50g-d5a285d72538.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Heera Black Cardamom","pack":"19162 - 700g","image":"/assets/spices/heera-black-cardamom-700g-a7d9cd73a000.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Heera Bay Leaves","pack":"1961A - 1kg","image":"/assets/spices/heera-bay-leaves-5f8860cb3919.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Amchur Powder (Mango Powder)","pack":"3377C - 100g x 20","image":"/assets/cloudinary-shama/spices/aamchur-pwdr-07bd3b989d4e.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Black Pepper Powder","pack":"3216C - 100g x 20\n3438C - 400g x 10\n3629C - 1kg x 6","image":"/assets/cloudinary-shama/spices/black-ppr-pwdr-63f62100a49c.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Chilli Crushed","pack":"3261C - 100g x 20\n400g x 10\n3667C - 750g\n1kg x 6","image":"/assets/cloudinary-shama/spices/chilli-crushed-fd1788da2e6a.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Chilli Powder","pack":"3162C - 100g x 20\n3407C - 400g x 10\n3612C - 1kg x 6","image":"/assets/cloudinary-shama/spices/chilli-powder-7dafcbfa2713.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Chilli Powder Extra Hot","pack":"2653 - 100g x 20\n3660 - 400g x 10\n3940A - 1kg x 6","image":"/assets/cloudinary-shama/spices/chilli-powder-ex-hot-83352bb36857.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Dhania Powder (Coriander Powder)","pack":"3278C - 100g x 20\n3490C - 400g x 10\n3674C - 1kg x 6","image":"/assets/cloudinary-shama/spices/dhania-powdr-557cd7c15fdc.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Fennel Powder","pack":"3193C - 100g x 20\n400g x 10\n1kg x 6","image":"/assets/spices/shama-saunf-fennel-powder.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Garam Masala Powder","pack":"3131A - 100g x 20\n3421 - 400g x 10\n3087A - 1kg x 6","image":"/assets/spices/shama-garam-masala-powder.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Garam Masala Whole","pack":"3834C - 100g x 20\n3841C - 200g x 10\n400g x 10\n1kg x 6","image":"/assets/cloudinary-shama/spices/garam-masala-whole-3730b85e8056.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Garlic Powder","pack":"3353C - 100g x 20\n3575C - 400g x 10\n3759C - 1kg x 6","image":"/assets/cloudinary-shama/spices/garlc-powde-440ad337c04c.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Ginger Powder","pack":"3322C - 100g x 20\n3544C - 400g x 10\n3728C - 1kg x 6","image":"/assets/cloudinary-shama/spices/ginger-powder-1298704d8c20.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Haldi Powder (Turmeric Powder)","pack":"3230C - 100g x 20\n3452C - 400g x 10\n3643C - 1kg x 6","image":"/assets/cloudinary-shama/spices/haldi-powder-95d8ec2f7fa6.webp"},
    {"category":"spices","group":"Spice Powders","title":"Shama Jeera Powder (Cumin)","pack":"3184C - 100g x 20\n3384C - 400g x 10\n3599C - 1kg x 6","image":"/assets/cloudinary-shama/spices/jeera-pwdr-3d7e9d0a3df6.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Madras Curry Hot","pack":"3155C - 100g x 20\n3391C - 400g x 10\n3605C - 1kg x 6","image":"/assets/cloudinary-shama/spices/madras-curry-hot-d1a56ca66b1f.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Madras Curry Mild","pack":"3186C - 100g x 20\n3421C - 400g x 10\n1182A - 1kg x 6","image":"/assets/cloudinary-shama/spices/madras-curry-mild-54fa6fddf531.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Star Anise","pack":"2868 - 50g x 20\n19140 - 500g","image":"/assets/cloudinary-shama/spices/star-anise-ca0bcdf71e18.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"National Biryani Masala","pack":"78g","image":"/assets/spices/national-biryani-masala-78g.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"Shama Tandoori Masala","pack":"3223C - 100g x 20\n3445C - 400g x 10\n3636C - 1kg x 6","image":"/assets/cloudinary-shama/spices/tandoori-masala-59576426ffc6.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Chilli Whole Red","pack":"1137A - 100g","image":"/assets/spices/shama-chilli-whole-red.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Schani Bay Leaves","pack":"30g / 50g / 200g / 03679 - 1kg","image":"/assets/spices/schani-bay-leaves-range.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Schani Bay Leaves","pack":"03679 - 1kg","image":"/assets/spices/schani-bay-leaves-1kg.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Heera Dhania Whole (Coriander Seeds)","pack":"1548A - 700g","image":"/assets/spices/heera-dhania-whole-700g.webp"},
    {"category":"spices","group":"Masalas & Curry Blends","title":"TRS Tandoori Masala","pack":"18998 - 1kg","image":"/assets/spices/trs-tandoori-masala-1kg.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"TRS Green Cardamom","pack":"19154 - 750g","image":"/assets/spices/trs-green-cardamom-750g.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"TRS Green Cardamom","pack":"19155 - 50g","image":"/assets/spices/trs-green-cardamom-50g.webp"},
    {"category":"spices","group":"Spice Powders","title":"TRS Haldi (Turmeric Powder)","pack":"19170 - 1kg","image":"/assets/spices/trs-haldi-turmeric-powder-1kg.webp"},
    {"category":"spices","group":"Whole Spices & Seeds","title":"Shama Jaifal (Nutmeg)","pack":"2639A - 100g","image":"/assets/spices/shama-jaifal-nutmeg-100g.webp"},
    {"category":"spices","group":"Spice Powders","title":"TRS Paprika","pack":"100g","image":"/assets/spices/trs-paprika-100g.webp"},
    {"category":"spices","group":"Spice Powders","title":"TRS Paprika","pack":"400g","image":"/assets/spices/trs-paprika-400g.webp"},
    {"category":"spices","group":"Spice Powders","title":"TRS Paprika","pack":"1kg","image":"/assets/spices/trs-paprika-1kg.webp"}
  ];

  const shamaFirst = item => /^Shama\b/i.test(String(item?.title || '')) ? 0 : 1;
  spiceProducts20260910.sort((a,b) => shamaFirst(a) - shamaFirst(b));

  if (typeof productData !== 'undefined' && Array.isArray(productData)) {
    const nonSpiceProducts = productData.filter((item) => item.category !== 'spices');
    productData.splice(0, productData.length, ...nonSpiceProducts, ...spiceProducts20260910);
  }
  if (typeof categories !== 'undefined' && Array.isArray(categories)) {
    const category = categories.find(item => item.slug === 'spices');
    if (category) category.image = '/assets/spices/shama-garam-masala-powder.webp';
  }

  window.shamaSpicesCatalogue = {
    cloudinaryTotal:49,
    websiteTotal:spiceProducts20260910.length,
    excludedFromWebsite:0,
    total:spiceProducts20260910.length,
    sourceFolder:'shama/Spices',
    syncedAt:'2026-10-08'
  };

})();