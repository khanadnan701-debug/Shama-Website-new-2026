(() => {
  'use strict';

  const riceProducts20260924 = [
    // SHAMA — Sella first
    { category:'rice', title:'Shama Super Kernal Parboiled Sella Rice', pack:'0178D - 1kg x 20', image:'/assets/rice/shama-super-kernal-par-boiled-sella-rice-1kg-eddbbafd91ed.webp' },
    { category:'rice', title:'Shama Super Kernal Parboiled Sella Rice', pack:'2165A - 2kg x 10', image:'/assets/rice/shama-super-kernal-par-boiled-sella-rice-2kg-2817c786f392.webp' },
    { category:'rice', title:'Shama Super Kernal Parboiled Sella Rice', pack:'0123A - 5kg x 1', image:'/assets/rice/shama-super-kernal-par-boiled-sella-rice-5kg-b230c6dd5faf.webp' },
    { category:'rice', title:'Shama Super Kernal Parboiled Sella Rice', pack:'0130A - 10kg x 1', image:'/assets/rice/shama-super-kernal-par-boiled-sella-rice-10kg-b393449c0fb2.webp' },
    { category:'rice', title:'Shama Super Kernal Parboiled Sella Rice', pack:'0147A - 20kg x 1', image:'/assets/rice/shama-super-kernal-par-boiled-sella-rice-20kg-ef77fceb1df0.webp' },

    // SHAMA — Extra Long
    { category:'rice', title:'Shama Basmati Rice (extra Long)', pack:'2318A - 1kg x 20', image:'/assets/rice/shama-basmati-rice-extra-long-1kg-aea63991888f.webp' },
    { category:'rice', title:'Shama Basmati Rice (extra Long)', pack:'4206A - 2kg x 10', image:'/assets/rice/shama-basmati-rice-extra-long-2kg-42154d6ec799.webp' },
    { category:'rice', title:'Shama Basmati Rice (extra Long)', pack:'4169 - 5kg x 1', image:'/assets/rice/shama-basmati-rice-extra-long-5kg-8ef52434ad57.webp' },
    { category:'rice', title:'Shama Basmati Rice (extra Long)', pack:'19082 - 10kg x 1', image:'/assets/rice/shama-basmati-rice-extra-long-10kg-bfb0560ae594.webp' },
    { category:'rice', title:'Shama Basmati Rice (extra Long)', pack:'1878B - 20kg x 1', image:'/assets/rice/shama-extra-long-basmati-rice-20kg-8957d814a287.webp' },

    // SHAMA — White Gold
    { category:'rice', title:'Shama White Gold Basmati Rice', pack:'0086A - 1kg x 20', image:'/assets/rice/shama-white-gold-basmati-rice-1kg-0ac35f67f3a1.webp' },
    { category:'rice', title:'Shama White Gold Basmati Rice', pack:'0093A - 2kg x 10', image:'/assets/rice/shama-white-gold-basmati-rice-2kg-8efa3d89ee6b.webp' },
    { category:'rice', title:'Shama White Gold Basmati Rice', pack:'0017A - 5kg x 1', image:'/assets/rice/shama-white-gold-basmati-rice-5kg-b66ef06671fa.webp' },
    { category:'rice', title:'Shama White Gold Basmati Rice', pack:'0109A - 10kg x 1', image:'/assets/rice/shama-white-gold-basmati-rice-10kg-8cffc6c546c7.webp' },
    { category:'rice', title:'Shama White Gold Basmati Rice', pack:'0116A - 20kg x 1', image:'/assets/rice/shama-white-gold-basmati-rice-20kg-4500860b523e.webp' },

    // SHAMA — Thai Jasmine AAA
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'0314A - 1kg x 20', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-1kg-f11cfa205efa.webp' },
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'0321B - 2kg x 10', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-2kg-b52dc3fa4d0d.webp' },
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'0239A - 5kg x 1', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-5kg-73e3032825d6.webp' },
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'0338A - 10kg x 1', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-10kg-6610557c7b6b.webp' },
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'4114B - 18kg x 1', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-18kg-00bc4b3393e0.webp' },
    { category:'rice', title:'Shama Thai Long Grain Jasmin Rice AAA', pack:'20kg x 1', image:'/assets/rice/shama-thai-long-grain-jasmin-rice-aaa-20kg-dbd643164ae9.webp' },

    // SHAMA — Thai Jasmine broken variants
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (1 Time)', pack:'4633A - 1kg x 1', image:'/assets/rice/shama-thai-jasmine-1-volta-1kg-ff5bae4d9137.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (1 Time)', pack:'0253A - 5kg x 1', image:'/assets/rice/shama-thai-jasmine-1-volta-5kg-86fb2ea86248.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (1 Time)', pack:'4251A - 18kg x 1', image:'/assets/rice/shama-thai-jasmine-1-volta-18kg-2aed38750641.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (1 Time)', pack:'20kg x 1', image:'/assets/rice/shama-thai-jasmine-1-volta-20kg-f82e34abdbbc.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (2 Times)', pack:'9911A - 1kg x 1', image:'/assets/rice/shama-thai-jasmine-2-volta-1kg-c392daa51af5.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (2 Times)', pack:'0277A - 5kg x 1', image:'/assets/rice/shama-thai-jasmine-2-volta-5kg-e718a70d70fc.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (2 Times)', pack:'4251B - 18kg x 1', image:'/assets/rice/shama-thai-jasmine-2-volta-18kg-b95de7216600.webp' },
    { category:'rice', title:'Shama Thai Jasmine Broken Rice (2 Times)', pack:'20kg x 1', image:'/assets/rice/shama-thai-jasmine-2-volta-20kg-5a4800dc183c.webp' },

    // SHAMA — Other rice
    { category:'rice', title:'Shama Sona Masoori Rice', pack:'19187 - 5kg x 1', image:'/assets/rice/sona-masoori-5kg-e51faed74f9a.webp' },
    { category:'rice', title:'Shama Sona Masoori Rice', pack:'10kg', image:'/assets/rice/sona-masoori-10kg-d9f27f8e0d97.webp' },
    { category:'rice', title:'Shama Sona Masoori Rice', pack:'20kg', image:'/assets/rice/sona-masoori-20kg-caf52aced8ab.webp' },
    { category:'rice', title:'Shama Broken Basmati Rice', pack:'2219A - 5kg x 1', image:'/assets/rice/shama-broken-basmati-rice-5kg-3f7ed3927461.webp' },
    { category:'rice', title:'Shama Broken Basmati Rice', pack:'2226A - 20kg x 1', image:'/assets/rice/shama-broken-basmati-rice-20kg-66e0198f5e0a.webp' },

    // SHAHEEN
    { category:'rice', title:'Shaheen Sella Super Basmati Parboiled Rice', pack:'0079A - 20kg x 1', image:'/assets/rice/shaheen-sella-super-basmati-parboiled-rice-20kg-7560d996aa7c.webp' },

    // SUNRISE — keep after all Shama ranges
    { category:'rice', title:'Sunrise Extra Long Basmati Rice', pack:'1kg x 20', image:'/assets/rice/sunrise-extra-long-basmati-rice-1kg-8a4a87cc1fa7.webp' },
    { category:'rice', title:'Sunrise Extra Long Basmati Rice', pack:'4220A - 2kg x 10', image:'/assets/rice/sunrise-extra-long-basmati-rice-2kg-adbd7cc31b3a.webp' },
    { category:'rice', title:'Sunrise Extra Long Basmati Rice', pack:'2646A - 5kg x 1', image:'/assets/rice/sunrise-extra-long-basmati-rice-5kg-7a7f4802d71b.webp' },
    { category:'rice', title:'Sunrise Extra Long Basmati Rice', pack:'1861A - 10kg x 1', image:'/assets/rice/sunrise-extra-long-basmati-rice-10kg-f45f9547fa08.webp' },
    { category:'rice', title:'Sunrise Extra Long Basmati Rice', pack:'8235B - 20kg x 1', image:'/assets/rice/sunrise-extra-long-basmati-rice-20kg-f27e03630739.webp' },

    { category:'rice', title:'Sunrise Golden Sella Rice', pack:'1kg x 20', image:'/assets/rice/sunrise-golden-sella-rice-1kg-8729b2870a02.webp' },
    { category:'rice', title:'Sunrise Golden Sella Rice', pack:'2172B - 5kg x 1', image:'/assets/rice/sunrise-golden-sella-rice-5kg-61fc0e515f6f.webp' },
    { category:'rice', title:'Sunrise Golden Sella Rice', pack:'2394A - 10kg x 1', image:'/assets/rice/sunrise-golden-sella-rice-10kg-3b1cec272691.webp' },
    { category:'rice', title:'Sunrise Golden Sella Rice', pack:'1588A - 20kg x 1', image:'/assets/rice/sunrise-golden-sella-rice-20kg-3503891164b6.webp' },

    { category:'rice', title:'Sunrise Fragrant Jasmine Rice AAAAA', pack:'7672A - 5kg x 1', image:'/assets/rice/sunrise-fragrant-jasmine-rice-aaaaa-5kg-c327f9f40714.webp' },
    { category:'rice', title:'Sunrise Fragrant Jasmine Rice AAAAA', pack:'7412A - 20kg x 1', image:'/assets/rice/sunrise-fragrant-jasmine-rice-aaaaa-20kg-2895d40242fa.webp' },

    { category:'rice', title:'Sunrise Elephant Jasmine Broken Rice (1 Time)', pack:'7658A - 5kg x 1', image:'/assets/rice/sunrise-elephant-jasmine-broken-rice-1-time-5kg-6e939d04f3bd.webp' },
    { category:'rice', title:'Sunrise Elephant Jasmine Broken Rice (1 Time)', pack:'7429A - 20kg x 1', image:'/assets/rice/sunrise-elephant-jasmine-broken-rice-1-time-20kg-547964cec37e.webp' },

    { category:'rice', title:'Sunrise Elephant Jasmine Broken Rice (2 Times)', pack:'1892A - 5kg x 1', image:'/assets/rice/sunrise-elephant-jasmine-broken-rice-2-times-5kg-5a1aefc395a2.webp' },
    { category:'rice', title:'Sunrise Elephant Jasmine Broken Rice (2 Times)', pack:'7436A - 20kg x 1', image:'/assets/rice/sunrise-elephant-jasmine-broken-rice-2-times-20kg-cc4d98a7d2ac.webp' },

    { category:'rice', title:'Sunrise Dragon Jasmine Rice AAA', pack:'4169A - 18kg x 1', image:'/assets/rice/sunrise-dragon-jasmine-rice-aaa-18kg-2a2755661195.webp' }
  ];

  if (typeof productData !== 'undefined' && Array.isArray(productData)) {
    const nonRiceProducts = productData.filter(item => item.category !== 'rice');
    productData.splice(0, productData.length, ...riceProducts20260924, ...nonRiceProducts);
  }
})();