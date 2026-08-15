// ─── MENU DATA ──────────────────────────────
const pastries = [
    {
        id: 1,
        name: "Meat Pie",
        description: "Meat pie with a flaky crust and savory filling.",
        price: 4.50,
        category: "Viennoiserie",
        tags: [],
        image: "images/meatpie.jpg"
    },
    {
        id: 2,
        name: "Fish Pie",
        description: "Filled with fish and topped with a creamy sauce.",
        price: 5.25,
        category: "Viennoiserie",
        tags: [],
        image: "images/fishpie.jpg"
    },
    {
        id: 3,
        name: "Egg Rolls",
        description: "Egg rolls with a crispy exterior and savory filling.",
        price: 4.75,
        category: "Muffins",
        tags: [],
        image: "images/eggrolls.jpg"
    },
    {
        id: 4,
        name: "Donuts",
        description: "Donuts with a soft, fluffy interior and a sweet glaze.",
        price: 4.50,
        category: "Muffins",
        tags: [],
        image: "images/donut.jpg"
    },
    {
        id: 5,
        name: "Scotch Eggs",
        description: "Scotch eggs with a crispy breadcrumb coating and a soft-boiled egg inside.",
        price: 6.00,
        category: "Tarts & Cakes",
        tags: ["glutenfree", "nutfree"],
        image: "images/scotcheggs.jpg"
    }
];

// ─── RENDER ──────────────────────────────────
const grid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
let activeFilter = 'all';

function renderMenu(filter = 'all') {
    const filtered = filter === 'all'
        ? pastries
        : pastries.filter(item => item.tags.includes(filter));

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#6b554a; padding:40px 0; font-weight:300;">No pastries match this filter — but we'll bake something special for you!</p>`;
        return;
    }

    grid.innerHTML = filtered.map((item, index) => `
        <div class="menu-item" style="transition-delay: ${index * 0.1}s">
            <div class="image-placeholder loading">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onload="this.parentElement.classList.remove('loading')" onerror="this.parentElement.classList.remove('loading')" />
            </div>
            <h3>${item.name}</h3>
            <div class="description">${item.description}</div>
            <div class="bottom-row">
                <span class="price">$${item.price.toFixed(2)}</span>
                <div class="tags">
                    ${item.tags.length > 0 && item.tags[0] !== ''
                        ? item.tags.map(t => `<span class="tag ${t}">${t === 'glutenfree' ? 'GF' : t}</span>`).join('')
                        : '<span class="tag classic">classic</span>'
                    }
                </div>
            </div>
            <a href="https://wa.me/+14438307057?text=Hi%20Love%20Bites!%20I'd%20like%20to%20order%20the%20${encodeURIComponent(item.name)}%20%F0%9F%8D%B0" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="btn-order-item">
                <i class="fab fa-whatsapp"></i> Order
            </a>
        </div>
    `).join('');

    // Trigger stagger animation
    setTimeout(() => {
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.add('visible');
        });
    }, 100);
}

// ─── FILTER BUTTONS ──────────────────────────
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        renderMenu(activeFilter);
    });
});


// ─── INIT ────────────────────────────────────
renderMenu('all');
