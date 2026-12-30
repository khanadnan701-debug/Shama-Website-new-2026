// Frozen catalogue synced to the current Cloudinary folder: shama/Frozen.
(() => {
  'use strict';
  if (document.body.dataset.category !== 'frozen') return;
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;

  const items = [
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Vegetable Samosa",
    "pack": "1670A - 20 pcs",
    "image": "/assets/frozen/shama-vegetable-samosa-20-pcs-0581d32ce51d.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Vegetable Samosa",
    "pack": "1687A - 50 pcs",
    "image": "/assets/frozen/shama-vegetable-samosa-50-pcs-df86b6166779.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Punjabi Potato Samosa",
    "pack": "18955 - 12 pcs",
    "image": "/assets/frozen/shama-punjabi-potato-samosa-12-pcs-22382466a457-full-pack.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Lamb Meat Samosa",
    "pack": "1656A - 20 pcs",
    "image": "/assets/frozen/shama-lamb-meat-samosa-20-pcs-4e37b225d9c2.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Lamb Meat Samosa",
    "pack": "19073 - 50 pcs",
    "image": "/assets/frozen/shama-lamb-meat-samosa-50-pcs-a03c4ab16c60.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Chicken Samosa",
    "pack": "1649A - 50 pcs",
    "image": "/assets/frozen/shama-chicken-tikka-samosa-50-pcs-f6f1bcec46eb.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Chicken Tikka Samosa",
    "pack": "20 pcs",
    "image": "/assets/frozen/shama-chicken-tikka-samosa-20-pcs-1b4e54cde172.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Chicken Tikka Samosa",
    "pack": "50 pcs",
    "image": "/assets/frozen/shama-chicken-tikka-samosa-50-pcs-f6f1bcec46eb.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Punjabi Style Cocktail Samosa",
    "pack": "3 pcs",
    "image": "/assets/frozen/shama-punjabi-style-cocktail-samosa-3-pcs-2cefd14baff4-full-pack.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Potato Samosa",
    "pack": "19074 - 20 pcs",
    "image": "/assets/frozen/mazedaar-potato-samosa-20-pcs-b485d2687a6b.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Vegetable Spring Rolls",
    "pack": "1731A - 20 pcs",
    "image": "/assets/frozen/shama-vegetable-spring-rolls-20-pcs-a1e681cfd30a.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Vegetable Spring Rolls",
    "pack": "1748A - 50 pcs",
    "image": "/assets/frozen/shama-vegetable-spring-rolls-50-pcs-e1751d441ee0.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Chicken Spring Rolls",
    "pack": "1694A - 20 pcs",
    "image": "/assets/frozen/shama-chicken-spring-rolls-20-pcs-36c446a9cafd.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Chicken Spring Rolls",
    "pack": "1700A - 50 pcs",
    "image": "/assets/frozen/shama-chicken-spring-rolls-50-pcs-ab178a509251.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Lamb Meat Spring Rolls",
    "pack": "1717A - 20 pcs",
    "image": "/assets/frozen/shama-lamb-meat-spring-rolls-20-pcs-4ff6c6c72f9e.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Lamb Meat Spring Rolls",
    "pack": "1724A - 50 pcs",
    "image": "/assets/frozen/shama-lamb-meat-spring-rolls-50-pcs-aa7d1b1bcad0.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Lahori Chicken Kebab",
    "pack": "15 pcs",
    "image": "/assets/frozen/shama-lahori-chicken-kebab-15-pcs-6706d6d65188.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Mutton Lahori Kebab",
    "pack": "15 pcs",
    "image": "/assets/frozen/shama-mutton-lahori-kebab-15-pcs-73340adbcf14.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Plain Paratha",
    "pack": "1762A - 30 pcs",
    "image": "/assets/frozen/shama-plain-paratha-30-pcs-b2d90382d69f-full-pack.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Crispy Plain Paratha",
    "pack": "4008A - 20 pcs",
    "image": "/assets/frozen/shama-crispy-plain-paratha-20-pcs-07fd89d91676-full-pack.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Paratha",
    "pack": "0011A - 5 pcs",
    "image": "/assets/frozen/mazedaar-plain-paratha-5-pcs-2e82586603ae.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Onion Paratha",
    "pack": "0035A - 5 pcs",
    "image": "/assets/frozen/mazedaar-onion-paratha-5-pcs-fd30d5cecdaa.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Plain Paratha",
    "pack": "1254A - 20 pcs",
    "image": "/assets/frozen/mazedaar-plain-paratha-20-pcs-7eb9d595f6f3.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Plain Paratha",
    "pack": "0011A - 5 pcs",
    "image": "/assets/frozen/mazedaar-plain-paratha-5-pcs-2e82586603ae.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Onion Paratha",
    "pack": "3 pcs",
    "image": "/assets/frozen/mazedaar-potato-paratha-3-pcs-a56028f5f59d.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Vegetable Paratha",
    "pack": "3 pcs",
    "image": "/assets/frozen/mazedaar-vegetable-paratha-3-pcs-9612fe789f5a.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Potato Paratha",
    "pack": "3 pcs",
    "image": "/assets/frozen/mazedaar-potato-paratha-3-pcs-a56028f5f59d.webp"
  },
  {
    "category": "frozen",
    "brand": "Mazedaar",
    "title": "Mazedaar Whole Wheat Paratha",
    "pack": "19156 - 20 pcs",
    "image": "/assets/frozen/mazedaar-whole-wheat-paratha-20-pcs-859d952866b5.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Cut Okra",
    "pack": "18935 - 400g",
    "image": "/assets/frozen/shama-cut-okra-400g-428bd9827da7.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Green Chilli",
    "pack": "18937 - 400g",
    "image": "/assets/frozen/shama-green-chilli-400g-569fd532d431.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Karela",
    "pack": "18936 - 400g",
    "image": "/assets/frozen/shama-karela-400g-20c8508a63fc.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Falsa",
    "pack": "454g",
    "image": "/assets/frozen/shama-falsa-454g-d2393c67c3d7.webp"
  },
  {
    "category": "frozen",
    "brand": "Shama",
    "title": "Shama Frozen Methi",
    "pack": "19077 - 400g",
    "image": "/assets/frozen/shama-frozen-methi-400g-aa354451f3c2.webp"
  },
  {
    "category": "frozen",
    "brand": "Other",
    "title": "Tilapia Moyen 600/800",
    "pack": "19150 - 4 kg",
    "image": "/assets/frozen/tilapia-moyen-600-800-4-kg-c02db7138314-full-pack.webp"
  }
];

  for (let i = productData.length - 1; i >= 0; i--) {
    if (productData[i]?.category === 'frozen') productData.splice(i, 1);
  }
  productData.push(...items);

  if (typeof categories !== 'undefined' && Array.isArray(categories)) {
    const category = categories.find(item => item.slug === 'frozen');
    if (category) {
      category.name = 'Frozen';
      category.desc = 'Samosa, spring rolls, kebabs, paratha, frozen vegetables, fruit and seafood';
      category.image = '/assets/frozen/mazedaar-potato-samosa-20-pcs-b485d2687a6b.webp';
    }
  }

  window.shamaFrozenCatalogue = {
    cloudinaryTotal:32,
    total:items.length,
    source:'shama/Frozen',
    syncedAt:'2026-10-05'
  };
})();