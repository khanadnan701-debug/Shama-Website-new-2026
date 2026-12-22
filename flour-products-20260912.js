(() => {
  'use strict';
  if (document.body.dataset.category !== 'flour') return;
  if (typeof productData === 'undefined' || !Array.isArray(productData)) return;

  const flourProducts = [
    {
      category: 'flour',
      title: 'Shama Chakki Gold Atta',
      pack: '18982 - 2kg',
      image: '/assets/flour/shama-chakki-gold-atta-2kg-bbf4fbfe1475.webp'
    },
    {
      category: 'flour',
      title: 'Shama Chakki Gold Atta',
      pack: '1533B - 5kg',
      image: '/assets/flour/shama-chakki-gold-atta-5kg-4035bed724cf.webp'
    },
    {
      category: 'flour',
      title: 'Shama Chakki Gold Atta',
      pack: '1526C - 10kg',
      image: '/assets/flour/shama-chakki-gold-atta-10kg-dfdf3e3ba01e.webp'
    },
    {
      category: 'flour',
      title: 'Shama Besan',
      pack: '4879A - 1kg',
      image: '/assets/flour/trs-gram-flour-1kg-25a1ad0dead1.webp'
    },
    {
      category: 'flour',
      title: 'Shama Chapati Atta Medium',
      pack: '0062A - 10kg',
      image: '/assets/flour/photo-unavailable.svg'
    },
    {
      category: 'flour',
      title: 'Shama Chapati Atta Medium',
      pack: '0079B - 20kg',
      image: '/assets/flour/shama-chapati-atta-medium-20kg-f3bc948c0801.webp'
    },
    {
      category: 'flour',
      title: 'Shama Wheat Flour T55',
      pack: '5845 - 1kg',
      image: '/assets/flour/shama-wheat-flour-t55-1kg-e94ac52423c2.webp'
    },
    {
      category: 'flour',
      title: 'Shama Wheat Flour T55',
      pack: '5838 - 25kg',
      image: '/assets/flour/shama-wheat-flour-t55-25kg-98162873885e.webp'
    },
    {
      category: 'flour',
      title: 'Shama Jawar Atta',
      pack: '6736A - 1kg',
      image: '/assets/flour/shama-jawar-atta-1kg-1b1215bc0a87.webp'
    },
    {
      category: 'flour',
      title: 'Shama Multigrain Atta',
      pack: '19054 - 5kg',
      image: '/assets/flour/shama-multigrain-atta-5kg-669c7469ef20.webp'
    },
    {
      category: 'flour',
      title: 'Shama Multigrain Atta',
      pack: '19190 - 10kg',
      image: '/assets/flour/shama-multigrain-atta-10kg-d704043083d9.webp'
    },
    {
      category: 'flour',
      title: 'Shama Rice Flour',
      pack: '5536A - 1kg',
      image: '/assets/flour/shama-rice-flour-1kg-632361b8c911.webp'
    },
    {
      category: 'flour',
      title: 'Shama Rice Flour',
      pack: '5536C - 5kg',
      image: '/assets/flour/shama-rice-flour-5kg-af44d854bb33.webp'
    },
    {
      category: 'flour',
      title: 'TRS Besan Gram Flour',
      pack: '8222A - 1kg',
      image: '/assets/flour/trs-besan-gram-flour-1kg-468b625cc9ac.webp'
    },
    {
      category: 'flour',
      title: 'Le Renard Semoule Fine',
      pack: '19149 - 1kg',
      image: '/assets/flour/le-renard-semoule-fine-1kg-bd2a8392cf0a.webp'
    },
    {
      category: 'flour',
      title: 'Ahmed Corn Flour',
      pack: '2637A - 285g',
      image: '/assets/flour/ahmed-corn-flour-285g-b2a6f04abe65.webp'
    },
    {
      category: 'flour',
      title: 'Braga Semoule',
      pack: '0684A - 1kg',
      image: '/assets/flour/braga-semoule-1kg-734af96b4365.webp'
    },
    {
      category: 'flour',
      title: 'Braga Maida Flour T55',
      pack: '5500A - 25kg',
      image: '/assets/flour/braga-maida-flour-t55-25kg-653b2e3aaac4.webp'
    }
  ];


  // Keep alternate pack shots attached to the existing Besan listing.
  const besanPhotos = ["/assets/flour/shama-gram-flour-box-299d48510b76.webp","/assets/flour/shama-gram-flour-box-285e416f0f77.webp"];
  document.addEventListener('shama:product-simple-rendered', () => {
    const zoom = document.querySelector('.simple-product-zoom[data-zoom-title="Shama Besan"]');
    if (!zoom || zoom.parentElement.querySelector('.besan-gallery')) return;
    const gallery = document.createElement('div');
    gallery.className = 'besan-gallery';
    gallery.style.cssText = 'display:flex;justify-content:center;gap:8px;margin:6px 0';
    besanPhotos.forEach((src, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'View Shama Gram Flour box ' + (index + 1));
      button.style.cssText = 'padding:0;border:0;background:none;cursor:zoom-in';
      button.dataset.productDetails = '';
      button.dataset.productTitle = zoom.dataset.zoomTitle;
      button.dataset.productPack = zoom.dataset.zoomPack || '';
      button.dataset.productImage = src;
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.style.cssText = 'width:44px;height:44px;border-radius:6px;object-fit:contain';
      button.appendChild(img);
      gallery.appendChild(button);
    });
    zoom.after(gallery);
  });

  flourProducts.forEach(product => {
    const exists = productData.some(item =>
      item.category === product.category &&
      item.title === product.title &&
      String(item.pack || '').trim().toLowerCase() === product.pack.toLowerCase()
    );
    if (!exists) productData.push(product);
  });

  if (typeof categories !== 'undefined' && Array.isArray(categories)) {
    const category = categories.find(item => item.slug === 'flour');
    if (category) {
      category.name = 'Flour & Lentiles';
      category.desc = 'A complete range of flour, lentiles, beans, chickpeas and peas';
    }
  }
})();
