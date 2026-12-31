const MEDICINES = [
  { manufacturer: "CHARAK", brand: "ADDYZOA TAB", generic: "SPERM BOOSTER TAB", purchase: 171.45, selling: 225.00 },
  { manufacturer: "ABBOTT", brand: "ANAFORTAN", generic: "CAMYLOFIN", purchase: 78.74, selling: 103.34 },
  { manufacturer: "ABBOTT", brand: "AQUAVIRON 25 MG", generic: "TESTOSTERONE", purchase: 184.91, selling: 242.67 },
  { manufacturer: "MANKIND", brand: "BANDY", generic: "ALBENDAZOLE", purchase: 14.54, selling: 19.09 },
  { manufacturer: "WIN MEDICARE", brand: "BETADINE OINT.", generic: "POVIDINE IODINE OINTMENT", purchase: 105.30, selling: 136.00 },
  { manufacturer: "ARISTO", brand: "BUTRUM 1 MG", generic: "BUTORPHANOL 1 MG", purchase: 28.00, selling: 40.00 },
  { manufacturer: "ARISTO", brand: "BUTRUM 2 MG", generic: "BUTORPHANOL 2 MG", purchase: 51.00, selling: 67.00 },
  { manufacturer: "TORRENT", brand: "CLOTAN", generic: "TOF. ACID", purchase: 160.00, selling: 209.00 },
  { manufacturer: "WOCKHARDT", brand: "DECDAN INJ", generic: "DEXAMETHASONE SODIUM", purchase: 8.50, selling: 10.87 },
  { manufacturer: "ZYDUS", brand: "DEPIN5", generic: "NIFEDIPINE", purchase: 3.30, selling: 4.40 },
  { manufacturer: "BLUE CROSS", brand: "DOLOSTAT PC", generic: "ACECLOFENAC PARACETAMOL TABLET", purchase: 22.86, selling: 30.00 },
  { manufacturer: "MANKIND", brand: "DYNAGLIPT", generic: "TENEGLIPTIN", purchase: 65.80, selling: 85.42 },
  { manufacturer: "P&G", brand: "EVION 400 MG", generic: "VIT E CAPS", purchase: 3.40, selling: 4.50 },
  { manufacturer: "P&G", brand: "EVION CREAM", generic: "VITAMIN E OINTMENT", purchase: 168.82, selling: 240.00 },
  { manufacturer: "CHARAK", brand: "FEMIPLEX GEL", generic: "VAGINAL CREAM", purchase: 70.75, selling: 93.00 },
  { manufacturer: "CHARAK", brand: "FEMIPLEX TAB", generic: "LEUOCORRHEA TAB", purchase: 101.10, selling: 130.00 },
  { manufacturer: "CIPLA", brand: "FERTOMID25MG", generic: "CLOMIFENE", purchase: 66.13, selling: 92.58 },
  { manufacturer: "ARISTO", brand: "FLODART PLUS", generic: "TAMSULOSINHYDROCHLORIDE", purchase: 164.19, selling: 215.42 },
  { manufacturer: "MANKIND", brand: "GLIMISTARPM2", generic: "GLIMIPRIDE METFORMIN", purchase: 98.20, selling: 128.89 },
  { manufacturer: "IPCA", brand: "HCQS 200", generic: "HYDROXYCHLOROQUINE 200 MG", purchase: 77.92, selling: 102.00 },
  { manufacturer: "CIPLA", brand: "IBUGESIC PLUS", generic: "IBUPROFEN PARACETAMOL", purchase: 47.44, selling: 62.27 },
  { manufacturer: "SANOFI", brand: "LASILACTONE 50", generic: "FRUSEMIDE SPIRONOLACTONE", purchase: 54.29, selling: 71.30 },
  { manufacturer: "MICRO LABS", brand: "LEVECETAM 500 MG", generic: "LEVERACITAM", purchase: 105.67, selling: 138.00 },
  { manufacturer: "MANKIND", brand: "LIPIKIND10 MG", generic: "ATORVASTATIN", purchase: 33.68, selling: 44.20 },
  { manufacturer: "TORRENT", brand: "LOPERAMIDE", generic: "LOPERAMIDE HYDROCHROLIDE", purchase: 1.90, selling: 2.50 },
  { manufacturer: "BLUECROSS", brand: "MEFTALSPAS", generic: "MEFENAMIC ACID", purchase: 39.28, selling: 55.00 },
  { manufacturer: "GRIFFON LABS", brand: "MELANOCYL OINT", generic: "METHOXSALEN", purchase: 107.96, selling: 141.70 },
  { manufacturer: "ZYDUS", brand: "MEXATE 7.5 MG", generic: "METHOTREXATE 7.5 MG", purchase: 13.69, selling: 17.10 },
  { manufacturer: "MANKIND", brand: "MOXIKIND CV", generic: "AMOXYCILLIN TAB", purchase: 13.94, selling: 18.20 },
  { manufacturer: "USV", brand: "MVI", generic: "MULTIVITAMIN INJ", purchase: 21.90, selling: 31.10 },
  { manufacturer: "RPGLIFESCIENCES", brand: "NAPROSYN 500 MG", generic: "NAPROXEN SODIUM", purchase: 112.60, selling: 147.00 },
  { manufacturer: "AIMIL", brand: "NEERI TAB", generic: "ALKALISER TAB", purchase: 5.00, selling: 6.87 },
  { manufacturer: "PROCTER N GAMBLE", brand: "NEUROBION FORTE", generic: "BCOMPLEX", purchase: 38.03, selling: 47.53 },
  { manufacturer: "ALKEM", brand: "ONDEM", generic: "ONDANSETRON INJ.", purchase: 9.70, selling: 12.73 },
  { manufacturer: "IPCA", brand: "PERINORM", generic: "METOCLOPRAMIDE HYDROCHLORIDE", purchase: 4.34, selling: 5.70 },
  { manufacturer: "LUPIN", brand: "RCIFAX", generic: "RIFAXIMIN 550 MG", purchase: 46.68, selling: 60.40 },
  { manufacturer: "WALLACE", brand: "SAAZ", generic: "SULFASALAZINE 500MG", purchase: 58.42, selling: 76.00 },
  { manufacturer: "MANKIND", brand: "TELMIKIND LN", generic: "TELMISARTAN CLINIDIPINE", purchase: 101.90, selling: 133.67 },
  { manufacturer: "MANKIND", brand: "TELMIKIND-H", generic: "TELMIKIND HYDRO", purchase: 77.94, selling: 102.30 },
  { manufacturer: "ZYDUS", brand: "THROMBOPHOB OINT", generic: "HEPARIN BENZYL NICOTINATE OINT", purchase: 172.00, selling: 225.00 },
  { manufacturer: "ABBOTT", brand: "THYRONORM 50 MG", generic: "THRYOXINE 50 MG", purchase: 101.24, selling: 132.87 },
  { manufacturer: "ABBOTT", brand: "THYRONORM 100 MG", generic: "THRYOXINE 100 MG", purchase: 129.47, selling: 169.91 },
  { manufacturer: "PFIZER", brand: "WYSOLONE 5 MG", generic: "PREDNISOLONE 5 MG", purchase: 8.93, selling: 10.86 },
  { manufacturer: "MANKIND", brand: "ZADY", generic: "AZITHROMYCIN SUSP.", purchase: 69.04, selling: 90.62 },
  { manufacturer: "FDC", brand: "ZITRAN 100 MG", generic: "ITRACANAZOLE100MG", purchase: 69.28, selling: 90.90 },
  { manufacturer: "FDC", brand: "ZOCON50", generic: "FLUCANAZOLE", purchase: 7.50, selling: 8.20 },
];

