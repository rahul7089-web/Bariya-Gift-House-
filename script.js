/* ==========================================================================
   Baraiya Gift House — Interactive Storefront Script
   ========================================================================== */

(() => {
  "use strict";

  const STORE = {
    name: "Baraiya Gift House",
    phoneDisplay: "098936 33141",
    whatsappNumber: "919893633141",
    address: "Shri Mangal Colony, Near Old Private Bus Stand, Shivpuri, Madhya Pradesh 473638",
    plusCode: "CMF6+G7 Shivpuri, Madhya Pradesh",
    openMinutes: 10 * 60 + 30, // 10:30 AM IST
    closeMinutes: 21 * 60,     // 9:00 PM IST
  };

  const CATALOG_ITEMS = [
    {
      id: "radha-krishna-frame",
      name: "Radha-Krishna Gold Framed Wall Art",
      category: "devotional",
      categoryLabel: "Devotional Art",
      occasions: ["housewarming", "wedding", "festive"],
      price: 899,
      priceText: "₹699 – ₹1,499",
      badge: "Store Signature",
      image: "assets/cat-devotional.svg",
      desc: "Richly detailed devotional frame with antique gold-finish border, ready for living rooms, mandirs, and Griha Pravesh gifting.",
      tags: ["Gold Border Frame", "Gift Ready", "Multiple Sizes"],
    },
    {
      id: "velvet-dryfruit-hamper",
      name: "Royal Velvet Festive Gift Hamper",
      category: "gifting",
      categoryLabel: "Gifting & Hampers",
      occasions: ["wedding", "festive"],
      price: 749,
      priceText: "₹599 – ₹1,299",
      badge: "Bestseller",
      image: "assets/cat-gifting.svg",
      desc: "Velvet & gold-ribbon celebration box crafted for weddings, Shagun presentations, anniversaries, and Diwali family gifting.",
      tags: ["Satin Ribbon Wrap", "Bulk Discounts", "Customisable"],
    },
    {
      id: "brass-lantern-vase-set",
      name: "Warm Glow Brass Lantern & Vase Duo",
      category: "decor",
      categoryLabel: "Home Decor",
      occasions: ["housewarming", "festive", "wedding"],
      price: 1150,
      priceText: "₹850 – ₹1,550",
      badge: "New Arrival",
      image: "assets/cat-decor.svg",
      desc: "Geometric metallic tabletop lantern paired with a fluted ceramic accent vase — instant warmth for consoles and side tables.",
      tags: ["Warm Accent", "Living Room", "Securely Boxed"],
    },
    {
      id: "plush-teddy-duo",
      name: "Caramel & Cream Plush Teddy Bear",
      category: "toys",
      categoryLabel: "Teddy & Toys",
      occasions: ["birthday"],
      price: 499,
      priceText: "₹299 – ₹1,199",
      badge: "Kids Favourite",
      image: "assets/cat-toys.svg",
      desc: "Ultra-soft huggable teddy bear finished with a satin bow tie — available in cute desk sizes up to giant celebration plushies.",
      tags: ["Ultra-Soft Plush", "All Ages", "Free Ribbon Bow"],
    },
    {
      id: "ceramic-tea-serving-set",
      name: "Ceramic Teapot & Cup Gift Set",
      category: "household",
      categoryLabel: "Household Items",
      occasions: ["housewarming", "wedding"],
      price: 950,
      priceText: "₹749 – ₹1,399",
      badge: "Best Value",
      image: "assets/cat-household.svg",
      desc: "Elegant glazed ceramic teapot with matching cups and saucers in a sturdy presentation box, ideal for home and wedding gifts.",
      tags: ["6-Piece Set", "Gift Boxed", "Everyday Use"],
    },
    {
      id: "brass-diya-ganesha-thali",
      name: "Auspicious Brass Diya & Puja Set",
      category: "devotional",
      categoryLabel: "Devotional Art",
      occasions: ["festive", "housewarming"],
      price: 450,
      priceText: "₹349 – ₹799",
      badge: "Festive Pick",
      image: "assets/cat-devotional.svg",
      desc: "Polished traditional brass diya and puja accents made for daily aarti, Diwali gifting, and temple corners.",
      tags: ["Solid Brass Look", "Auspicious Gift", "Long Lasting"],
    },
    {
      id: "copper-hammered-tray",
      name: "Hammered Copper-Finish Serving Tray",
      category: "household",
      categoryLabel: "Household Items",
      occasions: ["wedding", "housewarming", "festive"],
      price: 620,
      priceText: "₹499 – ₹950",
      badge: "Host Favourite",
      image: "assets/cat-household.svg",
      desc: "Classic hammered serving tray that blends everyday kitchen durability with festive table elegance.",
      tags: ["Easy Clean", "Festive Serving", "Best Price"],
    },
    {
      id: "birthday-return-gift-pack",
      name: "Birthday Return-Gift Keepsake Pack",
      category: "toys",
      categoryLabel: "Teddy & Toys",
      occasions: ["birthday"],
      price: 249,
      priceText: "₹149 – ₹399 / pc",
      badge: "Bulk Friendly",
      image: "assets/cat-toys.svg",
      desc: "Curated children’s return-gift bundles featuring stationery combos, mini plush keychains, and colourful wrapped boxes.",
      tags: ["Party Packs", "Wrapped Ready", "Custom Quantities"],
    },
    {
      id: "insulated-flask-duo",
      name: "Insulated Steel Flask & Mug Combo",
      category: "household",
      categoryLabel: "Household Items",
      occasions: ["birthday", "festive", "housewarming"],
      price: 549,
      priceText: "₹449 – ₹899",
      badge: "Practical Gift",
      image: "assets/cat-household.svg",
      desc: "Double-wall insulated flask paired with an everyday travel mug — practical gifting for students, families, and offices.",
      tags: ["Hot & Cold", "Leak Resistant", "Everyday Utility"],
    },
    {
      id: "ivory-shagun-gift-box",
      name: "Ivory & Gold Anniversary Gift Box",
      category: "gifting",
      categoryLabel: "Gifting & Hampers",
      occasions: ["wedding", "birthday"],
      price: 1299,
      priceText: "₹999 – ₹1,899",
      badge: "Premium Wrap",
      image: "assets/cat-gifting.svg",
      desc: "Elevated keepsake box combining decorative dry-fruit bowls, greeting cards, and custom maroon-and-gold wrapping.",
      tags: ["Anniversary Pick", "Hand-Tied Bow", "Keepsake Box"],
    },
    {
      id: "peacock-showpiece-decor",
      name: "Artisan Brass Peacock Showpiece",
      category: "decor",
      categoryLabel: "Home Decor",
      occasions: ["housewarming", "wedding", "festive"],
      price: 1450,
      priceText: "₹1,150 – ₹2,199",
      badge: "Statement Piece",
      image: "assets/cat-decor.svg",
      desc: "Sculpted tabletop showpiece adding traditional Indian elegance to TV units, foyers, and drawing rooms.",
      tags: ["Handcrafted Look", "Living Decor", "Protective Packing"],
    },
    {
      id: "corporate-festive-box",
      name: "Custom Festive & Corporate Gift Box",
      category: "gifting",
      categoryLabel: "Gifting & Hampers",
      occasions: ["festive", "wedding"],
      price: 399,
      priceText: "₹299 – ₹799 / box",
      badge: "Volume Pricing",
      image: "assets/cat-gifting.svg",
      desc: "Tailored bulk gift hampers for Shivpuri families, schools, and local businesses with neat ribbon presentation.",
      tags: ["Bulk Orders", "Fast Turnaround", "Best Local Rate"],
    },
  ];

  const CONCIERGE_DATA = {
    wedding: {
      value: {
        title: "Graceful Shagun & Return Favours",
        items: [
          "Ribbon-wrapped decorative dry-fruit trays & keepsake boxes",
          "Compact hammered serving platters for family guests",
          "Custom festive gift wrapping included at counter",
        ],
        filter: "gifting",
      },
      mid: {
        title: "Classic Couple & Family Gift Sets",
        items: [
          "6-piece ceramic teapot & cup presentation sets",
          "Framed Radha-Krishna devotional wall art",
          "Velvet wedding hampers with satin bows",
        ],
        filter: "household",
      },
      premium: {
        title: "Grand Wedding & Anniversary Hampers",
        items: [
          "Artisan brass peacock showpieces & glowing tabletop lanterns",
          "Ivory & gold multi-item keepsake boxes",
          "Complete household & dining gift bundles",
        ],
        filter: "decor",
      },
    },
    birthday: {
      value: {
        title: "Cheerful Birthday & Return-Gift Packs",
        items: [
          "Mini plush keychains & desk teddy bears",
          "Wrapped party return-gift combos for kids",
          "Everyday insulated flasks & pastel mugs",
        ],
        filter: "toys",
      },
      mid: {
        title: "Huggable Teddy & Surprise Combos",
        items: [
          "Caramel & cream plush teddy bears with bow ties",
          "Colourful wrapped gift boxes with greeting tags",
          "Desk decor lamps & keepsake photo frames",
        ],
        filter: "toys",
      },
      premium: {
        title: "Big Celebration Milestone Gift Set",
        items: [
          "Jumbo plush teddy bear + wrapped keepsake hamper",
          "Statement room decor lanterns & botanical vases",
          "Personalised multi-gift bundle packed in-store",
        ],
        filter: "gifting",
      },
    },
    housewarming: {
      value: {
        title: "Auspicious Griha Pravesh Blessings",
        items: [
          "Polished brass diyas & puja thali accents",
          "Hammered serving trays for new kitchens",
          "Compact floral ceramic vases",
        ],
        filter: "devotional",
      },
      mid: {
        title: "Sacred Wall Art & Tea-Time Essentials",
        items: [
          "Gold-framed Radha-Krishna devotional art",
          "Warm-glow geometric brass tabletop lanterns",
          "Ceramic tea & coffee serving sets",
        ],
        filter: "devotional",
      },
      premium: {
        title: "Signature New-Home Showcase Bundle",
        items: [
          "Large ornate devotional frame + brass diya pairing",
          "Artisan brass peacock showpiece for foyer/living room",
          "Complete host gift hamper with ribbon finish",
        ],
        filter: "decor",
      },
    },
    festive: {
      value: {
        title: "Bright Festive & Family Packs",
        items: [
          "Brass diyas, torans & festive table accents",
          "Bulk-friendly festive sweet & dry-fruit boxes",
          "Insulated travel mugs for office gifting",
        ],
        filter: "gifting",
      },
      mid: {
        title: "Celebration Hampers & Home Glow",
        items: [
          "Royal velvet dry-fruit hampers with gold ribbon",
          "Decorative fairy-light lanterns & floral accents",
          "Hammered copper-finish serving platters",
        ],
        filter: "gifting",
      },
      premium: {
        title: "Deluxe Festive & Corporate Editions",
        items: [
          "Ivory & gold heirloom hampers for VIP guests",
          "Devotional wall frames paired with brass idols",
          "Custom bulk orders tailored to your budget",
        ],
        filter: "gifting",
      },
    },
  };

  // DOM References
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const siteHeader = document.getElementById("siteHeader");
  const floatingTopBtn = document.getElementById("floatingTopBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  const catalogGrid = document.getElementById("catalogGrid");
  const catalogEmptyState = document.getElementById("catalogEmptyState");
  const catalogResultCount = document.getElementById("catalogResultCount");
  const catalogSearch = document.getElementById("catalogSearch");
  const occasionSelect = document.getElementById("occasionSelect");
  const sortSelect = document.getElementById("sortSelect");
  const categoryFilterBar = document.getElementById("categoryFilterBar");
  const resetCatalogFiltersBtn = document.getElementById("resetCatalogFiltersBtn");

  const productModal = document.getElementById("productModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalImg = document.getElementById("modalImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalTags = document.getElementById("modalTags");
  const modalGiftWrapCheck = document.getElementById("modalGiftWrapCheck");
  const modalAddToListBtn = document.getElementById("modalAddToListBtn");

  const giftDrawer = document.getElementById("giftDrawer");
  const openGiftDrawerBtn = document.getElementById("openGiftDrawerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const giftDrawerBody = document.getElementById("giftDrawerBody");
  const giftDrawerFooter = document.getElementById("giftDrawerFooter");
  const giftCountBadge = document.getElementById("giftCountBadge");
  const drawerTotalCount = document.getElementById("drawerTotalCount");
  const drawerCustomNote = document.getElementById("drawerCustomNote");
  const sendListWhatsAppBtn = document.getElementById("sendListWhatsAppBtn");
  const copyGiftListBtn = document.getElementById("copyGiftListBtn");
  const clearGiftListBtn = document.getElementById("clearGiftListBtn");

  const conciergeOccasions = document.getElementById("conciergeOccasions");
  const conciergeBudgets = document.getElementById("conciergeBudgets");
  const conciergeResult = document.getElementById("conciergeResult");

  const inquiryForm = document.getElementById("inquiryForm");
  const saveInquiryLocalBtn = document.getElementById("saveInquiryLocalBtn");
  const formFeedback = document.getElementById("formFeedback");
  const toastEl = document.getElementById("toast");

  // App State
  let activeCategory = "all";
  let activeConciergeOccasion = "wedding";
  let activeConciergeBudget = "value";
  let currentModalItem = null;
  let toastTimeout = null;
  let giftList = loadGiftList();

  /* --------------------------------------------------------------------------
     1. Live Store Hours (IST / Asia/Kolkata)
     -------------------------------------------------------------------------- */
  function updateLiveStoreHours() {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const istDate = new Date(istString);
    const dayIndex = istDate.getDay(); // 0=Sun ... 6=Sat
    const minutesNow = istDate.getHours() * 60 + istDate.getMinutes();
    const isOpen = minutesNow >= STORE.openMinutes && minutesNow < STORE.closeMinutes;

    const headerDot = document.getElementById("headerStatusDot");
    const headerText = document.getElementById("headerStatusText");
    const heroPill = document.getElementById("heroLivePill");
    const heroLabel = document.getElementById("heroLiveLabel");
    const hoursPill = document.getElementById("hoursLivePill");
    const hoursLabel = document.getElementById("hoursLiveLabel");

    if (isOpen) {
      headerDot?.classList.remove("is-closed");
      if (headerText) headerText.textContent = "Open Now · Closes 9:00 PM IST";
      heroPill?.classList.remove("is-closed");
      if (heroLabel) heroLabel.textContent = "Open Now";
      hoursPill?.classList.remove("is-closed");
      if (hoursLabel) hoursLabel.textContent = "Open Now (10:30 AM – 9:00 PM)";
    } else {
      headerDot?.classList.add("is-closed");
      if (headerText) headerText.textContent = "Closed Now · Opens 10:30 AM IST";
      heroPill?.classList.add("is-closed");
      if (heroLabel) heroLabel.textContent = "Opens 10:30 AM";
      hoursPill?.classList.add("is-closed");
      if (hoursLabel) hoursLabel.textContent = "Closed · Opens 10:30 AM";
    }

    document.querySelectorAll("#hoursList li").forEach((li) => {
      li.classList.toggle("is-today", Number(li.dataset.day) === dayIndex);
    });
  }

  /* --------------------------------------------------------------------------
     2. Scroll Progress, Header State & Active Nav Highlight
     -------------------------------------------------------------------------- */
  let ticking = false;
  function handleScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (scrollProgressBar) scrollProgressBar.style.width = `${progress}%`;
      siteHeader?.classList.toggle("is-scrolled", scrollY > 18);

      if (floatingTopBtn) {
        floatingTopBtn.hidden = scrollY < 480;
      }

      // Active navigation section
      const sections = ["collections", "catalog", "concierge", "reviews", "visit"];
      let currentId = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          currentId = id;
        }
      }
      document.querySelectorAll(".main-nav__link").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
      });

      ticking = false;
    });
  }

  /* --------------------------------------------------------------------------
     3. Scroll Reveal & Rating Bar IntersectionObserver
     -------------------------------------------------------------------------- */
  function initObservers() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const ratingBarsEl = document.getElementById("ratingBars");
    if (ratingBarsEl) {
      const barObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll(".bar-fill").forEach((bar) => {
              bar.style.width = bar.dataset.width || "0%";
            });
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.3 }
      );
      barObserver.observe(ratingBarsEl);
    }
  }

  /* --------------------------------------------------------------------------
     4. Catalog Filtering, Sorting & Rendering
     -------------------------------------------------------------------------- */
  function getFilteredItems() {
    const query = (catalogSearch?.value || "").trim().toLowerCase();
    const occasion = occasionSelect?.value || "all";
    const sortBy = sortSelect?.value || "featured";

    const filtered = CATALOG_ITEMS.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const matchOcc = occasion === "all" || item.occasions.includes(occasion);
      const haystack = `${item.name} ${item.categoryLabel} ${item.desc} ${item.tags.join(" ")} ${item.occasions.join(" ")}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchOcc && matchQuery;
    });

    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }

  function renderCatalog() {
    if (!catalogGrid) return;
    const items = getFilteredItems();

    if (catalogResultCount) {
      catalogResultCount.textContent = `Showing ${items.length} curated ${items.length === 1 ? "item" : "items"}`;
    }

    if (items.length === 0) {
      catalogGrid.innerHTML = "";
      if (catalogEmptyState) catalogEmptyState.hidden = false;
      return;
    }

    if (catalogEmptyState) catalogEmptyState.hidden = true;

    catalogGrid.innerHTML = items
      .map(
        (item, idx) => `
      <article class="product-card" style="animation-delay: ${Math.min(idx * 45, 360)}ms">
        <div class="product-card__thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy" width="400" height="300" />
          <span class="product-card__badge">${item.badge}</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${item.categoryLabel}</span>
          <h3 class="product-card__title">${item.name}</h3>
          <p class="product-card__desc">${item.desc}</p>
          <div class="product-card__footer">
            <span class="product-card__price">${item.priceText}</span>
            <div class="product-card__actions">
              <button type="button" class="btn btn--outline btn--sm" data-quick-view="${item.id}">
                View
              </button>
              <button type="button" class="btn btn--primary btn--sm" data-add-gift="${item.id}">
                + List
              </button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function setCategoryFilter(category) {
    activeCategory = category;
    categoryFilterBar?.querySelectorAll(".filter-pill").forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderCatalog();
  }

  /* --------------------------------------------------------------------------
     5. Quick View Modal (<dialog>)
     -------------------------------------------------------------------------- */
  function openQuickView(itemId) {
    const item = CATALOG_ITEMS.find((entry) => entry.id === itemId);
    if (!item || !productModal) return;

    currentModalItem = item;
    modalImg.src = item.image;
    modalImg.alt = item.name;
    modalCategory.textContent = item.categoryLabel;
    modalTitle.textContent = item.name;
    modalPrice.textContent = `Indicative In-Store Range: ${item.priceText}`;
    modalDesc.textContent = item.desc;
    modalTags.innerHTML = item.tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join("");
    if (modalGiftWrapCheck) modalGiftWrapCheck.checked = true;

    productModal.showModal();
  }

  /* --------------------------------------------------------------------------
     6. Gift List Inquiry Drawer (with localStorage)
     -------------------------------------------------------------------------- */
  function loadGiftList() {
    try {
      const saved = localStorage.getItem("baraiya_gift_list");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveGiftList() {
    try {
      localStorage.setItem("baraiya_gift_list", JSON.stringify(giftList));
    } catch {
      // Ignore storage failures in private browsing
    }
  }

  function addToGiftList(itemId, wrapNote = false) {
    const item = CATALOG_ITEMS.find((entry) => entry.id === itemId);
    if (!item) return;

    const existing = giftList.find((entry) => entry.id === itemId);
    if (existing) {
      existing.qty += 1;
      if (wrapNote) existing.wrap = true;
    } else {
      giftList.push({
        id: item.id,
        name: item.name,
        priceText: item.priceText,
        image: item.image,
        qty: 1,
        wrap: wrapNote,
      });
    }

    saveGiftList();
    renderGiftList();
    bumpBadge();
    showToast(`Added "${item.name}" to your Gift List`);
  }

  function bumpBadge() {
    if (!giftCountBadge) return;
    giftCountBadge.classList.remove("is-bumped");
    void giftCountBadge.offsetWidth;
    giftCountBadge.classList.add("is-bumped");
  }

  function updateGiftQty(itemId, delta) {
    const idx = giftList.findIndex((entry) => entry.id === itemId);
    if (idx === -1) return;
    giftList[idx].qty += delta;
    if (giftList[idx].qty <= 0) {
      giftList.splice(idx, 1);
    }
    saveGiftList();
    renderGiftList();
  }

  function renderGiftList() {
    const totalItems = giftList.reduce((sum, item) => sum + item.qty, 0);
    if (giftCountBadge) giftCountBadge.textContent = String(totalItems);
    if (drawerTotalCount) {
      drawerTotalCount.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
    }

    if (!giftDrawerBody) return;

    if (giftList.length === 0) {
      giftDrawerBody.innerHTML = `
        <div class="drawer-empty">
          <p><strong>Your Gift List is empty.</strong></p>
          <p>Browse our catalog and tap <em>+ List</em> on any gift, devotional frame, or household set to ask for store availability &amp; best price.</p>
        </div>
      `;
      if (giftDrawerFooter) giftDrawerFooter.hidden = true;
      return;
    }

    if (giftDrawerFooter) giftDrawerFooter.hidden = false;
    giftDrawerBody.innerHTML = giftList
      .map(
        (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <p>${item.priceText}${item.wrap ? " · Gift Wrap" : ""}</p>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function buildGiftListSummaryText() {
    const lines = [
      `Namaste Baraiya Gift House! I'd like to check availability & best price for:`,
      "",
      ...giftList.map(
        (item, i) => `${i + 1}. ${item.name} (Qty: ${item.qty})${item.wrap ? " [Gift Wrap]" : ""}`
      ),
    ];
    const customNote = drawerCustomNote?.value.trim();
    if (customNote) {
      lines.push("", `Note: ${customNote}`);
    }
    return lines.join("\n");
  }

  /* --------------------------------------------------------------------------
     7. Occasion Gift Concierge
     -------------------------------------------------------------------------- */
  function renderConcierge() {
    if (!conciergeResult) return;
    const occData = CONCIERGE_DATA[activeConciergeOccasion];
    const pick = occData?.[activeConciergeBudget];
    if (!pick) return;

    const budgetLabels = {
      value: "Under ₹500",
      mid: "₹500 – ₹1,200",
      premium: "₹1,200+",
    };

    conciergeResult.innerHTML = `
      <span class="concierge-result__badge">Recommended In-Store Pick</span>
      <h3>${pick.title}</h3>
      <ul>
        ${pick.items.map((text) => `<li>${text}</li>`).join("")}
      </ul>
      <div class="concierge-result__foot">
        <span class="concierge-result__budget">Budget: ${budgetLabels[activeConciergeBudget]}</span>
        <button type="button" class="btn btn--outline btn--sm" style="background:#fffdf9;color:#3d0d18;border-color:#fffdf9;" data-filter-jump="${pick.filter}">
          Show Matching Items →
        </button>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     8. Toast & Clipboard Helpers
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast("Copy unavailable — please select text manually.");
    }
  }

  /* --------------------------------------------------------------------------
     9. Event Bindings
     -------------------------------------------------------------------------- */
  function bindEvents() {
    window.addEventListener("scroll", handleScroll, { passive: true });

    floatingTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Mobile Menu
    mobileMenuBtn?.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      if (mobileNavDrawer) mobileNavDrawer.hidden = expanded;
    });

    mobileNavDrawer?.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        mobileMenuBtn?.setAttribute("aria-expanded", "false");
        mobileNavDrawer.hidden = true;
      }
    });

    // Category filter pills
    categoryFilterBar?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (btn) setCategoryFilter(btn.dataset.category);
    });

    // Jump to filtered catalog from Collections or Concierge
    document.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-filter-jump]");
      if (jumpBtn) {
        setCategoryFilter(jumpBtn.dataset.filterJump);
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const quickViewBtn = e.target.closest("[data-quick-view]");
      if (quickViewBtn) {
        openQuickView(quickViewBtn.dataset.quickView);
        return;
      }

      const addBtn = e.target.closest("[data-add-gift]");
      if (addBtn) {
        addToGiftList(addBtn.dataset.addGift);
      }
    });

    catalogSearch?.addEventListener("input", renderCatalog);
    occasionSelect?.addEventListener("change", renderCatalog);
    sortSelect?.addEventListener("change", renderCatalog);

    resetCatalogFiltersBtn?.addEventListener("click", () => {
      if (catalogSearch) catalogSearch.value = "";
      if (occasionSelect) occasionSelect.value = "all";
      if (sortSelect) sortSelect.value = "featured";
      setCategoryFilter("all");
    });

    // Modal Events
    closeModalBtn?.addEventListener("click", () => productModal?.close());
    productModal?.addEventListener("click", (e) => {
      if (e.target === productModal) productModal.close();
    });
    modalAddToListBtn?.addEventListener("click", () => {
      if (!currentModalItem) return;
      addToGiftList(currentModalItem.id, Boolean(modalGiftWrapCheck?.checked));
      productModal?.close();
    });

    // Gift Drawer Events
    openGiftDrawerBtn?.addEventListener("click", () => giftDrawer?.showModal());
    closeDrawerBtn?.addEventListener("click", () => giftDrawer?.close());
    giftDrawer?.addEventListener("click", (e) => {
      if (e.target === giftDrawer) giftDrawer.close();
      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        updateGiftQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
      }
    });

    sendListWhatsAppBtn?.addEventListener("click", () => {
      if (giftList.length === 0) return;
      const text = encodeURIComponent(buildGiftListSummaryText());
      window.open(`https://wa.me/${STORE.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
    });

    copyGiftListBtn?.addEventListener("click", () => {
      if (giftList.length === 0) return;
      copyText(buildGiftListSummaryText(), "Gift list copied to clipboard!");
    });

    clearGiftListBtn?.addEventListener("click", () => {
      giftList = [];
      saveGiftList();
      renderGiftList();
      showToast("Gift list cleared");
    });

    // Concierge Events
    conciergeOccasions?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-occ]");
      if (!btn) return;
      activeConciergeOccasion = btn.dataset.occ;
      conciergeOccasions.querySelectorAll(".choice-chip").forEach((chip) => {
        chip.classList.toggle("is-active", chip === btn);
      });
      renderConcierge();
    });

    conciergeBudgets?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-budget]");
      if (!btn) return;
      activeConciergeBudget = btn.dataset.budget;
      conciergeBudgets.querySelectorAll(".choice-chip").forEach((chip) => {
        chip.classList.toggle("is-active", chip === btn);
      });
      renderConcierge();
    });

    // Copy Address & Plus Code
    document.getElementById("copyPlusCodeBtn")?.addEventListener("click", (e) => {
      copyText(e.currentTarget.dataset.copy, "Plus Code CMF6+G7 copied!");
    });

    document.getElementById("copyAddressBtn")?.addEventListener("click", (e) => {
      copyText(e.currentTarget.dataset.copy, "Store address copied!");
    });

    // Inquiry Form Validation & Submission
    function buildFormInquiryText() {
      const name = document.getElementById("customerName").value.trim();
      const phone = document.getElementById("customerPhone").value.trim();
      const occasion = document.getElementById("inquiryOccasion").value;
      const qty = document.getElementById("inquiryQty").value;
      const message = document.getElementById("inquiryMessage").value.trim();

      return [
        `Namaste Baraiya Gift House!`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Occasion: ${occasion}`,
        `Approx. Qty: ${qty}`,
        `Details: ${message}`,
      ].join("\n");
    }

    inquiryForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!inquiryForm.checkValidity()) {
        inquiryForm.reportValidity();
        if (formFeedback) {
          formFeedback.classList.add("is-error");
          formFeedback.textContent = "Please fill in your name, valid phone number, and gift details.";
        }
        return;
      }

      const text = encodeURIComponent(buildFormInquiryText());
      if (formFeedback) {
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = "Opening WhatsApp with your gift inquiry...";
      }
      window.open(`https://wa.me/${STORE.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
      showToast("Inquiry ready in WhatsApp!");
    });

    saveInquiryLocalBtn?.addEventListener("click", () => {
      if (!inquiryForm?.checkValidity()) {
        inquiryForm?.reportValidity();
        if (formFeedback) {
          formFeedback.classList.add("is-error");
          formFeedback.textContent = "Please complete all fields before copying your inquiry.";
        }
        return;
      }

      const summary = buildFormInquiryText();
      copyText(summary, "Inquiry copied! You can paste it or call 098936 33141.");
      if (formFeedback) {
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = "Inquiry copied to clipboard. Call 098936 33141 anytime between 10:30 AM – 9:00 PM.";
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateLiveStoreHours();
    setInterval(updateLiveStoreHours, 60 * 1000);

    initObservers();
    renderCatalog();
    renderConcierge();
    renderGiftList();
    bindEvents();
    handleScroll();
  }

  init();
})();
