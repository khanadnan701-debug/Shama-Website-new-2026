(() => {
  'use strict';
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;
  if (typeof categories === 'undefined' || !Array.isArray(categories)) return;

  const GROUPS = {
    sauces: {
      label: 'Sauces',
      ids: [
        'Ahmed_soy_sauce_300ml','Ahmed_mind_sauce_300g','Ahmed_plum_sauce_300g','Ahmed_sweet_tangy_sauce_300g',
        'Green_chilli_sauce_800g','Coriandar_sauce_300g','Green_chilli_sauce_300g','Mnago_chilli_sauce_800g',
        'Mnago_chilli_sauce_300g','Ahmed_tamarind_sauce_300g'
      ]
    },
    pickles: {
      label: 'Pickles',
      ids: ['Chilli_pickle_1kg','Ahmed_mixed_pickle_1kg','Mango_pickle_400g','Mango_pickle_1kg','Chilli_pickle_400g','Garlic_pickle_1kg','Lime_pickle_1kg']
    },
    desserts: {
      label: 'Desserts & Mixes',
      ids: ['Ahmed_kheer_mix_pistachio_160g','Ahmed_pheni_150g','Banana_custard_powder_250g','Strawberry_custard_powder_250g','Vanilla_custard_powder_250g','Mango_custard_powder_250g']
    },
    jelly: {
      label: 'Jelly',
      ids: ['Ahmed_mango_jelly_80g','Ahmed_orange_jelly_80g','Ahmed_apple_jelly_80g','Ahmed_strawberry_jelly_80g','Ahmed_rasberry_jelly_80g','Ahmed_pineapple_jelly_80g','Ahmed_mixed_fruit_jelly_80g','Ahmed_lychee_jelly_80g','Ahmed_cherry_jelly_80g']
    },
    flour: {
      label: 'Flour',
      ids: ['Corn_flour_285g']
    }
  };

  // Verified screenshot item codes for Ahmed sweets (jelly, custard, kheer).
  const SWEETS_CODES = Object.freeze({
    'Ahmed_apple_jelly_80g': '1015B',
    'Ahmed_strawberry_jelly_80g': '2810A',
    'Ahmed_rasberry_jelly_80g': '2811A',
    'Ahmed_lychee_jelly_80g': '2811B',
    'Ahmed_cherry_jelly_80g': '2812A',
    'Ahmed_mixed_fruit_jelly_80g': '2812B',
    'Ahmed_mango_jelly_80g': '2815A',
    'Ahmed_orange_jelly_80g': '2836A',
    'Ahmed_pineapple_jelly_80g': '2913B',
    'Mango_custard_powder_250g': '4344A',
    'Strawberry_custard_powder_250g': '4345A',
    'Banana_custard_powder_250g': '4346A',
    'Vanilla_custard_powder_250g': '4348A',
    'Ahmed_kheer_mix_pistachio_160g': '4351A',
    'Ahmed_pheni_150g': '1121B'
  });

  const SAUCE_CODES = Object.freeze({
    'Green_chilli_sauce_800g': '0366A',
    'Mnago_chilli_sauce_300g': '18939',
    'Ahmed_mind_sauce_300g': '18940',
    'Ahmed_plum_sauce_300g': '19128',
    'Green_chilli_sauce_300g': '19129',
    'Ahmed_tamarind_sauce_300g': '19130',
    'Coriandar_sauce_300g': '19132',
    'Ahmed_sweet_tangy_sauce_300g': '19133',
    'Ahmed_soy_sauce_300ml': '19134',
    'Mnago_chilli_sauce_800g': '4036A'
  });

  const PICKLE_CODES = Object.freeze({
    'Mango_pickle_1kg': '1055A',
    'Ahmed_mixed_pickle_1kg': '1062A',
    'Chilli_pickle_1kg': '1852B',
    'Chilli_pickle_400g': '19059',
    'Garlic_pickle_1kg': '2101A',
    'Lime_pickle_1kg': '2118C',
    'Mango_pickle_400g': '9353A'
  });

  const VERSION_MAP = {
    Ahmed_soy_sauce_300ml:1789651121,
    Ahmed_kheer_mix_pistachio_160g:1789651122,
    Chilli_pickle_1kg:1789651123,
    Ahmed_mind_sauce_300g:1789651141,
    Ahmed_mixed_pickle_1kg:1789651274,
    Mango_pickle_400g:1789651362,
    Corn_flour_285g:1789651363,
    Ahmed_plum_sauce_300g:1789651363,
    Mango_pickle_1kg:1789651364,
    Ahmed_sweet_tangy_sauce_300g:1789651365,
    Ahmed_pheni_150g:1789651366,
    Banana_custard_powder_250g:1789651367,
    Green_chilli_sauce_800g:1789651368,
    Coriandar_sauce_300g:1789651369,
    Chilli_pickle_400g:1789651369,
    Garlic_pickle_1kg:1789651370,
    Green_chilli_sauce_300g:1789651371,
    Lime_pickle_1kg:1789651858,
    Mnago_chilli_sauce_800g:1789651860,
    Strawberry_custard_powder_250g:1789651860,
    Vanilla_custard_powder_250g:1789651861,
    Mnago_chilli_sauce_300g:1789651862,
    Mango_custard_powder_250g:1789651866,
    Ahmed_tamarind_sauce_300g:1789652169,
    Ahmed_mango_jelly_80g:1789652190,
    Ahmed_orange_jelly_80g:1789652192,
    Ahmed_apple_jelly_80g:1789652193,
    Ahmed_strawberry_jelly_80g:1789652193,
    Ahmed_rasberry_jelly_80g:1789652195,
    Ahmed_pineapple_jelly_80g:1789652198,
    Ahmed_mixed_fruit_jelly_80g:1789652199,
    Ahmed_lychee_jelly_80g:1789652200,
    Ahmed_cherry_jelly_80g:1789652240
  };

  const corrections = {
    'mind':'Mint',
    'coriandar':'Coriander',
    'mnago':'Mango',
    'rasberry':'Raspberry'
  };

  function splitId(id){
    const clean=id.replace(/^Ahmed_/i,'');
    const match=clean.match(/_(\d+(?:\.\d+)?(?:g|kg|ml|l))$/i);
    const pack=match?match[1]:'Contact us for available pack sizes';
    const stem=match?clean.slice(0,-match[0].length):clean;
    return {stem,pack};
  }

  function titleFromId(id){
    const {stem}=splitId(id);
    let raw=stem.replace(/_/g,' ').toLowerCase();
    Object.entries(corrections).forEach(([from,to])=>{ raw=raw.replace(new RegExp(`\\b${from}\\b`,'g'),to.toLowerCase()); });
    return raw.replace(/\b\w/g,ch=>ch.toUpperCase());
  }

  const LOCAL_IMAGES = Object.freeze({
  "Ahmed_apple_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-apple-jelly-80g-2330984f4fa2.webp?v=20261226",
  "Ahmed_cherry_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-cherry-jelly-80g-4c8cc6995057.webp?v=20261226",
  "Ahmed_kheer_mix_pistachio_160g": "/assets/cloudinary-shama/ahmed/ahmed-kheer-mix-pistachio-160g-6074fdbbc944.webp?v=20261226",
  "Ahmed_lychee_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-lychee-jelly-80g-d5463f15caad.webp?v=20261226",
  "Ahmed_mango_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-mango-jelly-80g-3514509472b7.webp?v=20261226",
  "Ahmed_mind_sauce_300g": "/assets/cloudinary-shama/ahmed/ahmed-mind-sauce-300g-4a3d535d83ce.webp?v=20261226",
  "Ahmed_mixed_fruit_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-mixed-fruit-jelly-80g-96327428bdb4.webp",
  "Ahmed_mixed_pickle_1kg": "/assets/cloudinary-shama/ahmed/ahmed-mixed-pickle-1kg-547ab8c22dfa.webp",
  "Ahmed_orange_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-orange-jelly-80g-310e60c98346.webp",
  "Ahmed_pheni_150g": "/assets/cloudinary-shama/ahmed/ahmed-pheni-150g-dc91319c8d5e.webp?v=20261226",
  "Ahmed_pineapple_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-pineapple-jelly-80g-3418eabe4dc5.webp",
  "Ahmed_plum_sauce_300g": "/assets/cloudinary-shama/ahmed/ahmed-plum-sauce-300g-98a2b1058f79.webp?v=20261226",
  "Ahmed_rasberry_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-rasberry-jelly-80g-d55c2a659ee1.webp",
  "Ahmed_soy_sauce_300ml": "/assets/cloudinary-shama/ahmed/ahmed-soy-sauce-300ml-5ea544d86356.webp",
  "Ahmed_strawberry_jelly_80g": "/assets/cloudinary-shama/ahmed/ahmed-strawberry-jelly-80g-2fe94057b852.webp",
  "Ahmed_sweet_tangy_sauce_300g": "/assets/cloudinary-shama/ahmed/ahmed-sweet-tangy-sauce-300g-8d79a40e9508.webp",
  "Ahmed_tamarind_sauce_300g": "/assets/cloudinary-shama/ahmed/ahmed-tamarind-sauce-300g-cc9749dc5eae.webp?v=20261226",
  "Banana_custard_powder_250g": "/assets/cloudinary-shama/ahmed/banana-custard-powder-250g-77bcad8cf831.webp?v=20261226",
  "Chilli_pickle_1kg": "/assets/cloudinary-shama/ahmed/chilli-pickle-1kg-7417cc6e956b.webp?v=20261226",
  "Chilli_pickle_400g": "/assets/cloudinary-shama/ahmed/chilli-pickle-400g-bbefcd5a3078.webp?v=20261226",
  "Coriandar_sauce_300g": "/assets/cloudinary-shama/ahmed/coriandar-sauce-300g-a0c61dafc64b.webp?v=20261226",
  "Corn_flour_285g": "/assets/cloudinary-shama/ahmed/corn-flour-285g-9490616aebf9.webp?v=20261226",
  "Garlic_pickle_1kg": "/assets/cloudinary-shama/ahmed/garlic-pickle-1kg-b7fc005d8ab4.webp?v=20261226",
  "Green_chilli_sauce_300g": "/assets/cloudinary-shama/ahmed/green-chilli-sauce-300g-3a4bcf42f302.webp?v=20261226",
  "Green_chilli_sauce_800g": "/assets/cloudinary-shama/ahmed/green-chilli-sauce-800g-a54a4c7753f2.webp?v=20261226",
  "Lime_pickle_1kg": "/assets/cloudinary-shama/ahmed/lime-pickle-1kg-22418c4525f5.webp?v=20261226",
  "Mango_custard_powder_250g": "/assets/cloudinary-shama/ahmed/mango-custard-powder-250g-013586074290.webp",
  "Mango_pickle_1kg": "/assets/cloudinary-shama/ahmed/mango-pickle-1kg-6fa47a8bb455.webp",
  "Mango_pickle_400g": "/assets/cloudinary-shama/ahmed/mango-pickle-400g-589cd4a0b0e7.webp",
  "Mnago_chilli_sauce_300g": "/assets/cloudinary-shama/ahmed/mnago-chilli-sauce-300g-f5c19ab817a5.webp",
  "Mnago_chilli_sauce_800g": "/assets/cloudinary-shama/ahmed/mnago-chilli-sauce-800g-abeb290ac4e9.webp?v=20261226",
  "Strawberry_custard_powder_250g": "/assets/cloudinary-shama/ahmed/strawberry-custard-powder-250g-54cf98e8695e.webp",
  "Vanilla_custard_powder_250g": "/assets/cloudinary-shama/ahmed/vanilla-custard-powder-250g-145aea6857ba.webp"
});

  function imageUrl(id){
    return LOCAL_IMAGES[id] || '/assets/shama-logo.png';
  }

  const ahmedProducts=Object.entries(GROUPS).flatMap(([type,group])=>group.ids.map(id=>{
    const {pack}=splitId(id);
    return {
      category:'ahmed',
      brand:'Ahmed',
      subcategory:type,
      itemTypeLabel:group.label,
      title:`Ahmed ${titleFromId(id)}`,
      pack:SWEETS_CODES[id] ? `${SWEETS_CODES[id]} - ${pack}` : SAUCE_CODES[id] ? `${SAUCE_CODES[id]} - ${pack}` : PICKLE_CODES[id] ? `${PICKLE_CODES[id]} - ${pack}` : pack,
      image:imageUrl(id)
    };
  }));

  const existing=new Set(productData.map(item=>`${item.category}|${item.title}|${item.pack}`));
  ahmedProducts.forEach(item=>{
    const key=`${item.category}|${item.title}|${item.pack}`;
    if(!existing.has(key)){ productData.push(item); existing.add(key); }
  });

  if(!categories.some(item=>item.slug==='ahmed')){
    categories.push({
      slug:'ahmed',
      name:'Ahmed',
      desc:'Sauces, pickles, dessert mixes, custards, jellies and pantry favourites',
      image:imageUrl('Ahmed_tamarind_sauce_300g')
    });
  }

  window.ahmedCatalogue={
    total:ahmedProducts.length,
    groups:Object.fromEntries(Object.entries(GROUPS).map(([key,group])=>[key,{label:group.label,count:group.ids.length}])),
    titleMeta:Object.fromEntries(ahmedProducts.map(item=>[item.title,{type:item.subcategory,typeLabel:item.itemTypeLabel}]))
  };
})();
