(() => {
  'use strict';
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;
  // Restored from 2026-10-19 Beverages photo pack. All images are served by Shama.
  const imageByTitle = {
  "Shama Coconut Milk Drink with Mango": "/assets/beverages/shama-coco-milk-drink-mango-240ml.webp?v=20261202-basilcoco1",
  "Shama Coconut Milk Drink Original": "/assets/beverages/shama-coco-milk-drink-original-240ml.webp?v=20261202-basilcoco1",
  "Shama Falooda Mango": "/assets/beverages/shama-mango-falooda-20ml.webp?v=20261202-beach2",
  "Shama Falooda Rose": "/assets/beverages/shama-falooda-rose-290ml.webp?v=20261202-beach2",
  "Shama Falooda Strawberry": "/assets/beverages/shama-falooda-strawberry-290ml.webp?v=20261202-beach2",
  "Shama Falooda Banana": "/assets/beverages/shama-banana-falooda-20ml.webp?v=20261202-beach2",
  "Shama Falooda Almond": "/assets/beverages/shama-falooda-almond.webp?v=20261202-beach2",
  "Shama Falooda Vanilla": "/assets/beverages/shama-falooda-vanilla.webp?v=20261202-beach2",
  "Shama Falooda Chocolate": "/assets/beverages/shama-falooda-chocolate.webp?v=20261202-beach2",
  "Shama Falooda Pista": "/assets/beverages/shama-falooda-pista.webp?v=20261202-beach2",
  "Shama Falooda Rabri": "/assets/beverages/shama-falooda-rabri.webp?v=20261202-beach2",
  "Shama Basil Seed Drink Cocktail": "/assets/beverages/shama-basil-seed-drink-cocktail.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Pomegranate": "/assets/beverages/shama-basil-seed-drink-pomegranate.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Pineapple": "/assets/beverages/shama-basil-seed-drink-pineapple.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Mango": "/assets/beverages/shama-basil-seed-drink-mango.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Watermelon": "/assets/beverages/shama-basil-seed-drink-watermelon.webp?v=20261202-watermelon1",
  "Shama Basil Seed Drink Passion": "/assets/beverages/shama-basil-seed-drink-passion.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Lychee": "/assets/beverages/shama-basil-seed-drink-lychee.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Strawberry": "/assets/beverages/shama-basil-seed-drink-strawberry.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Melon": "/assets/beverages/shama-basil-seed-drink-melon.webp?v=20261202-basilcoco1",
  "Shama Basil Seed Drink Lemon": "/assets/beverages/shama-basil-seed-drink-lemon.webp?v=20261202-basilcoco1"
};
  const hiddenTitles = new Set([
    'Sunrise Guava Fruit Drink',
    'Sunrise Lychee Fruit Drink',
    'Sunrise Mango Fruit Drink',
    'Sunrise Mix Fruit Drink',
    'Shama Coconut Water',
    'Shama Almond Drink',
    'Sunrise Almond Drink'
  ]);
  for (let i=productData.length-1; i>=0; i--) {
    const item=productData[i];
    if (item.category==='beverages' && (hiddenTitles.has(item.title) || /^Best\b/i.test(item.title))) productData.splice(i,1);
  }
  productData.forEach(item=>{
    if (item.category!=='beverages') return;
    if (imageByTitle[item.title]) item.image=imageByTitle[item.title];
  });
  if (typeof categories!=='undefined' && Array.isArray(categories)) {
    const category=categories.find(x=>x.slug==='beverages');
    if(category) category.image=imageByTitle['Shama Coconut Milk Drink with Mango'];
  }
})();