(function () {
  const stockSection = document.getElementById("stock");
  const perPage = Number(stockSection.dataset.perPage) || 25;
  const searchInput = document.getElementById("stock-search");
  const countEl = document.getElementById("item-count");
  const tbody = document.getElementById("stock-body");
  const emptyState = document.getElementById("empty-state");
  const pagerEl = document.getElementById("pager");
  const headers = Array.from(document.querySelectorAll("#stock-table th[data-key]"));

  let sortKey = "brand";
  let sortDir = "asc";
  let currentPage = 1;
  let query = "";

  const formatINR = (val) => `₹${val.toFixed(2)}`;

  function getFilteredAndSorted() {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? MEDICINES.filter((item) =>
          `${item.manufacturer} ${item.brand} ${item.generic}`.toLowerCase().includes(q)
        )
      : [...MEDICINES];

    filtered.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "purchase" || sortKey === "selling") {
        cmp = a[sortKey] - b[sortKey];
      } else {
        cmp = a[sortKey].localeCompare(b[sortKey], "en", { numeric: true });
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return filtered;
  }

  function updateSortHeaders() {
    headers.forEach((th) => {
      const key = th.dataset.key;
      const icon = th.querySelector(".sort-icon");
      if (key === sortKey) {
        th.setAttribute("aria-sort", sortDir === "asc" ? "ascending" : "descending");
        icon.textContent = sortDir === "asc" ? " ↑" : " ↓";
      } else {
        th.removeAttribute("aria-sort");
        icon.textContent = "";
      }
    });
  }

  function renderPager(totalPages) {
    pagerEl.innerHTML = "";
    if (totalPages <= 1) {
      return;
    }

    const prev = document.createElement("button");
    prev.type = "button";
    prev.textContent = "Previous";
    prev.disabled = currentPage === 1;
    prev.addEventListener("click", () => goToPage(currentPage - 1));
    pagerEl.appendChild(prev);

    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(i);
      if (i === currentPage) {
        btn.classList.add("active");
        btn.setAttribute("aria-current", "page");
      }
      btn.addEventListener("click", () => goToPage(i));
      pagerEl.appendChild(btn);
    }

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.disabled = currentPage === totalPages;
    next.addEventListener("click", () => goToPage(currentPage + 1));
    pagerEl.appendChild(next);
  }

  function goToPage(page) {
    currentPage = page;
    render();
    stockSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function render() {
    const items = getFilteredAndSorted();
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (currentPage > totalPages) {
      currentPage = totalPages;
    }

    tbody.innerHTML = "";

    if (total === 0) {
      countEl.textContent = "0 items";
      emptyState.textContent = `No medicines match “${query.trim()}”.`;
      emptyState.hidden = false;
      pagerEl.innerHTML = "";
      return;
    }

    emptyState.hidden = true;
    const startIdx = (currentPage - 1) * perPage;
    const endIdx = Math.min(startIdx + perPage, total);
    countEl.textContent = `${startIdx + 1}–${endIdx} of ${total} items`;

    const slice = items.slice(startIdx, endIdx);
    slice.forEach((item, idx) => {
      const tr = document.createElement("tr");
      if (idx % 2 === 1) {
        tr.classList.add("alt");
      }

      const cells = [
        { cls: "manufacturer", text: item.manufacturer },
        { cls: "brand-cell", text: item.brand },
        { cls: "generic", text: item.generic },
        { cls: "num purchase", text: formatINR(item.purchase), val: item.purchase },
        { cls: "num selling", text: formatINR(item.selling), val: item.selling },
      ];

      cells.forEach((c) => {
        const td = document.createElement("td");
        td.className = c.cls;
        td.textContent = c.text;
        if (c.val !== undefined) {
          td.dataset.value = String(c.val);
        }
        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });

    updateSortHeaders();
    renderPager(totalPages);
  }

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    currentPage = 1;
    render();
  });

  headers.forEach((th) => {
    const activateSort = () => {
      const key = th.dataset.key;
      if (sortKey === key) {
        sortDir = sortDir === "asc" ? "desc" : "asc";
      } else {
        sortKey = key;
        sortDir = "asc";
      }
      currentPage = 1;
      render();
    };
    th.addEventListener("click", activateSort);
    th.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateSort();
      }
    });
  });

  // Mobile menu toggle
  const header = document.getElementById("site-header");
  const menuToggle = header.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");

  function setMenuOpen(open) {
    header.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuOpen(!header.classList.contains("menu-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
      if (link.getAttribute("href").startsWith("#")) {
        nav.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
    }
  });

  render();
})();
