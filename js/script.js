
    (function () {
      'use strict';

      /* ============================================================
         1. CORE HELPERS (DOM, Escape, Currency, Toast, Modals)
         ============================================================ */
      function byId(id) {
        return document.getElementById(id);
      }

      function escapeHtml(str) {
        return String(str == null ? '' : str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function formatRp(val) {
        var n = Math.max(0, Number(val) || 0);
        return 'Rp' + n.toLocaleString('id-ID');
      }

      var toastTimer = null;
      function showToast(msg) {
        var el = byId('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          el.classList.remove('show');
        }, 2600);
      }

      function openModal(id) {
        var el = byId(id);
        if (el) el.classList.add('open');
      }

      function closeModal(id) {
        var el = byId(id);
        if (el) el.classList.remove('open');
      }

      document.querySelectorAll('[data-close]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          closeModal(btn.getAttribute('data-close'));
        });
      });

      document.querySelectorAll('.modal-backdrop').forEach(function (bd) {
        bd.addEventListener('click', function (e) {
          if (e.target === bd) bd.classList.remove('open');
        });
      });

      /* ============================================================
         2. STATE, METADATA & DATASET
         ============================================================ */
      var CATEGORY_META = {
        paket:   { label: 'Pizza Paket',     unit: 'menu', searchPlaceholder: 'Cari menu...' },
        size:    { label: 'Size',            unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        adonan:  { label: 'Adonan',          unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        crust:   { label: 'Crust',           unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        saus:    { label: 'Saus',            unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        keju:    { label: 'Keju',            unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        protein: { label: 'Topping Protein', unit: 'opsi', searchPlaceholder: 'Cari opsi...' },
        sayuran: { label: 'Topping Sayuran', unit: 'opsi', searchPlaceholder: 'Cari opsi...' }
      };

      var predikatList = [
        'BEST SELLER',
        'RECOMMENDED',
        'VEGETARIAN',
        'SPICY',
        "CHEF'S CHOICE",
        'UNIQUE',
        'SEAFOOD LOVER',
        'PREMIUM',
        'NEW ARRIVAL',
        'POPULAR CHOICE',
        'HEALTHY CHOICE'
      ];

      var dataStore = {
        paket: [
          { id: 1,  name: 'Pizza Margherita', desc: 'Pizza klasik dengan saus tomat, keju mozzarella, dan daun basil.', kcal: 794, predikat: 'BEST SELLER', price: 75000, tint: '#C23B22', photo: '' },
          { id: 2,  name: 'Pizza Marinara', desc: 'Saus tomat San Marzano, bawang putih, oregano, dan olive oil.', kcal: 502, predikat: '', price: 65000, tint: '#9E2A1A', photo: '' },
          { id: 3,  name: 'Pizza Quattro Formaggi', desc: 'Perpaduan empat keju Italia pilihan: mozzarella, gorgonzola, fontina, parmesan.', kcal: 765, predikat: 'RECOMMENDED', price: 95000, tint: '#D6982D', photo: '' },
          { id: 4,  name: 'Pizza Vegetariana', desc: 'Aneka sayuran panggang segar dengan saus tomat dan keju mozzarella.', kcal: 839, predikat: 'VEGETARIAN', price: 80000, tint: '#4A6B41', photo: '' },
          { id: 5,  name: 'Pizza Capricciosa', desc: 'Ham Italia, jamur, artichoke, dan olive di atas saus tomat klasik.', kcal: 939, predikat: '', price: 90000, tint: '#B55D3C', photo: '' },
          { id: 6,  name: 'Pizza al Pesto', desc: 'Saus pesto basil segar dengan keju mozzarella dan taburan pine nut.', kcal: 883, predikat: '', price: 85000, tint: '#335432', photo: '' },
          { id: 7,  name: 'Pizza Bianca con Spinaci', desc: 'Saus putih creamy, bayam tumis, bawang putih, dan ricotta lembut.', kcal: 724, predikat: '', price: 88000, tint: '#6B7D3B', photo: '' },
          { id: 8,  name: 'Pizza con Rucola e Burrata', desc: 'Rucola segar dengan burrata creamy yang lumer dan tomat cherry.', kcal: 814, predikat: 'BEST SELLER', price: 110000, tint: '#4A6B41', photo: '' },
          { id: 9,  name: 'Pizza Funghi (Jamur)', desc: 'Campuran jamur champignon dan portobello gurih dengan keju lumer.', kcal: 805, predikat: '', price: 82000, tint: '#5D3A24', photo: '' },
          { id: 10, name: 'Pizza Diavola (Salami Pedas)', desc: 'Salami pedas khas Italia dengan saus tomat dan mozzarella.', kcal: 922, predikat: 'SPICY', price: 95000, tint: '#9E2A1A', photo: '' },
          { id: 11, name: 'Pizza Prosciutto e Funghi', desc: 'Prosciutto gurih berpadu dengan jamur segar panggang.', kcal: 883, predikat: "CHEF'S CHOICE", price: 98000, tint: '#B55D3C', photo: '' },
          { id: 12, name: 'Pizza Quattro Stagioni', desc: 'Empat bagian topping musim semi, panas, gugur, dan dingin.', kcal: 939, predikat: '', price: 100000, tint: '#8F6A20', photo: '' },
          { id: 13, name: 'Pizza Ortolana (Sayuran Panggang)', desc: 'Terong, zucchini, paprika, dan bawang bombai panggang.', kcal: 805, predikat: '', price: 85000, tint: '#6B7D3B', photo: '' },
          { id: 14, name: 'Pizza Tonno e Cipolla (Tuna & Bawang)', desc: 'Tuna gurih dengan irisan bawang bombai manis dan olive.', kcal: 811, predikat: '', price: 92000, tint: '#2F6670', photo: '' },
          { id: 15, name: 'Pizza Parmigiana (Terong & Keju)', desc: 'Terong panggang, saus tomat, mozzarella, dan parmesan.', kcal: 735, predikat: '', price: 90000, tint: '#7A3248', photo: '' },
          { id: 16, name: 'Pizza Calzone (Lipatan)', desc: 'Pizza lipat isi ricotta, mozzarella, ham, dan saus tomat.', kcal: 789, predikat: 'UNIQUE', price: 105000, tint: '#8B5E3C', photo: '' },
          { id: 17, name: 'Pizza Napoli (Anchovy & Olive)', desc: 'Rasa umami kuat dari anchovy dan olive hitam khas Napoli.', kcal: 871, predikat: '', price: 93000, tint: '#4F5D75', photo: '' },
          { id: 18, name: 'Pizza Salsiccia e Friarielli (Sosis Italia & Brokoli)', desc: 'Sosis Italia berbumbu fennel dengan brokoli panggang.', kcal: 1017, predikat: '', price: 108000, tint: '#5D3A24', photo: '' },
          { id: 19, name: 'Pizza Frutti di Mare (Seafood)', desc: 'Udang, cumi, dan kerang segar dengan saus tomat aromatik.', kcal: 531, predikat: 'SEAFOOD LOVER', price: 120000, tint: '#2F6670', photo: '' },
          { id: 20, name: 'Pizza Gorgonzola e Pere (Keju Biru & Pir)', desc: 'Perpaduan unik gorgonzola tajam dengan irisan buah pir manis.', kcal: 783, predikat: 'PREMIUM', price: 115000, tint: '#E0A83B', photo: '' }
        ],
        size: [
          { id: 1, name: 'Large',  desc: 'Ukuran diameter 30 cm', kcal: 0, predikat: 'BEST SELLER', price: 70000, tint: '#8B5E3C', photo: '' },
          { id: 2, name: 'Medium', desc: 'Ukuran diameter 25 cm', kcal: 0, predikat: 'RECOMMENDED', price: 55000, tint: '#A6754B', photo: '' },
          { id: 3, name: 'Small',  desc: 'Ukuran diameter 20 cm', kcal: 0, predikat: 'POPULAR CHOICE', price: 40000, tint: '#C99B6D', photo: '' }
        ],
        adonan: [
          { id: 1, name: 'Neapolitan (Napoletana)', desc: 'Tepung Tipo 00, fermentasi lama, pinggiran mengembang (cornicione); tipis di tengah, lembut & airy di pinggiran', kcal: 455, predikat: 'BEST SELLER', price: 0, tint: '#D6982D', photo: '' },
          { id: 2, name: 'Roman (Romana Tonda)', desc: 'Adonan tipis, kadang ditambah semolina; tipis dan renyah (crispy)', kcal: 408, predikat: 'RECOMMENDED', price: 5000, tint: '#C9A25B', photo: '' },
          { id: 3, name: 'Roman al Taglio', desc: 'Dipanggang di loyang besar dan dijual per potong; tebal tetapi ringan, bagian bawahnya renyah', kcal: 526, predikat: '', price: 8000, tint: '#B5894F', photo: '' },
          { id: 4, name: 'Sicilian (Sfincione)', desc: 'Mirip focaccia dan agak berminyak; tebal, empuk, dan berpori', kcal: 634, predikat: 'UNIQUE', price: 10000, tint: '#E0A83B', photo: '' },
          { id: 5, name: 'Focaccia-Style', desc: 'Menggunakan tambahan olive oil dalam adonan; tebal, lembut, dan agak oily', kcal: 616, predikat: '', price: 8000, tint: '#A67D3D', photo: '' },
          { id: 6, name: 'Contemporary / Moderna', desc: 'Fermentasi dingin 24–72 jam, terkadang campuran sourdough; ringan, airy, dan kompleks', kcal: 436, predikat: 'NEW ARRIVAL', price: 10000, tint: '#8F6A20', photo: '' },
          { id: 7, name: 'Gluten-Free (Senza Glutine)', desc: 'Tepung bebas gluten (beras, almond, dll.); renyah di luar dan lembut di dalam', kcal: 458, predikat: '', price: 15000, tint: '#D8C7AE', photo: '' }
        ],
        crust: [
          { id: 1, name: 'Original', desc: 'Pinggiran klasik panggang renyah tanpa isian', kcal: 0, predikat: 'BEST SELLER', price: 0, tint: '#C9B79C', photo: '' },
          { id: 2, name: 'Garlic Butter', desc: 'Olesan mentega bawang putih panggang gurih', kcal: 76, predikat: 'RECOMMENDED', price: 7000, tint: '#D6982D', photo: '' },
          { id: 3, name: 'Sesame', desc: 'Taburan wijen panggang renyah dan aromatik', kcal: 150, predikat: 'NEW ARRIVAL', price: 15000, tint: '#A67D3D', photo: '' },
          { id: 4, name: 'Cheese Stuffed', desc: 'Isian keju mozzarella lumer di dalam pinggiran', kcal: 29, predikat: 'PREMIUM', price: 5000, tint: '#E0A83B', photo: '' }
        ],
        saus: [
          { id: 1, name: 'Saus Tomat Klasik (Marinara/Pomodoro)', desc: 'Tomat San Marzano, olive oil, bawang putih, oregano; segar, asam-manis alami tomat', kcal: 40, predikat: 'BEST SELLER', price: 0, tint: '#9E2A1A', photo: '' },
          { id: 2, name: 'Saus Putih (Salsa Bianca)', desc: 'Cream, susu, keju parmesan/ricotta, butter, bawang putih; gurih, creamy, dan lembut', kcal: 84, predikat: 'RECOMMENDED', price: 6000, tint: '#E3D4BE', photo: '' },
          { id: 3, name: 'Pesto', desc: 'Basil segar, pine nut/kacang mete, garlic, parmesan, olive oil; herby, segar, nutty', kcal: 167, predikat: 'UNIQUE', price: 10000, tint: '#4A6B41', photo: '' },
          { id: 4, name: 'Bolognese', desc: 'Daging cincang, tomat, bawang, wortel, seledri; gurih, kaya, dan berlapis daging', kcal: 89, predikat: '', price: 12000, tint: '#B55D3C', photo: '' },
          { id: 5, name: 'BBQ (Italia-Modern)', desc: 'Saus tomat, gula/molasses, cuka, rempah, asap; manis, smoky, dan sedikit asam', kcal: 103, predikat: 'NEW ARRIVAL', price: 7000, tint: '#5D3A24', photo: '' },
          { id: 6, name: 'Aioli / Garlic Sauce', desc: 'Mayonnaise base, garlic, olive oil, lemon; creamy dengan rasa bawang putih kuat', kcal: 208, predikat: '', price: 7000, tint: '#D8C7AE', photo: '' }
        ],
        keju: [
          { id: 1, name: 'Mozzarella', desc: 'Fresh mozzarella di bufala / low-moisture; meleleh saat dipanggang, gurih, creamy, ringan', kcal: 299, predikat: 'BEST SELLER', price: 0, tint: '#E3D4BE', photo: '' },
          { id: 2, name: 'Parmesan (Parmigiano-Reggiano)', desc: 'Keju keras diparut di atas pizza; gurih, asin, tajam, dan beraroma khas', kcal: 157, predikat: 'RECOMMENDED', price: 12000, tint: '#D6982D', photo: '' },
          { id: 3, name: 'Provolone', desc: 'Keju semi-keras campuran mozzarella; meleleh, gurih, dan sedikit tajam', kcal: 351, predikat: 'POPULAR CHOICE', price: 10000, tint: '#E0A83B', photo: '' },
          { id: 4, name: 'Ricotta', desc: 'Keju segar putih lembut ditaruh dollop di atas pizza; creamy, ringan, sedikit manis', kcal: 150, predikat: '', price: 10000, tint: '#C9B79C', photo: '' },
          { id: 5, name: 'Gorgonzola', desc: 'Blue cheese khas Italia; kuat, asin, tajam, dan creamy', kcal: 247, predikat: 'UNIQUE', price: 15000, tint: '#4F5D75', photo: '' },
          { id: 6, name: 'Pecorino Romano', desc: 'Keju keras dari susu domba; asin dan gurih tajam, mirip parmesan lebih kuat', kcal: 155, predikat: '', price: 14000, tint: '#A67D3D', photo: '' },
          { id: 7, name: 'Fontina', desc: 'Keju semi-keras yang mudah meleleh; creamy, nutty, dan lembut', kcal: 389, predikat: '', price: 12000, tint: '#C9A25B', photo: '' },
          { id: 8, name: 'Burrata', desc: 'Versi creamy dari mozzarella dengan bagian dalam lembut seperti cream; mewah saat dipotong', kcal: 305, predikat: 'PREMIUM', price: 25000, tint: '#D8C7AE', photo: '' }
        ],
        protein: [
          { id: 1, name: 'Prosciutto (Ham Italia)', desc: 'Ham kering khas Italia ditambahkan setelah matang; gurih, asin lembut, sedikit smoky', kcal: 78, predikat: 'PREMIUM', price: 15000, tint: '#9C5260', photo: '' },
          { id: 2, name: 'Pepperoni', desc: 'Sosis kering tipis melingkar; gurih, pedas ringan, dan smoky', kcal: 151, predikat: 'BEST SELLER', price: 8000, tint: '#9E2A1A', photo: '' },
          { id: 3, name: 'Salsiccia (Sosis Italia)', desc: 'Sosis segar dibumbui fennel dan rempah; gurih, juicy, dan beraroma rempah', kcal: 162, predikat: '', price: 12000, tint: '#5D3A24', photo: '' },
          { id: 4, name: 'Salami', desc: 'Daging olahan fermentasi khas Italia; asin, gurih, dan sedikit asam', kcal: 128, predikat: '', price: 10000, tint: '#7A3248', photo: '' },
          { id: 5, name: 'Anchovy (Acciughe)', desc: 'Ikan kecil asin di atas pizza; asin kuat dan umami tajam', kcal: 42, predikat: 'UNIQUE', price: 10000, tint: '#4F5D75', photo: '' },
          { id: 6, name: 'Tonno (Tuna)', desc: 'Tuna kalengan/segar dipadukan bawang; gurih, lembut, dan sedikit manis', kcal: 52, predikat: 'NEW ARRIVAL', price: 10000, tint: '#2F6670', photo: '' },
          { id: 7, name: 'Pollo (Ayam)', desc: 'Daging ayam panggang atau suwir; gurih ringan, lembut, dan netral', kcal: 99, predikat: 'RECOMMENDED', price: 9000, tint: '#D6982D', photo: '' },
          { id: 8, name: 'Manzo (Daging Sapi)', desc: 'Daging cincang atau steak tipis; gurih, berisi, lebih berat dibanding ayam', kcal: 154, predikat: 'POPULAR CHOICE', price: 14000, tint: '#3E271A', photo: '' },
          { id: 9, name: 'Frutti di Mare (Seafood)', desc: 'Campuran udang, cumi, dan kerang; gurih laut dan manis alami seafood', kcal: 76, predikat: '', price: 20000, tint: '#C94D2B', photo: '' }
        ],
        sayuran: [
          { id: 1,  name: 'Tomat Cherry', desc: 'Dipotong atau dibelah dua, terkadang dipanggang; segar, juicy, sedikit asam-manis', kcal: 9, predikat: 'POPULAR CHOICE', price: 5000, tint: '#C23B22', photo: '' },
          { id: 2,  name: 'Zucchini', desc: 'Diiris tipis atau dipanggang; lembut, ringan, dan sedikit manis', kcal: 8, predikat: '', price: 5000, tint: '#6B7D3B', photo: '' },
          { id: 3,  name: 'Paprika (Bell Pepper)', desc: 'Irisan tipis paprika merah, kuning, atau hijau; manis segar dan sedikit crunchy', kcal: 10, predikat: 'RECOMMENDED', price: 6000, tint: '#C94D2B', photo: '' },
          { id: 4,  name: 'Bawang Bombai', desc: 'Diiris tipis, dipanggang atau caramelized; manis gurih dan memberi aroma', kcal: 12, predikat: '', price: 4000, tint: '#9C5260', photo: '' },
          { id: 5,  name: 'Bawang Putih', desc: 'Diiris tipis atau dicincang, terkadang dipanggang utuh; tajam, gurih, aromatic', kcal: 7, predikat: '', price: 3000, tint: '#E3D4BE', photo: '' },
          { id: 6,  name: 'Jamur (Funghi)', desc: 'Champignon, portobello, atau porcini; gurih, earthy, dan juicy', kcal: 11, predikat: 'BEST SELLER', price: 7000, tint: '#5D3A24', photo: '' },
          { id: 7,  name: 'Terong (Melanzane)', desc: 'Dipanggang atau digoreng tipis; lembut dan sedikit smoky', kcal: 12, predikat: '', price: 5000, tint: '#7A3248', photo: '' },
          { id: 8,  name: 'Bayam (Spinaci)', desc: 'Disajikan segar atau ditumis sebentar; lembut, segar, dan ringan', kcal: 7, predikat: 'HEALTHY CHOICE', price: 5000, tint: '#4A6B41', photo: '' },
          { id: 9,  name: 'Artichoke', desc: 'Artichoke heart (sering di Pizza Capricciosa); lembut, sedikit nutty, dan khas', kcal: 21, predikat: 'UNIQUE', price: 10000, tint: '#6A7C5D', photo: '' },
          { id: 10, name: 'Olive (Hijau/Hitam)', desc: 'Dipotong cincin atau utuh; asin, sedikit pahit, memberi kontras rasa', kcal: 35, predikat: '', price: 7000, tint: '#335432', photo: '' },
          { id: 11, name: 'Rucola (Arugula)', desc: 'Ditaburkan segar setelah pizza matang; segar dan peppery (pedas ringan)', kcal: 5, predikat: 'NEW ARRIVAL', price: 6000, tint: '#4A6B41', photo: '' },
          { id: 12, name: 'Brokoli', desc: 'Direbus sebentar atau dipanggang; renyah, gurih, dan sedikit pahit', kcal: 17, predikat: '', price: 6000, tint: '#335432', photo: '' }
        ]
      };

      var state = {
        nav: 'menu',
        mode: 'paket',
        sub: 'size',
        search: '',
        filterPredikat: '',
        filterMin: null,
        filterMax: null,
        page: 1,
        pageSize: 10,
        taxPct: 10,
        servicePct: 5,
        paketMode: 'add',
        paketEditId: null,
        paketTempPhoto: '',
        customMode: 'add',
        customEditId: null,
        customEditCat: 'size',
        customTempPhoto: '',
        pendingDelete: null
      };

      /* ============================================================
         3. RENDER HELPERS (Placeholder, Predikat Dropdowns, Table)
         ============================================================ */
      function renderPlaceholderIcon() {
        return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#8F8478" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="3" y="3" width="18" height="18" rx="3" ry="3"/>' +
          '<circle cx="8.5" cy="8.5" r="1.5"/>' +
          '<polyline points="21 15 16 10 5 21"/>' +
        '</svg>';
      }

      function populatePredikatSelect(selectEl, selectedVal, includeAll) {
        if (!selectEl) return;
        var html = includeAll
          ? '<option value="">Semua Predikat</option>'
          : '<option value="">Tanpa Predikat</option>';
        predikatList.forEach(function (p) {
          var sel = p === selectedVal ? ' selected' : '';
          html += '<option value="' + escapeHtml(p) + '"' + sel + '>' + escapeHtml(p) + '</option>';
        });
        selectEl.innerHTML = html;
      }

      function syncAllPredikatDropdowns() {
        populatePredikatSelect(byId('filterPredikatSelect'), state.filterPredikat, true);
        populatePredikatSelect(byId('paketPredikat'), byId('paketPredikat').value, false);
        populatePredikatSelect(byId('customPredikat'), byId('customPredikat').value, false);
      }

      function renderPredikatManager() {
        var q = byId('inputPredikatSearch').value.trim().toLowerCase();
        var container = byId('predikatManagerList');
        var rows = [];
        predikatList.forEach(function (name, idx) {
          if (!q || name.toLowerCase().indexOf(q) !== -1) {
            rows.push(
              '<div class="predikat-card-item">' +
                '<span class="predikat-card-name">' + escapeHtml(name) + '</span>' +
                '<div class="predikat-card-actions">' +
                  '<button type="button" class="btn-stroke btn-icon-sm" data-edit-pred="' + idx + '" title="Edit ' + escapeHtml(name) + '" aria-label="Edit ' + escapeHtml(name) + '">' +
                    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>' +
                  '</button>' +
                  '<button type="button" class="btn-stroke btn-icon-sm" data-del-pred="' + idx + '" title="Hapus ' + escapeHtml(name) + '" aria-label="Hapus ' + escapeHtml(name) + '">' +
                    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>' +
                  '</button>' +
                '</div>' +
              '</div>'
            );
          }
        });
        container.innerHTML = rows.length
          ? rows.join('')
          : '<div style="font-size:12.5px;color:#7F7265;text-align:center;padding:12px;">Predikat tidak ditemukan.</div>';
      }

      function renderTable() {
        var catKey = state.mode === 'paket' ? 'paket' : state.sub;
        var meta = CATEGORY_META[catKey];
        var rawList = dataStore[catKey] || [];
        var q = state.search.trim().toLowerCase();

        var filtered = rawList.filter(function (item) {
          if (q && item.name.toLowerCase().indexOf(q) === -1 && (item.desc || '').toLowerCase().indexOf(q) === -1) {
            return false;
          }
          if (state.filterPredikat && item.predikat !== state.filterPredikat) {
            return false;
          }
          if (state.filterMin !== null && item.price < state.filterMin) {
            return false;
          }
          if (state.filterMax !== null && item.price > state.filterMax) {
            return false;
          }
          return true;
        });

        var total = filtered.length;
        var totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        var startIdx = (state.page - 1) * state.pageSize;
        var pageItems = filtered.slice(startIdx, startIdx + state.pageSize);

        // Update toolbar labels & filter indicator
        byId('toolbarTitle').textContent = q ? 'Hasil Pencarian' : ('Semua ' + meta.label);
        byId('toolbarCount').textContent = '\u00b7 ' + total + ' ' + meta.unit;
        byId('colNameHeader').textContent = state.mode === 'paket' ? 'MENU' : 'NAMA';
        byId('btnAddLabel').textContent = state.mode === 'paket' ? 'Tambah Menu' : 'Tambah Opsi';
        byId('searchInput').placeholder = meta.searchPlaceholder;
        byId('searchClear').classList.toggle('hidden', !q);

        var hasActiveFilter = Boolean(state.filterPredikat || state.filterMin !== null || state.filterMax !== null);
        byId('btnOpenFilterModal').classList.toggle('has-filter', hasActiveFilter);

        var tbody = byId('tableBody');
        if (pageItems.length === 0) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:32px 16px;color:#7F7265;font-size:13px;">Tidak ada data yang cocok.</td></tr>';
        } else {
          tbody.innerHTML = pageItems.map(function (item, idx) {
            var no = startIdx + idx + 1;
            var thumb = item.photo
              ? '<img src="' + escapeHtml(item.photo) + '" alt="' + escapeHtml(item.name) + '" style="width:30px;height:30px;border-radius:7px;object-fit:cover;flex-shrink:0;border:1px solid #E5DDD5;" />'
              : '<div style="width:30px;height:30px;border-radius:7px;background-color:' + escapeHtml(item.tint || '#EEE9E0') + '22;border:1px solid #E5DDD5;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:700;font-size:12px;color:' + escapeHtml(item.tint || '#8B5E3C') + ';">' + escapeHtml(item.name.charAt(0).toUpperCase()) + '</div>';

            var subLine = state.mode === 'paket'
              ? ((item.kcal || 0).toLocaleString('id-ID') + ' kkal / porsi')
              : (escapeHtml(item.desc || '') + (item.kcal ? ' &middot; ' + item.kcal.toLocaleString('id-ID') + ' kkal / porsi' : ''));

            var predHtml = item.predikat
              ? '<span class="predikat-badge">' + escapeHtml(item.predikat) + '</span>'
              : '<span style="color:#8F8478;">&mdash;</span>';

            return '<tr>' +
              '<td class="col-no">' + no + '</td>' +
              '<td>' +
                '<div class="item-cell">' +
                  thumb +
                  '<div class="item-meta">' +
                    '<div class="item-name">' + escapeHtml(item.name) + '</div>' +
                    '<div class="item-desc">' + subLine + '</div>' +
                  '</div>' +
                '</div>' +
              '</td>' +
              '<td class="col-predikat">' + predHtml + '</td>' +
              '<td class="col-harga">' + formatRp(item.price) + '</td>' +
              '<td class="col-aksi"><button type="button" class="btn-detail btn-stroke" data-detail-id="' + item.id + '">Detail</button></td>' +
            '</tr>';
          }).join('');
        }

        // Pagination footer
        if (total === 0) {
          byId('paginationText').textContent = 'Menampilkan 0 dari 0';
        } else {
          var endNum = Math.min(total, startIdx + pageItems.length);
          byId('paginationText').textContent = q
            ? ('Menampilkan ' + (startIdx + 1) + '–' + endNum + ' dari ' + total + ' hasil untuk "' + state.search.trim() + '"')
            : ('Menampilkan ' + (startIdx + 1) + '–' + endNum + ' dari ' + total);
        }
        byId('btnPrevPage').disabled = state.page <= 1;
        byId('btnNextPage').disabled = state.page >= totalPages;
      }

      /* ============================================================
         4. SIDEBAR NAVIGATION
         ============================================================ */
      document.querySelectorAll('[data-nav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nav = btn.getAttribute('data-nav');
          state.nav = nav;
          document.querySelectorAll('[data-nav]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-nav') === nav);
          });
          byId('viewMenu').classList.toggle('hidden', nav !== 'menu');
          byId('viewLaporan').classList.toggle('hidden', nav !== 'laporan');
          byId('viewTrend').classList.toggle('hidden', nav !== 'trend');

          var titleMap = { menu: 'Menu', laporan: 'Laporan Keuangan', trend: 'Trend' };
          byId('pageTitle').textContent = titleMap[nav] || 'Menu';

          if (nav === 'laporan' && typeof renderLkChart === 'function') {
            renderLkChart();
          } else if (nav === 'trend' && typeof renderTrendView === 'function') {
            renderTrendView();
          }
        });
      });

      /* ============================================================
         5. PRIMARY MODE TABS, SUB-TABS, SEARCH & PAGINATION
         ============================================================ */
      document.querySelectorAll('.mode-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.mode = btn.getAttribute('data-mode');
          state.page = 1;
          state.search = '';
          byId('searchInput').value = '';
          document.querySelectorAll('.mode-tab').forEach(function (b) {
            var isActive = b.getAttribute('data-mode') === state.mode;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-selected', String(isActive));
          });
          byId('subTabs').classList.toggle('hidden', state.mode !== 'custom');
          renderTable();
        });
      });

      document.querySelectorAll('.sub-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.sub = btn.getAttribute('data-sub');
          state.page = 1;
          document.querySelectorAll('.sub-tab').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-sub') === state.sub);
          });
          renderTable();
        });
      });

      byId('searchInput').addEventListener('input', function () {
        state.search = this.value;
        state.page = 1;
        renderTable();
      });

      byId('searchClear').addEventListener('click', function () {
        state.search = '';
        state.page = 1;
        byId('searchInput').value = '';
        renderTable();
        byId('searchInput').focus();
      });

      byId('btnPrevPage').addEventListener('click', function () {
        if (state.page > 1) {
          state.page--;
          renderTable();
        }
      });

      byId('btnNextPage').addEventListener('click', function () {
        state.page++;
        renderTable();
      });

      /* ============================================================
         6 & 7. MODAL 1: PENGATURAN PAJAK & SERVICE FEE (Gear Icon Only)
         ============================================================ */
      byId('btnOpenTaxModal').addEventListener('click', function () {
        byId('inputTaxPct').value = state.taxPct;
        byId('inputServicePct').value = state.servicePct;
        openModal('taxModal');
      });

      byId('btnSaveTax').addEventListener('click', function () {
        var tax = Math.min(100, Math.max(0, Number(byId('inputTaxPct').value) || 0));
        var svc = Math.min(100, Math.max(0, Number(byId('inputServicePct').value) || 0));
        state.taxPct = tax;
        state.servicePct = svc;
        byId('displayTax').textContent = tax + '%';
        byId('displayService').textContent = svc + '%';
        closeModal('taxModal');
        showToast('Pajak (' + tax + '%) & Service Fee (' + svc + '%) diperbarui.');
      });

      /* ============================================================
         8. MODAL 2: KELOLA PREDIKAT & TAMBAH/EDIT PREDIKAT
         ============================================================ */
      var WARN_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
      var predikatFormState = { mode: 'add', editIdx: null };

      function updatePredikatPreview() {
        var raw = byId('predikatFormInput').value.trim();
        byId('predikatFormPreview').textContent = raw ? raw.toUpperCase() : 'NAMA PREDIKAT';
      }

      function clearPredikatFormError() {
        var err = byId('predikatFormError');
        err.innerHTML = '';
        err.classList.add('hidden');
        byId('predikatFormInput').classList.remove('is-invalid');
      }

      function openPredikatFormModal(mode, editIdx, initialVal) {
        predikatFormState.mode = mode;
        predikatFormState.editIdx = editIdx;
        clearPredikatFormError();

        if (mode === 'edit') {
          byId('predikatFormTitle').textContent = 'Edit Predikat';
          byId('btnPredikatFormSave').textContent = 'Simpan Perubahan';
          byId('btnPredikatFormSave').className = 'modal-btn btn-green';
          byId('predikatFormInput').value = initialVal || '';
        } else {
          byId('predikatFormTitle').textContent = 'Tambah Predikat';
          byId('btnPredikatFormSave').textContent = 'Tambah Predikat';
          byId('btnPredikatFormSave').className = 'modal-btn btn-brown';
          byId('predikatFormInput').value = initialVal || '';
        }

        updatePredikatPreview();
        openModal('predikatFormModal');
        setTimeout(function () { byId('predikatFormInput').focus(); }, 60);
      }

      byId('btnOpenPredikatModal').addEventListener('click', function () {
        byId('inputPredikatSearch').value = '';
        renderPredikatManager();
        openModal('predikatModal');
      });

      byId('inputPredikatSearch').addEventListener('input', function () {
        renderPredikatManager();
      });

      byId('btnAddPredikat').addEventListener('click', function () {
        var seed = byId('inputPredikatSearch').value.trim();
        openPredikatFormModal('add', null, seed);
      });

      byId('predikatFormInput').addEventListener('input', function () {
        clearPredikatFormError();
        updatePredikatPreview();
      });

      byId('btnPredikatFormSave').addEventListener('click', function () {
        var val = byId('predikatFormInput').value.trim().toUpperCase();
        var err = byId('predikatFormError');
        if (!val) {
          byId('predikatFormInput').classList.add('is-invalid');
          err.innerHTML = WARN_ICON_SVG + '<span>Nama predikat wajib diisi.</span>';
          err.classList.remove('hidden');
          return;
        }

        if (predikatFormState.mode === 'add') {
          if (predikatList.indexOf(val) !== -1) {
            byId('predikatFormInput').classList.add('is-invalid');
            err.innerHTML = WARN_ICON_SVG + '<span>Predikat "' + escapeHtml(val) + '" sudah ada.</span>';
            err.classList.remove('hidden');
            return;
          }
          predikatList.push(val);
          byId('inputPredikatSearch').value = '';
          renderPredikatManager();
          syncAllPredikatDropdowns();
          closeModal('predikatFormModal');
          showToast('Predikat "' + val + '" ditambahkan.');
        } else {
          var idx = predikatFormState.editIdx;
          var oldName = predikatList[idx];
          if (val !== oldName && predikatList.indexOf(val) !== -1) {
            byId('predikatFormInput').classList.add('is-invalid');
            err.innerHTML = WARN_ICON_SVG + '<span>Predikat "' + escapeHtml(val) + '" sudah ada.</span>';
            err.classList.remove('hidden');
            return;
          }
          predikatList[idx] = val;
          Object.keys(dataStore).forEach(function (k) {
            dataStore[k].forEach(function (item) {
              if (item.predikat === oldName) item.predikat = val;
            });
          });
          if (state.filterPredikat === oldName) state.filterPredikat = val;
          renderPredikatManager();
          syncAllPredikatDropdowns();
          renderTable();
          closeModal('predikatFormModal');
          showToast('Predikat diubah menjadi "' + val + '".');
        }
      });

      byId('predikatManagerList').addEventListener('click', function (e) {
        var editBtn = e.target.closest('[data-edit-pred]');
        var delBtn = e.target.closest('[data-del-pred]');

        if (editBtn) {
          var idx = Number(editBtn.getAttribute('data-edit-pred'));
          openPredikatFormModal('edit', idx, predikatList[idx]);
        }

        if (delBtn) {
          var dIdx = Number(delBtn.getAttribute('data-del-pred'));
          var targetName = predikatList[dIdx];
          openConfirmDelete('predikat', dIdx, null, targetName);
        }
      });

      /* ============================================================
         9. MODAL 3: FILTER (with max > min price validation)
         ============================================================ */
      function clearFilterPriceError() {
        var errEl = byId('filterPriceError');
        errEl.textContent = '';
        errEl.classList.add('hidden');
        byId('filterMinPrice').classList.remove('is-invalid');
        byId('filterMaxPrice').classList.remove('is-invalid');
      }

      byId('filterMinPrice').addEventListener('input', clearFilterPriceError);
      byId('filterMaxPrice').addEventListener('input', clearFilterPriceError);

      byId('btnOpenFilterModal').addEventListener('click', function () {
        byId('filterModalTitle').textContent = state.mode === 'paket' ? 'Filter Pizza Paket' : 'Filter Custom Pizza';
        populatePredikatSelect(byId('filterPredikatSelect'), state.filterPredikat, true);
        byId('filterMinPrice').value = state.filterMin !== null ? state.filterMin : '';
        byId('filterMaxPrice').value = state.filterMax !== null ? state.filterMax : '';
        clearFilterPriceError();
        openModal('filterModal');
      });

      byId('btnResetFilter').addEventListener('click', function () {
        state.filterPredikat = '';
        state.filterMin = null;
        state.filterMax = null;
        state.page = 1;
        byId('filterMinPrice').value = '';
        byId('filterMaxPrice').value = '';
        clearFilterPriceError();
        closeModal('filterModal');
        renderTable();
        showToast('Filter direset.');
      });

      byId('btnApplyFilter').addEventListener('click', function () {
        var minStr = byId('filterMinPrice').value.trim();
        var maxStr = byId('filterMaxPrice').value.trim();
        var minNum = minStr !== '' ? Number(minStr) : null;
        var maxNum = maxStr !== '' ? Number(maxStr) : null;
        var errEl = byId('filterPriceError');

        clearFilterPriceError();

        if ((minNum !== null && minNum < 0) || (maxNum !== null && maxNum < 0)) {
          errEl.textContent = 'Harga tidak boleh bernilai negatif.';
          errEl.classList.remove('hidden');
          if (minNum !== null && minNum < 0) byId('filterMinPrice').classList.add('is-invalid');
          if (maxNum !== null && maxNum < 0) byId('filterMaxPrice').classList.add('is-invalid');
          return;
        }

        if (minNum !== null && maxNum !== null && maxNum <= minNum) {
          errEl.textContent = 'Harga maksimum harus lebih besar dari harga minimum.';
          errEl.classList.remove('hidden');
          byId('filterMinPrice').classList.add('is-invalid');
          byId('filterMaxPrice').classList.add('is-invalid');
          return;
        }

        state.filterPredikat = byId('filterPredikatSelect').value;
        state.filterMin = minNum;
        state.filterMax = maxNum;
        state.page = 1;
        closeModal('filterModal');
        renderTable();
      });

      /* ============================================================
         10. MODAL 4 & 5: PIZZA PAKET (ADD / DETAIL / EDIT / DELETE)
         ============================================================ */
      function setPaketError(fieldId, errorId, msg) {
        var field = byId(fieldId);
        var err = byId(errorId);
        if (msg) {
          if (field) field.classList.add('is-invalid');
          if (err) {
            err.innerHTML = WARN_ICON_SVG + '<span>' + escapeHtml(msg) + '</span>';
            err.classList.remove('hidden');
          }
        } else {
          if (field) field.classList.remove('is-invalid');
          if (err) {
            err.innerHTML = '';
            err.classList.add('hidden');
          }
        }
      }

      function clearAllPaketErrors() {
        setPaketError('paketPhotoPreview', 'paketPhotoError', '');
        setPaketError('paketName', 'paketNameError', '');
        setPaketError('paketDesc', 'paketDescError', '');
        setPaketError('paketPrice', 'paketPriceError', '');
        setPaketError('paketKcal', 'paketKcalError', '');
      }

      function setPaketFormDisabled(disabled) {
        byId('paketName').disabled = disabled;
        byId('paketDesc').disabled = disabled;
        byId('paketPrice').disabled = disabled;
        byId('paketKcal').disabled = disabled;
        byId('paketPredikat').disabled = disabled;
        byId('btnPaketUpload').disabled = disabled;
      }

      function updatePaketPhotoBox(photoUrl) {
        byId('paketPhotoPreview').innerHTML = photoUrl
          ? '<img src="' + escapeHtml(photoUrl) + '" alt="Preview" />'
          : renderPlaceholderIcon();
      }

      byId('btnPaketUpload').addEventListener('click', function () {
        byId('paketPhotoInput').click();
      });

      byId('paketPhotoInput').addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          state.paketTempPhoto = ev.target.result;
          updatePaketPhotoBox(state.paketTempPhoto);
          byId('paketPhotoHint').textContent = file.name + ' · Siap disimpan';
          setPaketError('paketPhotoPreview', 'paketPhotoError', '');
        };
        reader.readAsDataURL(file);
      });

      byId('paketName').addEventListener('input', function () { setPaketError('paketName', 'paketNameError', ''); });
      byId('paketDesc').addEventListener('input', function () { setPaketError('paketDesc', 'paketDescError', ''); });
      byId('paketPrice').addEventListener('input', function () { setPaketError('paketPrice', 'paketPriceError', ''); });
      byId('paketKcal').addEventListener('input', function () { setPaketError('paketKcal', 'paketKcalError', ''); });

      function openPaketAdd() {
        state.paketMode = 'add';
        state.paketEditId = null;
        state.paketTempPhoto = '';
        clearAllPaketErrors();
        byId('paketModalTitle').textContent = 'Tambah Menu';
        byId('paketUploadLabel').textContent = 'Unggah Foto';
        byId('paketPhotoHint').textContent = 'Format JPG atau PNG, maks. 2 MB';
        updatePaketPhotoBox('');
        byId('paketName').value = '';
        byId('paketDesc').value = '';
        byId('paketPrice').value = '';
        byId('paketKcal').value = '';
        populatePredikatSelect(byId('paketPredikat'), '', false);
        setPaketFormDisabled(false);

        byId('btnPaketDelete').classList.add('hidden');
        byId('btnPaketEditToggle').classList.add('hidden');
        byId('btnPaketCancel').classList.remove('hidden');
        var saveBtn = byId('btnPaketSave');
        saveBtn.textContent = 'Simpan';
        saveBtn.className = 'modal-btn btn-green';
        saveBtn.classList.remove('hidden');
        openModal('paketModal');
      }

      function openPaketDetail(id) {
        var item = dataStore.paket.find(function (x) { return x.id === id; });
        if (!item) return;
        state.paketMode = 'view';
        state.paketEditId = id;
        state.paketTempPhoto = item.photo || '';
        clearAllPaketErrors();
        byId('paketModalTitle').textContent = 'Detail Menu';
        byId('paketUploadLabel').textContent = 'Ubah Foto';
        byId('paketPhotoHint').textContent = item.name.toLowerCase().replace(/\s+/g, '-') + '.jpg · Format JPG atau PNG';
        updatePaketPhotoBox(state.paketTempPhoto);
        byId('paketName').value = item.name;
        byId('paketDesc').value = item.desc || '';
        byId('paketPrice').value = item.price;
        byId('paketKcal').value = item.kcal || 0;
        populatePredikatSelect(byId('paketPredikat'), item.predikat, false);
        setPaketFormDisabled(true);

        byId('btnPaketDelete').classList.remove('hidden');
        byId('btnPaketEditToggle').classList.remove('hidden');
        byId('btnPaketCancel').classList.add('hidden');
        byId('btnPaketSave').classList.add('hidden');
        openModal('paketModal');
      }

      byId('btnPaketEditToggle').addEventListener('click', function () {
        state.paketMode = 'edit';
        clearAllPaketErrors();
        byId('paketModalTitle').textContent = 'Edit Menu Pizza Paket';
        setPaketFormDisabled(false);
        byId('btnPaketDelete').classList.add('hidden');
        byId('btnPaketEditToggle').classList.add('hidden');
        byId('btnPaketCancel').classList.remove('hidden');
        var saveBtn = byId('btnPaketSave');
        saveBtn.textContent = 'Simpan Perubahan';
        saveBtn.className = 'modal-btn btn-green';
        saveBtn.classList.remove('hidden');
      });

      byId('btnPaketSave').addEventListener('click', function () {
        var name = byId('paketName').value.trim();
        var desc = byId('paketDesc').value.trim();
        var priceRaw = byId('paketPrice').value.trim();
        var kcalRaw = byId('paketKcal').value.trim();
        var priceNum = Number(priceRaw);
        var kcalNum = Number(kcalRaw);
        var hasError = false;

        clearAllPaketErrors();

        if (state.paketMode === 'add' && !state.paketTempPhoto) {
          setPaketError('paketPhotoPreview', 'paketPhotoError', 'Foto menu wajib diunggah.');
          hasError = true;
        }
        if (!name) {
          setPaketError('paketName', 'paketNameError', 'Nama menu wajib diisi.');
          hasError = true;
        }
        if (!desc) {
          setPaketError('paketDesc', 'paketDescError', 'Deskripsi wajib diisi.');
          hasError = true;
        }
        if (priceRaw === '' || isNaN(priceNum) || priceNum <= 0) {
          setPaketError('paketPrice', 'paketPriceError', 'Harga harus lebih dari Rp0.');
          hasError = true;
        }
        if (kcalRaw === '' || isNaN(kcalNum) || kcalNum <= 0) {
          setPaketError('paketKcal', 'paketKcalError', 'Kalori wajib diisi.');
          hasError = true;
        }

        if (hasError) return;

        var payload = {
          name: name,
          desc: desc,
          price: Math.max(0, priceNum),
          kcal: Math.max(0, kcalNum),
          predikat: byId('paketPredikat').value,
          photo: state.paketTempPhoto
        };
        if (state.paketMode === 'add') {
          var nextId = dataStore.paket.reduce(function (m, i) { return Math.max(m, i.id); }, 0) + 1;
          dataStore.paket.push({
            id: nextId,
            name: payload.name,
            desc: payload.desc,
            price: payload.price,
            kcal: payload.kcal,
            predikat: payload.predikat,
            tint: '#8B5E3C',
            photo: payload.photo
          });
          showToast('Menu "' + name + '" ditambahkan.');
        } else {
          var item = dataStore.paket.find(function (x) { return x.id === state.paketEditId; });
          if (item) {
            item.name = payload.name;
            item.desc = payload.desc;
            item.price = payload.price;
            item.kcal = payload.kcal;
            item.predikat = payload.predikat;
            item.photo = payload.photo;
          }
          showToast('Menu "' + name + '" diperbarui.');
        }
        closeModal('paketModal');
        renderTable();
      });

      byId('btnPaketDelete').addEventListener('click', function () {
        var item = dataStore.paket.find(function (x) { return x.id === state.paketEditId; });
        if (!item) return;
        openConfirmDelete('paket', item.id, 'paket', item.name);
      });

      /* ============================================================
         11. MODAL 6 & 7: CUSTOM PIZZA (ADD / DETAIL / EDIT / DELETE)
         ============================================================ */
      function setCustomFormDisabled(disabled) {
        byId('customName').disabled = disabled;
        byId('customPredikat').disabled = disabled;
        byId('customPrice').disabled = disabled;
        byId('customKcal').disabled = disabled;
        byId('customDesc').disabled = disabled;
        byId('btnCustomUpload').disabled = disabled;
      }

      function updateCustomPhotoBox(photoUrl) {
        byId('customPhotoPreview').innerHTML = photoUrl
          ? '<img src="' + escapeHtml(photoUrl) + '" alt="Preview" />'
          : renderPlaceholderIcon();
      }

      byId('btnCustomUpload').addEventListener('click', function () {
        byId('customPhotoInput').click();
      });

      byId('customPhotoInput').addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          state.customTempPhoto = ev.target.result;
          updateCustomPhotoBox(state.customTempPhoto);
          byId('customPhotoHint').textContent = file.name + ' · Siap disimpan';
        };
        reader.readAsDataURL(file);
      });

      function openCustomAdd() {
        state.customMode = 'add';
        state.customEditId = null;
        state.customEditCat = state.sub;
        state.customTempPhoto = '';
        byId('customModalTitle').textContent = 'Tambah Opsi Custom Pizza';
        byId('customCategoryGroup').classList.remove('hidden');
        byId('customCategorySelect').value = state.sub;
        byId('customUploadLabel').textContent = 'Unggah Foto';
        byId('customPhotoHint').textContent = 'Format JPG atau PNG, maks. 2 MB';
        updateCustomPhotoBox('');
        byId('customName').value = '';
        byId('customPrice').value = '';
        byId('customKcal').value = '';
        byId('customDesc').value = '';
        populatePredikatSelect(byId('customPredikat'), '', false);
        setCustomFormDisabled(false);

        byId('btnCustomDelete').classList.add('hidden');
        byId('btnCustomEditToggle').classList.add('hidden');
        byId('btnCustomCancel').classList.remove('hidden');
        byId('btnCustomSave').classList.remove('hidden');
        openModal('customModal');
      }

      function openCustomDetail(id) {
        var catKey = state.sub;
        var item = dataStore[catKey].find(function (x) { return x.id === id; });
        if (!item) return;
        state.customMode = 'view';
        state.customEditId = id;
        state.customEditCat = catKey;
        state.customTempPhoto = item.photo || '';
        byId('customModalTitle').textContent = 'Detail Opsi Custom Pizza';
        byId('customCategoryGroup').classList.add('hidden');
        byId('customUploadLabel').textContent = 'Ubah Foto';
        byId('customPhotoHint').textContent = item.name.toLowerCase().replace(/\s+/g, '-') + '.jpg · Format JPG atau PNG';
        updateCustomPhotoBox(state.customTempPhoto);
        byId('customName').value = item.name;
        byId('customPrice').value = item.price;
        byId('customKcal').value = item.kcal || 0;
        byId('customDesc').value = item.desc || '';
        populatePredikatSelect(byId('customPredikat'), item.predikat, false);
        setCustomFormDisabled(true);

        byId('btnCustomDelete').classList.remove('hidden');
        byId('btnCustomEditToggle').classList.remove('hidden');
        byId('btnCustomCancel').classList.add('hidden');
        byId('btnCustomSave').classList.add('hidden');
        openModal('customModal');
      }

      byId('btnCustomEditToggle').addEventListener('click', function () {
        state.customMode = 'edit';
        setCustomFormDisabled(false);
        byId('btnCustomEditToggle').classList.add('hidden');
        byId('btnCustomCancel').classList.remove('hidden');
        byId('btnCustomSave').classList.remove('hidden');
      });

      byId('btnCustomSave').addEventListener('click', function () {
        var name = byId('customName').value.trim();
        if (!name) {
          showToast('Nama opsi tidak boleh kosong.');
          return;
        }
        var targetCat = state.customMode === 'add' ? byId('customCategorySelect').value : state.customEditCat;
        if (state.customMode === 'add') {
          var nextId = dataStore[targetCat].reduce(function (m, i) { return Math.max(m, i.id); }, 0) + 1;
          dataStore[targetCat].push({
            id: nextId,
            name: name,
            desc: byId('customDesc').value.trim(),
            price: Math.max(0, Number(byId('customPrice').value) || 0),
            kcal: Math.max(0, Number(byId('customKcal').value) || 0),
            predikat: byId('customPredikat').value,
            tint: '#8B5E3C',
            photo: state.customTempPhoto
          });
          showToast('Opsi "' + name + '" ditambahkan ke ' + CATEGORY_META[targetCat].label + '.');
        } else {
          var item = dataStore[targetCat].find(function (x) { return x.id === state.customEditId; });
          if (item) {
            item.name = name;
            item.desc = byId('customDesc').value.trim();
            item.price = Math.max(0, Number(byId('customPrice').value) || 0);
            item.kcal = Math.max(0, Number(byId('customKcal').value) || 0);
            item.predikat = byId('customPredikat').value;
            item.photo = state.customTempPhoto;
          }
          showToast('Opsi "' + name + '" diperbarui.');
        }
        closeModal('customModal');
        renderTable();
      });

      byId('btnCustomDelete').addEventListener('click', function () {
        var list = dataStore[state.customEditCat];
        var item = list.find(function (x) { return x.id === state.customEditId; });
        if (!item) return;
        openConfirmDelete('custom', item.id, state.customEditCat, item.name);
      });

      /* ============================================================
         11B. MODAL 8: KONFIRMASI HAPUS (Predikat / Paket / Custom)
         ============================================================ */
      function openConfirmDelete(type, id, cat, name) {
        state.pendingDelete = { type: type, id: id, cat: cat, name: name };
        var labelMap = {
          predikat: 'predikat',
          paket: 'menu',
          custom: 'opsi'
        };
        byId('confirmDeleteMessage').textContent = 'Hapus ' + (labelMap[type] || 'item') + ' "' + name + '"?';
        openModal('confirmDeleteModal');
      }

      byId('btnConfirmDelete').addEventListener('click', function () {
        var pd = state.pendingDelete;
        if (!pd) return;

        if (pd.type === 'predikat') {
          var removed = predikatList.splice(pd.id, 1)[0];
          Object.keys(dataStore).forEach(function (k) {
            dataStore[k].forEach(function (item) {
              if (item.predikat === removed) item.predikat = '';
            });
          });
          if (state.filterPredikat === removed) state.filterPredikat = '';
          renderPredikatManager();
          syncAllPredikatDropdowns();
          renderTable();
          showToast('Predikat "' + removed + '" dihapus.');
        } else if (pd.type === 'paket') {
          var pIdx = dataStore.paket.findIndex(function (x) { return x.id === pd.id; });
          if (pIdx !== -1) {
            var pRemoved = dataStore.paket.splice(pIdx, 1)[0];
            showToast('Menu "' + pRemoved.name + '" dihapus.');
          }
          closeModal('paketModal');
          renderTable();
        } else if (pd.type === 'custom') {
          var list = dataStore[pd.cat];
          var cIdx = list.findIndex(function (x) { return x.id === pd.id; });
          if (cIdx !== -1) {
            var cRemoved = list.splice(cIdx, 1)[0];
            showToast('Opsi "' + cRemoved.name + '" dihapus.');
          }
          closeModal('customModal');
          renderTable();
        }

        state.pendingDelete = null;
        closeModal('confirmDeleteModal');
      });

      /* ============================================================
         12. ADD BUTTON & TABLE DETAIL DELEGATION
         ============================================================ */
      byId('btnOpenAddModal').addEventListener('click', function () {
        if (state.mode === 'paket') {
          openPaketAdd();
        } else {
          openCustomAdd();
        }
      });

      byId('tableBody').addEventListener('click', function (e) {
        var btn = e.target.closest('[data-detail-id]');
        if (!btn) return;
        var id = Number(btn.getAttribute('data-detail-id'));
        if (state.mode === 'paket') {
          openPaketDetail(id);
        } else {
          openCustomDetail(id);
        }
      });

      // Initial render
      renderTable();

      /* ============================================================
         13. LAPORAN KEUANGAN (KPIs, Chart, DTP, Validation, Tooltip)
         ============================================================ */
      var MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      var MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

      var lkDatasets = {
        mingguan: {
          sales: '342 Order',
          salesBadge: '+26 order vs minggu lalu',
          profit: 'Rp28.500.000',
          profitBadge: '+12,5% vs minggu lalu',
          legendPrimary: 'Mingguan (Sen–Min)',
          legendPrimaryCompare: '16–22 Nov 2026',
          legendCompare: '09–15 Nov 2026',
          yMin: 2, yMax: 6, yStep: 1,
          labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
          tooltipLabels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
          xTicks: [0, 1, 2, 3, 4, 5, 6],
          primary: [3.0, 3.5, 3.2, 4.1, 4.8, 5.8, 5.4],
          compare: [2.6, 3.0, 2.8, 3.6, 4.2, 4.9, 4.7]
        },
        bulanan: {
          sales: '1.380 Order',
          salesBadge: '+114 order vs bulan lalu',
          profit: 'Rp112.400.000',
          profitBadge: '+9,8% vs bulan lalu',
          legendPrimary: 'Bulanan (November 2026)',
          legendPrimaryCompare: 'November 2026',
          legendCompare: 'Oktober 2026',
          yMin: 0, yMax: 6, yStep: 2,
          labels: Array.from({ length: 30 }, function (_, i) { return (i + 1) + ' Nov'; }),
          tooltipLabels: Array.from({ length: 30 }, function (_, i) { return (i + 1) + ' Nov 2026'; }),
          xTicks: [0, 4, 9, 14, 19, 24, 29],
          primary: [1.9, 2.3, 2.0, 2.5, 3.1, 4.0, 3.8, 2.6, 2.9, 2.7, 3.3, 3.9, 4.8, 4.4, 3.0, 3.3, 3.1, 3.7, 4.3, 5.4, 5.1, 3.5, 3.8, 3.6, 4.2, 5.0, 6.0, 5.7, 4.6, 5.2],
          compare: [1.6, 2.0, 1.8, 2.1, 2.7, 3.4, 3.2, 2.2, 2.5, 2.3, 2.9, 3.4, 4.1, 3.8, 2.6, 2.8, 2.7, 3.2, 3.8, 4.7, 4.4, 3.0, 3.3, 3.1, 3.7, 4.3, 5.2, 4.9, 4.0, 4.5]
        },
        tahunan: {
          sales: '16.420 Order',
          salesBadge: '+1.480 order vs tahun lalu',
          profit: 'Rp1.348.000.000',
          profitBadge: '+15,2% vs tahun lalu',
          legendPrimary: 'Tahunan (2026)',
          legendPrimaryCompare: '2026',
          legendCompare: '2025',
          yMin: 0, yMax: 200, yStep: 50,
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
          tooltipLabels: MONTHS_LONG.map(function (m) { return m + ' 2026'; }),
          xTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          primary: [48, 60, 70, 84, 96, 114, 108, 126, 138, 152, 164, 178],
          compare: [40, 52, 60, 72, 83, 98, 94, 110, 121, 132, 143, 156]
        },
        kustom: {
          sales: '685 Order',
          salesBadge: '+52 order vs rentang sebelumnya',
          profit: 'Rp56.200.000',
          profitBadge: '+10,4% vs rentang sebelumnya',
          legendPrimary: 'Rentang Kustom (01–14 Nov)',
          legendPrimaryCompare: '01–14 Nov 2026',
          legendCompare: '18–31 Okt 2026',
          yMin: 2, yMax: 6, yStep: 1,
          labels: ['01 Nov', '03 Nov', '05 Nov', '07 Nov', '09 Nov', '11 Nov', '13 Nov'],
          tooltipLabels: ['01 Nov', '03 Nov', '05 Nov', '07 Nov', '09 Nov', '11 Nov', '13 Nov'],
          xTicks: [0, 1, 2, 3, 4, 5, 6],
          primary: [2.9, 3.4, 3.1, 4.2, 4.6, 5.1, 5.4],
          compare: [2.4, 2.8, 2.7, 3.5, 3.9, 4.4, 4.65]
        }
      };

      var lkState = {
        period: 'mingguan',
        compare: false,
        startDate: new Date(2026, 10, 1), // 01 Nov 2026
        endDate: new Date(2026, 10, 14),  // 14 Nov 2026
        validStart: new Date(2026, 10, 1),
        validEnd: new Date(2026, 10, 14),
        dtpTarget: null, // 'start' | 'end'
        dtpViewYear: 2026,
        dtpViewMonth: 10,
        dtpTempDate: new Date(2026, 10, 1),
        hoverIndex: null
      };

      function pad2(n) { return n < 10 ? '0' + n : String(n); }
      function fmtMMDDYYYY(d) { return pad2(d.getMonth() + 1) + '/' + pad2(d.getDate()) + '/' + d.getFullYear(); }
      function fmtDDMMMYYYY(d) { return pad2(d.getDate()) + ' ' + MONTHS_SHORT[d.getMonth()] + ' ' + d.getFullYear(); }
      function fmtDDMMM(d) { return pad2(d.getDate()) + ' ' + MONTHS_SHORT[d.getMonth()]; }
      function fmtJutaFull(val) { return 'Rp' + Math.round(val * 1000000).toLocaleString('id-ID'); }
      function fmtYAxis(val) { return val === 0 ? 'Rp0' : ('Rp' + val + ' jt'); }

      function buildCustomLkDataset(startDate, endDate) {
        var s = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        var e = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        var dayCount = Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000) + 1);

        // Generate daily series first so totals & buckets stay deterministic
        var daily = [];
        var totalProfit = 0;
        for (var i = 0; i < dayCount; i++) {
          var d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + i);
          var dow = d.getDay(); // 0=Sun..6=Sat
          var weekendBonus = (dow === 0 || dow === 6) ? 1.15 : (dow === 5 ? 0.65 : 0);
          var seed = Math.sin(d.getFullYear() * 13 + d.getMonth() * 31 + d.getDate() * 7) * 0.45;
          var pVal = Math.max(1.5, Math.round((3.4 + weekendBonus + seed) * 10) / 10);
          var cVal = Math.max(1.2, Math.round((pVal * 0.86) * 10) / 10);
          daily.push({ date: d, primary: pVal, compare: cVal });
          totalProfit += pVal;
        }

        // Auto-aggregate based on range length so the chart stays clean & readable
        var labels = [];
        var tooltipLabels = [];
        var primary = [];
        var compare = [];

        if (dayCount <= 31) {
          // Daily view (<= 1 month)
          for (var a = 0; a < daily.length; a++) {
            labels.push(fmtDDMMM(daily[a].date));
            tooltipLabels.push(fmtDDMMMYYYY(daily[a].date));
            primary.push(daily[a].primary);
            compare.push(daily[a].compare);
          }
        } else if (dayCount <= 120) {
          // Weekly buckets (32 - 120 days)
          for (var w = 0; w < daily.length; w += 7) {
            var slice = daily.slice(w, w + 7);
            var pSum = 0, cSum = 0;
            for (var sw = 0; sw < slice.length; sw++) {
              pSum += slice[sw].primary;
              cSum += slice[sw].compare;
            }
            var wStart = slice[0].date;
            var wEnd = slice[slice.length - 1].date;
            labels.push(fmtDDMMM(wStart));
            tooltipLabels.push(fmtDDMMM(wStart) + '–' + fmtDDMMMYYYY(wEnd));
            primary.push(Math.round(pSum * 10) / 10);
            compare.push(Math.round(cSum * 10) / 10);
          }
        } else {
          // Monthly buckets (> 120 days)
          var bucketMap = {};
          var bucketOrder = [];
          for (var m = 0; m < daily.length; m++) {
            var item = daily[m];
            var key = item.date.getFullYear() + '-' + pad2(item.date.getMonth() + 1);
            if (!bucketMap[key]) {
              bucketMap[key] = {
                year: item.date.getFullYear(),
                month: item.date.getMonth(),
                pSum: 0,
                cSum: 0
              };
              bucketOrder.push(key);
            }
            bucketMap[key].pSum += item.primary;
            bucketMap[key].cSum += item.compare;
          }
          for (var b = 0; b < bucketOrder.length; b++) {
            var bk = bucketMap[bucketOrder[b]];
            var yrShort = String(bk.year).slice(-2);
            labels.push(MONTHS_SHORT[bk.month] + ' ' + yrShort);
            tooltipLabels.push(MONTHS_LONG[bk.month] + ' ' + bk.year);
            primary.push(Math.round(bk.pSum));
            compare.push(Math.round(bk.cSum));
          }
        }

        var nPts = primary.length;
        var xTicks = [];
        if (nPts <= 12) {
          for (var t = 0; t < nPts; t++) xTicks.push(t);
        } else {
          var targetTicks = 7;
          for (var k = 0; k < targetTicks; k++) {
            var idx = Math.round((k * (nPts - 1)) / (targetTicks - 1));
            if (xTicks.indexOf(idx) === -1) xTicks.push(idx);
          }
        }

        // Compute clean Y-axis bounds & step
        var minVal = Math.min.apply(null, primary.concat(compare));
        var maxVal = Math.max.apply(null, primary.concat(compare));
        var yMin = 0;
        var yMax = 6;
        var yStep = 1;
        if (dayCount <= 31) {
          yMin = Math.max(0, Math.floor(minVal) - 1);
          yMax = Math.ceil(maxVal) + 1;
          yStep = Math.max(1, Math.ceil((yMax - yMin) / 4));
        } else {
          var rawStep = Math.max(1, (maxVal - 0) / 4);
          var mag = Math.pow(10, Math.floor(Math.log(rawStep) / Math.LN10));
          var norm = rawStep / mag;
          yStep = norm <= 1 ? mag : (norm <= 2 ? 2 * mag : (norm <= 5 ? 5 * mag : 10 * mag));
          yMin = 0;
          yMax = Math.ceil(maxVal / yStep) * yStep;
        }

        var totalOrders = Math.round(totalProfit * 12.2);

        lkDatasets.kustom = {
          sales: totalOrders.toLocaleString('id-ID') + ' Order',
          salesBadge: '+12% vs rentang sebelumnya',
          profit: fmtJutaFull(totalProfit),
          profitBadge: '+10,4% vs rentang sebelumnya',
          legendPrimary: 'Rentang Kustom (' + fmtDDMMM(s) + '–' + fmtDDMMM(e) + ')',
          legendPrimaryCompare: fmtDDMMM(s) + '–' + fmtDDMMM(e),
          legendCompare: '',
          yMin: yMin,
          yMax: yMax,
          yStep: yStep,
          labels: labels,
          tooltipLabels: tooltipLabels,
          xTicks: xTicks,
          primary: primary,
          compare: compare
        };
      }

      function updateLkLegend() {
        var ds = lkDatasets[lkState.period];
        var primaryLabel = ds.legendPrimary;
        var compareLabel = ds.legendCompare;

        if (lkState.period === 'kustom') {
          var s = lkState.validStart;
          var e = lkState.validEnd;
          var spanMs = e.getTime() - s.getTime();
          var prevEnd = new Date(s.getTime() - 86400000);
          var prevStart = new Date(prevEnd.getTime() - spanMs);
          if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
            primaryLabel = 'Rentang Kustom (' + pad2(s.getDate()) + '–' + pad2(e.getDate()) + ' ' + MONTHS_SHORT[e.getMonth()] + ')';
            compareLabel = pad2(prevStart.getDate()) + ' ' + MONTHS_SHORT[prevStart.getMonth()] + '–' + pad2(prevEnd.getDate()) + ' ' + MONTHS_SHORT[prevEnd.getMonth()] + ' ' + prevEnd.getFullYear();
          } else {
            primaryLabel = 'Rentang Kustom (' + fmtDDMMM(s) + '–' + fmtDDMMM(e) + ')';
            compareLabel = fmtDDMMM(prevStart) + '–' + fmtDDMMM(prevEnd) + ' ' + prevEnd.getFullYear();
          }
        } else if (lkState.compare) {
          primaryLabel = ds.legendPrimaryCompare;
        }

        byId('lkLegendPrimary').textContent = 'Periode Utama: ' + primaryLabel;
        byId('lkLegendCompare').textContent = 'Periode Pembanding: ' + compareLabel;
        byId('lkLegendCompareWrap').classList.toggle('hidden', !lkState.compare);
      }

      function getTodayMidnight() {
        var now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
      }

      var lkChartDims = { W: 900, H: 310, padL: 68, padR: 28, padT: 32, padB: 40 };

      function renderLkChart() {
        if (lkState.period === 'kustom') {
          buildCustomLkDataset(lkState.validStart, lkState.validEnd);
        }
        var ds = lkDatasets[lkState.period];
        byId('lkSalesValue').textContent = ds.sales;
        byId('lkSalesBadge').textContent = ds.salesBadge;
        byId('lkProfitValue').textContent = ds.profit;
        byId('lkProfitBadge').textContent = ds.profitBadge;
        updateLkLegend();

        var wrap = byId('lkChartWrap');
        var svg = byId('lkChartSvg');
        var actualW = Math.max(320, Math.round(wrap.clientWidth || 900));
        var actualH = 310;
        var padL = 68, padR = 28, padT = 32, padB = 40;
        var plotW = actualW - padL - padR;
        var plotH = actualH - padT - padB;
        var n = ds.primary.length;

        lkChartDims = { W: actualW, H: actualH, padL: padL, padR: padR, padT: padT, padB: padB };
        svg.setAttribute('width', actualW);
        svg.setAttribute('height', actualH);
        svg.setAttribute('viewBox', '0 0 ' + actualW + ' ' + actualH);
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

        function getX(i) {
          return n <= 1 ? (padL + plotW / 2) : (padL + (i / (n - 1)) * plotW);
        }
        function getY(val) {
          var ratio = (val - ds.yMin) / (ds.yMax - ds.yMin);
          return padT + plotH - ratio * plotH;
        }

        var parts = [];
        parts.push(
          '<defs>' +
          '<linearGradient id="lkAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#8B5E3C" stop-opacity="0.16"/>' +
          '<stop offset="100%" stop-color="#8B5E3C" stop-opacity="0.01"/>' +
          '</linearGradient>' +
          '</defs>'
        );

        // Label "Keuntungan" at top-left above Y-axis
        parts.push('<text x="' + (padL - 4) + '" y="16" font-size="11.5" font-weight="600" fill="#6E5F52">Keuntungan</text>');

        // Horizontal dashed gridlines & Y-axis labels
        for (var yVal = ds.yMin; yVal <= ds.yMax + 0.001; yVal += ds.yStep) {
          var yPos = getY(yVal);
          parts.push('<line x1="' + padL + '" y1="' + yPos + '" x2="' + (actualW - padR) + '" y2="' + yPos + '" stroke="#DFD6CB" stroke-width="1" stroke-dasharray="4 4"/>');
          parts.push('<text x="' + (padL - 10) + '" y="' + (yPos + 4) + '" text-anchor="end" font-size="11.5" fill="#6E5F52">' + fmtYAxis(Math.round(yVal)) + '</text>');
        }

        // Baseline
        var baseY = padT + plotH;
        parts.push('<line x1="' + padL + '" y1="' + baseY + '" x2="' + (actualW - padR) + '" y2="' + baseY + '" stroke="#D5CBBF" stroke-width="1.2"/>');

        // X-axis tick labels (skip intermediate ticks on narrow viewports so labels never overlap)
        var maxLabels = Math.max(3, Math.floor(plotW / 68));
        var tickStep = ds.xTicks.length > maxLabels ? Math.ceil(ds.xTicks.length / maxLabels) : 1;
        ds.xTicks.forEach(function (idx, pos) {
          if (pos % tickStep !== 0 && pos !== ds.xTicks.length - 1) return;
          parts.push('<text x="' + getX(idx) + '" y="' + (actualH - 12) + '" text-anchor="middle" font-size="11.5" fill="#6E5F52">' + escapeHtml(ds.labels[idx]) + '</text>');
        });

        // Area fill beneath primary series
        var primaryPts = ds.primary.map(function (v, i) { return getX(i) + ',' + getY(v); });
        var areaPath = 'M ' + getX(0) + ',' + baseY + ' L ' + primaryPts.join(' L ') + ' L ' + getX(n - 1) + ',' + baseY + ' Z';
        parts.push('<path d="' + areaPath + '" fill="url(#lkAreaGrad)"/>');

        // Comparison series (dashed)
        if (lkState.compare) {
          var comparePts = ds.compare.map(function (v, i) { return getX(i) + ',' + getY(v); });
          parts.push('<polyline points="' + comparePts.join(' ') + '" fill="none" stroke="#6B6056" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"/>');
        }

        // Primary series (solid)
        parts.push('<polyline points="' + primaryPts.join(' ') + '" fill="none" stroke="#8B5E3C" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');

        // Soft vertical green hover guideline
        if (lkState.hoverIndex !== null && lkState.hoverIndex >= 0 && lkState.hoverIndex < n) {
          var hx = getX(lkState.hoverIndex);
          parts.push('<line x1="' + hx + '" y1="' + padT + '" x2="' + hx + '" y2="' + baseY + '" stroke="#505F47" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>');
        }
        // Nodes (slightly smaller radius when there are many points)
        var baseR = n > 20 ? 3 : 4;
        if (lkState.compare) {
          ds.compare.forEach(function (v, i) {
            var isH = lkState.hoverIndex === i;
            var r = isH ? 6 : baseR;
            parts.push('<circle cx="' + getX(i) + '" cy="' + getY(v) + '" r="' + r + '" fill="#FFFFFF" stroke="' + (isH ? '#505F47' : '#6B6056') + '" stroke-width="' + (isH ? 2.5 : 1.8) + '"/>');
          });
        }

        ds.primary.forEach(function (v, i) {
          var isH = lkState.hoverIndex === i;
          if (isH) {
            parts.push('<circle cx="' + getX(i) + '" cy="' + getY(v) + '" r="9" fill="#505F47" opacity="0.18"/>');
          }
          var r = isH ? 5.5 : baseR;
          parts.push('<circle cx="' + getX(i) + '" cy="' + getY(v) + '" r="' + r + '" fill="#3E2F23" stroke="#FFFFFF" stroke-width="1.8"/>');
        });

        // Invisible hover columns for smooth tooltip tracking
        var colW = n <= 1 ? plotW : (plotW / (n - 1));
        for (var j = 0; j < n; j++) {
          var rx = Math.max(padL, getX(j) - colW / 2);
          var rw = (j === 0 || j === n - 1) ? colW / 2 : colW;
          parts.push('<rect class="lk-hit-col" data-lk-idx="' + j + '" x="' + rx + '" y="' + padT + '" width="' + rw + '" height="' + plotH + '" fill="transparent" style="cursor:crosshair;"/>');
        }

        svg.innerHTML = parts.join('');
      }

      function showLkTooltip(idx) {
        var ds = lkDatasets[lkState.period];
        var n = ds.primary.length;
        var tooltip = byId('lkTooltip');
        var wrap = byId('lkChartWrap');
        if (idx === null || idx < 0 || idx >= n) {
          tooltip.classList.add('hidden');
          return;
        }
        var html = '<div class="lk-tooltip-title">' + escapeHtml(ds.tooltipLabels[idx]) + '</div>' +
          '<div class="lk-tooltip-row"><span class="lk-tt-dot-primary"></span><span>Utama: <strong>' + fmtJutaFull(ds.primary[idx]) + '</strong></span></div>';
        if (lkState.compare) {
          html += '<div class="lk-tooltip-row compare"><span class="lk-tt-dot-compare"></span><span>Pembanding: <strong>' + fmtJutaFull(ds.compare[idx]) + '</strong></span></div>';
        }
        tooltip.innerHTML = html;
        tooltip.classList.remove('hidden');

        var d = lkChartDims;
        var plotW = d.W - d.padL - d.padR;
        var plotH = d.H - d.padT - d.padB;
        var xPx = n <= 1 ? (d.padL + plotW / 2) : (d.padL + (idx / (n - 1)) * plotW);
        var yVal = ds.primary[idx];
        var yPx = d.padT + plotH - ((yVal - ds.yMin) / (ds.yMax - ds.yMin)) * plotH;

        var leftPx = Math.max(96, Math.min(wrap.clientWidth - 96, xPx));
        var topPx = Math.max(82, yPx - 14);
        tooltip.style.left = leftPx + 'px';
        tooltip.style.top = topPx + 'px';
      }

      byId('lkChartSvg').addEventListener('mousemove', function (e) {
        var col = e.target.closest('.lk-hit-col');
        if (!col) return;
        var idx = Number(col.getAttribute('data-lk-idx'));
        if (lkState.hoverIndex !== idx) {
          lkState.hoverIndex = idx;
          renderLkChart();
        }
        showLkTooltip(idx);
      });

      byId('lkChartSvg').addEventListener('mouseleave', function () {
        lkState.hoverIndex = null;
        byId('lkTooltip').classList.add('hidden');
        renderLkChart();
      });

      // Period tabs
      document.querySelectorAll('.lk-period-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          lkState.period = btn.getAttribute('data-lk-period');
          lkState.hoverIndex = null;
          byId('lkTooltip').classList.add('hidden');
          document.querySelectorAll('.lk-period-btn').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-lk-period') === lkState.period);
          });
          byId('lkDateSection').classList.toggle('hidden', lkState.period !== 'kustom');
          byId('dtpPopover').classList.add('hidden');
          renderLkChart();
        });
      });

      // Bandingkan Periode toggle
      byId('lkCompareBtn').addEventListener('click', function () {
        lkState.compare = !lkState.compare;
        this.classList.toggle('active', lkState.compare);
        this.setAttribute('aria-pressed', String(lkState.compare));
        renderLkChart();
        if (lkState.hoverIndex !== null) showLkTooltip(lkState.hoverIndex);
      });

      // Custom Date Picker (DTP)
      function renderDtpCalendar() {
        var y = lkState.dtpViewYear;
        var m = lkState.dtpViewMonth;
        var today = getTodayMidnight();
        byId('dtpMonthLabel').textContent = MONTHS_LONG[m] + ' ' + y;

        // Disable next-month button if already at or past current month
        var isAtOrAfterCurrentMonth = (y > today.getFullYear()) || (y === today.getFullYear() && m >= today.getMonth());
        byId('dtpNextMonth').disabled = isAtOrAfterCurrentMonth;

        var firstDay = new Date(y, m, 1).getDay(); // 0=Sun..6=Sat
        var offset = (firstDay + 6) % 7; // Convert to Mon=0..Sun=6
        var daysInMonth = new Date(y, m + 1, 0).getDate();

        var html = '';
        for (var i = 0; i < offset; i++) {
          html += '<button type="button" class="dtp-day empty" disabled></button>';
        }
        for (var d = 1; d <= daysInMonth; d++) {
          var cellDate = new Date(y, m, d);
          var isFuture = cellDate.getTime() > today.getTime();
          var isSel = lkState.dtpTempDate.getFullYear() === y &&
                      lkState.dtpTempDate.getMonth() === m &&
                      lkState.dtpTempDate.getDate() === d;
          var cls = 'dtp-day' + (isSel ? ' active' : '') + (isFuture ? ' disabled' : '');
          html += '<button type="button" class="' + cls + '" data-dtp-day="' + d + '"' + (isFuture ? ' disabled' : '') + '>' + d + '</button>';
        }
        byId('dtpGrid').innerHTML = html;
        var labelPrefix = lkState.dtpTarget === 'start' ? 'Mulai: ' : 'Akhir: ';
        byId('dtpSelectedText').textContent = labelPrefix + fmtDDMMMYYYY(lkState.dtpTempDate);
      }

      document.querySelectorAll('[data-dtp-target]').forEach(function (el) {
        el.addEventListener('click', function (e) {
          e.stopPropagation();
          var target = el.getAttribute('data-dtp-target');
          lkState.dtpTarget = target;
          var current = target === 'start' ? lkState.startDate : lkState.endDate;
          lkState.dtpTempDate = new Date(current.getFullYear(), current.getMonth(), current.getDate());
          lkState.dtpViewYear = lkState.dtpTempDate.getFullYear();
          lkState.dtpViewMonth = lkState.dtpTempDate.getMonth();
          renderDtpCalendar();
          byId('dtpPopover').classList.remove('hidden');
        });
      });

      byId('dtpPrevMonth').addEventListener('click', function (e) {
        e.stopPropagation();
        lkState.dtpViewMonth--;
        if (lkState.dtpViewMonth < 0) {
          lkState.dtpViewMonth = 11;
          lkState.dtpViewYear--;
        }
        renderDtpCalendar();
      });

      byId('dtpNextMonth').addEventListener('click', function (e) {
        e.stopPropagation();
        var today = getTodayMidnight();
        if (lkState.dtpViewYear > today.getFullYear() || (lkState.dtpViewYear === today.getFullYear() && lkState.dtpViewMonth >= today.getMonth())) {
          return;
        }
        lkState.dtpViewMonth++;
        if (lkState.dtpViewMonth > 11) {
          lkState.dtpViewMonth = 0;
          lkState.dtpViewYear++;
        }
        renderDtpCalendar();
      });

      byId('dtpGrid').addEventListener('click', function (e) {
        e.stopPropagation();
        var btn = e.target.closest('[data-dtp-day]');
        if (!btn || btn.disabled) return;
        var day = Number(btn.getAttribute('data-dtp-day'));
        var candidate = new Date(lkState.dtpViewYear, lkState.dtpViewMonth, day);
        if (candidate.getTime() > getTodayMidnight().getTime()) return;
        lkState.dtpTempDate = candidate;
        renderDtpCalendar();
      });

      byId('dtpApplyBtn').addEventListener('click', function (e) {
        e.stopPropagation();
        if (lkState.dtpTarget === 'start') {
          lkState.startDate = new Date(lkState.dtpTempDate.getTime());
          byId('lkStartDateText').value = fmtMMDDYYYY(lkState.startDate);
        } else {
          lkState.endDate = new Date(lkState.dtpTempDate.getTime());
          byId('lkEndDateText').value = fmtMMDDYYYY(lkState.endDate);
        }

        // Date validation: cannot exceed today, and start date must not exceed end date
        var today = getTodayMidnight();
        var box = byId('lkDateBox');
        var err = byId('lkDateError');
        if (lkState.startDate.getTime() > today.getTime() || lkState.endDate.getTime() > today.getTime()) {
          box.classList.add('is-invalid');
          err.textContent = '⚠ Tanggal tidak boleh melebihi hari ini.';
          err.classList.remove('hidden');
        } else if (lkState.startDate.getTime() > lkState.endDate.getTime()) {
          box.classList.add('is-invalid');
          err.textContent = '⚠ Tanggal mulai (' + fmtDDMMMYYYY(lkState.startDate) + ') tidak boleh lebih besar dari tanggal akhir (' + fmtDDMMMYYYY(lkState.endDate) + ').';
          err.classList.remove('hidden');
        } else {
          box.classList.remove('is-invalid');
          err.classList.add('hidden');
          lkState.validStart = new Date(lkState.startDate.getTime());
          lkState.validEnd = new Date(lkState.endDate.getTime());
          buildCustomLkDataset(lkState.validStart, lkState.validEnd);
          lkState.hoverIndex = null;
          byId('lkTooltip').classList.add('hidden');
          renderLkChart();
        }
        byId('dtpPopover').classList.add('hidden');
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('#lkDateSection')) {
          byId('dtpPopover').classList.add('hidden');
        }
      });

      // Responsive SVG redraw on container / window resize
      var lkResizeRaf = null;
      function scheduleLkResize() {
        if (lkResizeRaf) cancelAnimationFrame(lkResizeRaf);
        lkResizeRaf = requestAnimationFrame(function () {
          if (!byId('viewLaporan').classList.contains('hidden')) {
            renderLkChart();
            if (lkState.hoverIndex !== null) showLkTooltip(lkState.hoverIndex);
          }
        });
      }
      window.addEventListener('resize', scheduleLkResize);
      if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(scheduleLkResize).observe(byId('lkChartWrap'));
      }

      // Render Laporan Keuangan chart once on init
      renderLkChart();

      /* ============================================================
         14. TREND VIEW (Donut Charts, Rankings, Line & Compare)
         ============================================================ */
      var TR_PALETTE = [
        { bg: '#9E2A1A', text: '#FFFFFF' }, // 1. Marinara Red
        { bg: '#4A6B41', text: '#FFFFFF' }, // 2. Basil Green
        { bg: '#D6982D', text: '#2E231A' }, // 3. Saffron Gold
        { bg: '#5D3A24', text: '#FFFFFF' }, // 4. Woodfire Brown
        { bg: '#2F6670', text: '#FFFFFF' }, // 5. Mediterranean Teal
        { bg: '#C94D2B', text: '#FFFFFF' }, // 6. Terracotta Orange
        { bg: '#6B7D3B', text: '#FFFFFF' }, // 7. Olive Moss
        { bg: '#7A3248', text: '#FFFFFF' }, // 8. Chianti Plum
        { bg: '#E0A83B', text: '#2E231A' }, // 9. Warm Honey
        { bg: '#335432', text: '#FFFFFF' }, // 10. Deep Rosemary
        { bg: '#B55D3C', text: '#FFFFFF' }, // 11. Roasted Brick
        { bg: '#4F5D75', text: '#FFFFFF' }, // 12. Slate Ash
        { bg: '#8F6A20', text: '#FFFFFF' }, // 13. Toasted Ochre
        { bg: '#3E271A', text: '#FFFFFF' }, // 14. Espresso Dark
        { bg: '#9C5260', text: '#FFFFFF' }  // 15. Dusty Fig
      ];
      var TR_OTHERS_COLOR = '#E3D4BE';

      function getRankColor(rankIndex) {
        return rankIndex < TR_PALETTE.length ? TR_PALETTE[rankIndex].bg : TR_OTHERS_COLOR;
      }

      function getRankTextColor(rankIndex) {
        return rankIndex < TR_PALETTE.length ? TR_PALETTE[rankIndex].text : '#3E2F23';
      }

      var TR_PERIOD_MULT = {
        mingguan: 1,
        bulanan: 4,
        tahunan: 48,
        kustom: 2
      };

      var TR_PAKET_BASE = [
        { name: 'Pizza con Rucola e Burrata', meta: 'Rp110.000', qty: 148, series: [13, 17, 15, 22, 27, 34, 31], prev: [9, 13, 11, 18, 22, 28, 25] },
        { name: 'Pizza Quattro Formaggi', meta: 'Rp95.000', qty: 124, series: [9, 13, 11, 18, 21, 26, 25], prev: [6, 9, 8, 13, 17, 22, 20] },
        { name: 'Pizza Calzone (Lipatan)', meta: 'Rp105.000', qty: 112, series: [10, 12, 13, 16, 19, 22, 20], prev: [8, 10, 10, 13, 16, 19, 17] },
        { name: 'Pizza Gorgonzola e Pere (Keju Biru & Pir)', meta: 'Rp115.000', qty: 96, series: [8, 11, 10, 14, 17, 19, 17], prev: [7, 9, 9, 11, 14, 16, 14] },
        { name: 'Pizza Diavola (Salami Pedas)', meta: 'Rp95.000', qty: 84, series: [7, 10, 9, 12, 15, 16, 15], prev: [6, 8, 8, 10, 12, 14, 13] },
        { name: 'Pizza Margherita', meta: 'Rp75.000', qty: 68, series: [6, 8, 7, 10, 12, 13, 12], prev: [5, 7, 6, 8, 10, 11, 10] },
        { name: 'Pizza Bianca con Spinaci', meta: 'Rp88.000', qty: 54, series: [5, 6, 6, 8, 9, 11, 9], prev: [4, 5, 5, 7, 8, 9, 8] },
        { name: 'Pizza Capricciosa', meta: 'Rp90.000', qty: 46, series: [4, 5, 5, 7, 8, 9, 8], prev: [3, 4, 4, 6, 7, 8, 7] },
        { name: 'Pizza Quattro Stagioni', meta: 'Rp100.000', qty: 38, series: [3, 5, 4, 6, 7, 7, 6], prev: [3, 4, 3, 5, 6, 6, 5] },
        { name: 'Pizza Funghi (Jamur)', meta: 'Rp82.000', qty: 32, series: [3, 4, 3, 5, 6, 6, 5], prev: [2, 3, 3, 4, 5, 5, 4] },
        { name: 'Pizza al Pesto', meta: 'Rp85.000', qty: 24, series: [2, 3, 3, 4, 4, 4, 4], prev: [2, 2, 2, 3, 4, 4, 3] },
        { name: 'Pizza Marinara', meta: 'Rp65.000', qty: 18, series: [4, 3, 2, 3, 2, 2, 2], prev: [3, 3, 2, 2, 2, 2, 2] },
        { name: 'Pizza Ortolana (Sayuran Panggang)', meta: 'Rp85.000', qty: 14, series: [2, 2, 2, 2, 2, 2, 2], prev: [2, 2, 1, 2, 2, 2, 1] },
        { name: 'Pizza Parmigiana (Terong & Keju)', meta: 'Rp90.000', qty: 10, series: [2, 1, 1, 2, 1, 2, 1], prev: [1, 1, 1, 1, 2, 1, 1] },
        { name: 'Pizza Napoli (Anchovy & Olive)', meta: 'Rp93.000', qty: 8, series: [1, 1, 1, 1, 1, 2, 1], prev: [1, 1, 1, 1, 1, 1, 1] }
      ];

      var TR_TOPPING_BASE = [
        { name: 'Pepperoni', meta: 'Protein', cat: 'protein', qty: 210 },
        { name: 'Jamur (Funghi)', meta: 'Sayuran', cat: 'sayuran', qty: 175 },
        { name: 'Paprika (Bell Pepper)', meta: 'Sayuran', cat: 'sayuran', qty: 142 },
        { name: 'Pollo (Ayam)', meta: 'Protein', cat: 'protein', qty: 118 },
        { name: 'Manzo (Daging Sapi)', meta: 'Protein', cat: 'protein', qty: 105 },
        { name: 'Tomat Cherry', meta: 'Sayuran', cat: 'sayuran', qty: 88 },
        { name: 'Prosciutto (Ham Italia)', meta: 'Protein', cat: 'protein', qty: 76 },
        { name: 'Bayam (Spinaci)', meta: 'Sayuran', cat: 'sayuran', qty: 62 },
        { name: 'Olive (Hijau/Hitam)', meta: 'Sayuran', cat: 'sayuran', qty: 48 },
        { name: 'Tonno (Tuna)', meta: 'Protein', cat: 'protein', qty: 24 },
        { name: 'Salsiccia (Sosis Italia)', meta: 'Protein', cat: 'protein', qty: 20 },
        { name: 'Salami', meta: 'Protein', cat: 'protein', qty: 14 },
        { name: 'Frutti di Mare (Seafood)', meta: 'Protein', cat: 'protein', qty: 10 },
        { name: 'Anchovy (Acciughe)', meta: 'Protein', cat: 'protein', qty: 6 }
      ];

      var trState = {
        period: 'mingguan',
        paketSort: 'best',
        paketExpanded: false,
        toppingCat: 'semua',
        toppingSort: 'best',
        toppingExpanded: false,
        compareMode: 'single', // 'single' | 'compare2'
        compareTimeline: false,
        menuA: 'Pizza con Rucola e Burrata',
        menuB: 'Pizza Quattro Formaggi',
        timelineKey: 'prev',
        lineHoverIdx: null,
        startDate: new Date(2026, 10, 1),
        endDate: new Date(2026, 10, 14),
        validStart: new Date(2026, 10, 1),
        validEnd: new Date(2026, 10, 14),
        dtpTarget: null,
        dtpViewYear: 2026,
        dtpViewMonth: 10,
        dtpTempDate: new Date(2026, 10, 1)
      };

      function getTrPeriodMult() {
        if (trState.period === 'kustom') {
          var days = Math.max(1, Math.round((trState.validEnd.getTime() - trState.validStart.getTime()) / 86400000) + 1);
          return Math.max(1, Math.round((days / 7) * 10) / 10);
        }
        return TR_PERIOD_MULT[trState.period] || 1;
      }

      function getTrTimelineMeta() {
        if (trState.period === 'bulanan') {
          return {
            current: 'Bulan Ini (Nov 2026)',
            prev: 'Bulan Lalu (Okt 2026)',
            prev2: '2 Bulan Lalu (Sep 2026)',
            shortCurrent: 'Ini',
            shortPrev: 'Lalu'
          };
        }
        if (trState.period === 'tahunan') {
          return {
            current: 'Tahun Ini (2026)',
            prev: 'Tahun Lalu (2025)',
            prev2: '2 Tahun Lalu (2024)',
            shortCurrent: '2026',
            shortPrev: trState.timelineKey === 'prev2' ? '2024' : '2025'
          };
        }
        if (trState.period === 'kustom') {
          var s = trState.validStart;
          var e = trState.validEnd;
          var spanMs = e.getTime() - s.getTime();
          var prevEnd = new Date(s.getTime() - 86400000);
          var prevStart = new Date(prevEnd.getTime() - spanMs);
          var prev2End = new Date(prevStart.getTime() - 86400000);
          var prev2Start = new Date(prev2End.getTime() - spanMs);
          return {
            current: fmtDDMMM(s) + '–' + fmtDDMMM(e),
            prev: 'Rentang Sebelumnya (' + fmtDDMMM(prevStart) + '–' + fmtDDMMM(prevEnd) + ')',
            prev2: '2 Rentang Sebelumnya (' + fmtDDMMM(prev2Start) + '–' + fmtDDMMM(prev2End) + ')',
            shortCurrent: 'Rentang Ini',
            shortPrev: 'Sebelumnya'
          };
        }
        return {
          current: 'Minggu Ini (11–17 Nov 2026)',
          prev: 'Minggu Lalu (4–10 Nov 2026)',
          prev2: '2 Minggu Lalu (28 Okt–3 Nov 2026)',
          shortCurrent: 'Minggu Ini',
          shortPrev: 'Minggu Lalu'
        };
      }

      function syncTrTimelineOptions() {
        trState.timelineKey = 'prev';
      }

      function getTrendLabels() {
        if (trState.period === 'bulanan') return ['Mgg 1', 'Mgg 2', 'Mgg 3', 'Mgg 4', 'Mgg 5', 'Mgg 6', 'Mgg 7'];
        if (trState.period === 'tahunan') return ['Jan', 'Mar', 'Mei', 'Jul', 'Sep', 'Nov', 'Des'];
        if (trState.period === 'kustom') {
          return getTrendCustomAxis(trState.validStart, trState.validEnd).labels;
        }
        return ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
      }

      function getTrendTooltipLabels() {
        if (trState.period === 'bulanan') return ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5', 'Minggu 6', 'Minggu 7'];
        if (trState.period === 'tahunan') return ['Januari', 'Maret', 'Mei', 'Juli', 'September', 'November', 'Desember'];
        if (trState.period === 'kustom') {
          return getTrendCustomAxis(trState.validStart, trState.validEnd).tooltipLabels;
        }
        return ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
      }

      function getTrendCustomAxis(startDate, endDate) {
        var s = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        var e = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        var dayCount = Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000) + 1);
        var labels = [];
        var tooltipLabels = [];

        if (dayCount <= 31) {
          for (var i = 0; i < dayCount; i++) {
            var d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + i);
            labels.push(fmtDDMMM(d));
            tooltipLabels.push(fmtDDMMMYYYY(d));
          }
        } else if (dayCount <= 120) {
          for (var w = 0; w < dayCount; w += 7) {
            var wStart = new Date(s.getFullYear(), s.getMonth(), s.getDate() + w);
            var wEndOffset = Math.min(dayCount - 1, w + 6);
            var wEnd = new Date(s.getFullYear(), s.getMonth(), s.getDate() + wEndOffset);
            labels.push(fmtDDMMM(wStart));
            tooltipLabels.push(fmtDDMMM(wStart) + '–' + fmtDDMMMYYYY(wEnd));
          }
        } else {
          var seen = {};
          for (var m = 0; m < dayCount; m++) {
            var dm = new Date(s.getFullYear(), s.getMonth(), s.getDate() + m);
            var key = dm.getFullYear() + '-' + pad2(dm.getMonth() + 1);
            if (!seen[key]) {
              seen[key] = true;
              labels.push(MONTHS_SHORT[dm.getMonth()] + ' ' + String(dm.getFullYear()).slice(-2));
              tooltipLabels.push(MONTHS_LONG[dm.getMonth()] + ' ' + dm.getFullYear());
            }
          }
        }

        return { labels: labels, tooltipLabels: tooltipLabels, count: labels.length };
      }

      function resampleTrendSeries(baseArr, targetLen, mult) {
        if (targetLen <= 0) return [];
        if (targetLen === 1) return [Math.round(baseArr[baseArr.length - 1] * mult)];
        if (targetLen === baseArr.length) {
          return baseArr.map(function (v) { return Math.round(v * mult); });
        }
        var out = [];
        for (var i = 0; i < targetLen; i++) {
          var pos = (i * (baseArr.length - 1)) / (targetLen - 1);
          var lo = Math.floor(pos);
          var hi = Math.min(baseArr.length - 1, Math.ceil(pos));
          var frac = pos - lo;
          var val = baseArr[lo] * (1 - frac) + baseArr[hi] * frac;
          out.push(Math.max(1, Math.round(val * mult)));
        }
        return out;
      }

      function renderDonutAndRanking(opts) {
        var svg = byId(opts.svgId);
        var listEl = byId(opts.listId);
        var totalEl = byId(opts.totalId);
        var tooltipEl = byId(opts.tooltipId);
        var wrapEl = byId(opts.wrapId);
        var expandBtn = byId(opts.expandBtnId);

        var items = opts.items.slice();
        items.sort(function (a, b) {
          return opts.sort === 'best' ? (b.qty - a.qty) : (a.qty - b.qty);
        });

        var totalQty = items.reduce(function (s, it) { return s + it.qty; }, 0);
        totalEl.textContent = totalQty.toLocaleString('id-ID');

        // Build donut slices: top 15 get TR_PALETTE colors, #16+ merged into Others (#E3D4BE)
        var slices = [];
        for (var i = 0; i < Math.min(TR_PALETTE.length, items.length); i++) {
          slices.push({
            name: items[i].name,
            qty: items[i].qty,
            pct: totalQty > 0 ? Math.round((items[i].qty / totalQty) * 100) : 0,
            color: getRankColor(i),
            rankIdx: i
          });
        }
        if (items.length > TR_PALETTE.length) {
          var othersQty = items.slice(TR_PALETTE.length).reduce(function (s, it) { return s + it.qty; }, 0);
          if (othersQty > 0) {
            slices.push({
              name: 'Lainnya (' + (items.length - TR_PALETTE.length) + ' item)',
              qty: othersQty,
              pct: totalQty > 0 ? Math.round((othersQty / totalQty) * 100) : 0,
              color: TR_OTHERS_COLOR,
              rankIdx: TR_PALETTE.length
            });
          }
        }

        // Draw SVG donut using <g transform="rotate(-90 100 100)"> so slices never drift outside the panel
        var r = 74;
        var circ = 2 * Math.PI * r;
        var offset = 0;
        var svgParts = [
          '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#EFEAE3" stroke-width="26"/>',
          '<g transform="rotate(-90 100 100)">'
        ];
        slices.forEach(function (sl, sIdx) {
          var len = totalQty > 0 ? (sl.qty / totalQty) * circ : 0;
          svgParts.push(
            '<circle class="tr-donut-slice" data-slice-idx="' + sIdx + '" cx="100" cy="100" r="' + r + '" ' +
            'fill="none" stroke="' + sl.color + '" stroke-width="26" ' +
            'stroke-dasharray="' + len.toFixed(2) + ' ' + circ.toFixed(2) + '" ' +
            'stroke-dashoffset="' + (-offset).toFixed(2) + '"/>'
          );
          offset += len;
        });
        svgParts.push('</g>');
        svg.innerHTML = svgParts.join('');

        // Determine visible items (top 5 when collapsed, all items when expanded)
        var visibleItems = opts.expanded ? items : items.slice(0, 5);

        // Render ranking cards
        listEl.innerHTML = visibleItems.map(function (it, idx) {
          var pct = totalQty > 0 ? ((it.qty / totalQty) * 100).toFixed(items.length > 8 && it.qty / totalQty < 0.01 ? 1 : 0) : '0';
          var badgeBg = getRankColor(idx);
          var badgeText = getRankTextColor(idx);
          return '<div class="tr-rank-item" data-rank-idx="' + idx + '">' +
            '<div class="tr-rank-left">' +
              '<span class="tr-rank-badge" style="background-color:' + badgeBg + ';color:' + badgeText + ';">#' + (idx + 1) + '</span>' +
              '<div class="tr-rank-info">' +
                '<div class="tr-rank-name">' + escapeHtml(it.name) + '</div>' +
                '<div class="tr-rank-meta">' + escapeHtml(it.meta) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="tr-rank-right">' +
              '<div class="tr-rank-qty">' + it.qty.toLocaleString('id-ID') + ' porsi</div>' +
              '<div class="tr-rank-pct">' + pct + '% dari total</div>' +
            '</div>' +
          '</div>';
        }).join('');

        if (expandBtn) {
          expandBtn.classList.toggle('hidden', items.length <= 5);
          expandBtn.innerHTML = opts.expanded ? 'Lebih sedikit &uarr;' : 'Lihat selengkapnya &rarr;';
        }

        // Hover tooltip (exact Laporan Keuangan green style)
        function showDonutTooltip(sl, clientX, clientY) {
          tooltipEl.innerHTML =
            '<div class="lk-tooltip-title">' + escapeHtml(sl.name) + '</div>' +
            '<div class="lk-tooltip-row">' +
              '<span class="lk-tt-dot-primary" style="background-color:' + sl.color + ';"></span>' +
              '<span><strong>' + sl.qty.toLocaleString('id-ID') + ' porsi</strong> &middot; ' + sl.pct + '% dari total</span>' +
            '</div>';
          tooltipEl.classList.remove('hidden');
          var rect = wrapEl.getBoundingClientRect();
          var x = clientX ? (clientX - rect.left) : (rect.width / 2);
          var y = clientY ? (clientY - rect.top - 12) : 44;
          tooltipEl.style.left = Math.max(94, Math.min(rect.width - 94, x)) + 'px';
          tooltipEl.style.top = Math.max(54, y) + 'px';
        }

        svg.onmousemove = function (e) {
          var target = e.target.closest('.tr-donut-slice');
          if (!target) {
            tooltipEl.classList.add('hidden');
            return;
          }
          var sIdx = Number(target.getAttribute('data-slice-idx'));
          showDonutTooltip(slices[sIdx], e.clientX, e.clientY);
        };
        svg.onmouseleave = function () {
          tooltipEl.classList.add('hidden');
        };
      }

      function populateTrendMenuSelects() {
        var inputA = byId('trMenuAInput');
        var inputB = byId('trMenuBInput');
        if (inputA) inputA.value = trState.menuA;
        if (inputB) inputB.value = trState.menuB;
      }

      function setupTrendCombobox(comboId, inputId, listId, stateKey) {
        var combo = byId(comboId);
        var input = byId(inputId);
        var list = byId(listId);
        if (!combo || !input || !list) return;

        function renderOptions(query) {
          var q = String(query || '').trim().toLowerCase();
          var matches = TR_PAKET_BASE.filter(function (it) {
            return !q || it.name.toLowerCase().indexOf(q) !== -1;
          });
          if (matches.length === 0) {
            list.innerHTML = '<div class="tr-combo-empty">Tidak ada menu yang cocok.</div>';
            return;
          }
          list.innerHTML = matches.map(function (it) {
            var isSel = it.name === trState[stateKey];
            return '<button type="button" class="tr-combo-item' + (isSel ? ' selected' : '') + '" role="option" aria-selected="' + String(isSel) + '" data-combo-val="' + escapeHtml(it.name) + '">' +
              '<span>' + escapeHtml(it.name) + '</span>' +
              '<span class="tr-combo-item-meta">' + escapeHtml(it.meta) + '</span>' +
            '</button>';
          }).join('');
        }

        function openList(showAll) {
          renderOptions(showAll ? '' : input.value);
          list.classList.remove('hidden');
          input.setAttribute('aria-expanded', 'true');
        }

        function closeList() {
          list.classList.add('hidden');
          input.setAttribute('aria-expanded', 'false');
          input.value = trState[stateKey];
        }

        input.addEventListener('focus', function () {
          openList(true);
          input.select();
        });

        input.addEventListener('input', function () {
          openList(false);
        });

        list.addEventListener('mousedown', function (e) {
          var btn = e.target.closest('[data-combo-val]');
          if (!btn) return;
          e.preventDefault();
          var val = btn.getAttribute('data-combo-val');
          trState[stateKey] = val;
          input.value = val;
          list.classList.add('hidden');
          input.setAttribute('aria-expanded', 'false');
          trState.lineHoverIdx = null;
          byId('trLineTooltip').classList.add('hidden');
          renderTrendLineChart();
        });

        document.addEventListener('click', function (e) {
          if (!combo.contains(e.target) && !list.classList.contains('hidden')) {
            closeList();
          }
        });
      }

      function renderTrendLineChart() {
        var mult = getTrPeriodMult();
        var tMeta = getTrTimelineMeta();
        var itemA = TR_PAKET_BASE.find(function (x) { return x.name === trState.menuA; }) || TR_PAKET_BASE[0];
        var itemB = TR_PAKET_BASE.find(function (x) { return x.name === trState.menuB; }) || TR_PAKET_BASE[1];
        var prevMult = trState.timelineKey === 'prev2' ? 0.9 : 1;

        var xLabels = getTrendLabels();
        var n = xLabels.length;
        var pointMult = trState.period === 'kustom' ? Math.max(0.4, Math.round((mult / Math.max(1, n / 7)) * 10) / 10) : mult;

        var seriesA = resampleTrendSeries(itemA.series, n, pointMult);
        var prevA = resampleTrendSeries(itemA.prev, n, pointMult * prevMult);
        var seriesB = resampleTrendSeries(itemB.series, n, pointMult);
        var prevB = resampleTrendSeries(itemB.prev, n, pointMult * prevMult);

        var showB = trState.compareMode === 'compare2';
        var showT = trState.compareTimeline;

        byId('trMenuBGroup').classList.toggle('hidden', !showB);

        // Legend synced with active period (directly compares with previous period)
        var legendHtml = '';
        if (!showB && !showT) {
          legendHtml = '<div class="tr-legend-item"><span class="tr-dot-solid" style="background-color:#8B5E3C;"></span><span>' + escapeHtml(itemA.name) + ' (' + escapeHtml(tMeta.current) + ')</span></div>';
        } else if (!showB && showT) {
          legendHtml =
            '<div class="tr-legend-item"><span class="tr-dot-solid" style="background-color:#8B5E3C;"></span><span>' + escapeHtml(tMeta.current) + '</span></div>' +
            '<div class="tr-legend-item"><span class="tr-dot-dashed" style="border-color:#6A7C5D;"></span><span>' + escapeHtml(tMeta.prev) + '</span></div>';
        } else if (showB && !showT) {
          legendHtml =
            '<div class="tr-legend-item"><span class="tr-dot-solid" style="background-color:#8B5E3C;"></span><span>' + escapeHtml(itemA.name) + '</span></div>' +
            '<div class="tr-legend-item"><span class="tr-dot-dashed" style="border-color:#6A7C5D;"></span><span>' + escapeHtml(itemB.name) + '</span></div>';
        } else {
          legendHtml =
            '<div class="tr-legend-item"><span class="tr-dot-solid" style="background-color:#8B5E3C;"></span><span>' + escapeHtml(itemA.name) + ' (' + escapeHtml(tMeta.shortCurrent) + ')</span></div>' +
            '<div class="tr-legend-item"><span class="tr-dot-dashed" style="border-color:#8B5E3C;"></span><span>' + escapeHtml(itemA.name) + ' (' + escapeHtml(tMeta.shortPrev) + ')</span></div>' +
            '<div class="tr-legend-item"><span class="tr-dot-solid" style="background-color:#6A7C5D;"></span><span>' + escapeHtml(itemB.name) + ' (' + escapeHtml(tMeta.shortCurrent) + ')</span></div>' +
            '<div class="tr-legend-item"><span class="tr-dot-dashed" style="border-color:#6A7C5D;"></span><span>' + escapeHtml(itemB.name) + ' (' + escapeHtml(tMeta.shortPrev) + ')</span></div>';
        }
        byId('trLineLegend').innerHTML = legendHtml;

        var wrap = byId('trChartWrap');
        var svg = byId('trChartSvg');
        var W = Math.max(320, Math.round(wrap.clientWidth || 900));
        var H = 260;
        var padL = 48, padR = 26, padT = 26, padB = 34;
        var plotW = W - padL - padR;
        var plotH = H - padT - padB;

        svg.setAttribute('width', W);
        svg.setAttribute('height', H);
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

        var allVals = seriesA.slice();
        if (showT) allVals = allVals.concat(prevA);
        if (showB) allVals = allVals.concat(seriesB);
        if (showB && showT) allVals = allVals.concat(prevB);

        var rawMax = Math.max.apply(null, allVals);
        var yStep = Math.max(10, Math.ceil(rawMax / 40) * 10);
        var yMax = Math.max(40, Math.ceil(rawMax / yStep) * yStep);

        function getX(i) { return n <= 1 ? (padL + plotW / 2) : (padL + (i / (n - 1)) * plotW); }
        function getY(v) { return padT + plotH - (v / yMax) * plotH; }

        var parts = [
          '<defs><linearGradient id="trAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#8B5E3C" stop-opacity="0.14"/>' +
          '<stop offset="100%" stop-color="#8B5E3C" stop-opacity="0.01"/>' +
          '</linearGradient></defs>',
          '<text x="' + (padL + 2) + '" y="14" font-size="11" font-weight="600" fill="#6E5F52">Porsi</text>'
        ];

        for (var yv = 0; yv <= yMax; yv += yStep) {
          var yp = getY(yv);
          parts.push('<line x1="' + padL + '" y1="' + yp + '" x2="' + (W - padR) + '" y2="' + yp + '" stroke="#DFD6CB" stroke-width="1" stroke-dasharray="4 4"/>');
          parts.push('<text x="' + (padL - 10) + '" y="' + (yp + 4) + '" text-anchor="end" font-size="11" fill="#6E5F52">' + yv + '</text>');
        }

        var baseY = padT + plotH;
        parts.push('<line x1="' + padL + '" y1="' + baseY + '" x2="' + (W - padR) + '" y2="' + baseY + '" stroke="#D5CBBF" stroke-width="1.2"/>');

        var maxLabels = Math.max(2, Math.floor(plotW / 68));
        var labelStep = n > maxLabels ? Math.ceil(n / maxLabels) : 1;
        for (var xi = 0; xi < n; xi++) {
          if (xi % labelStep !== 0 && xi !== n - 1) continue;
          parts.push('<text x="' + getX(xi) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#6E5F52">' + escapeHtml(xLabels[xi]) + '</text>');
        }

        // Area under primary A
        if (n > 1) {
          var ptsA = seriesA.map(function (v, i) { return getX(i) + ',' + getY(v); });
          parts.push('<path d="M ' + getX(0) + ',' + baseY + ' L ' + ptsA.join(' L ') + ' L ' + getX(n - 1) + ',' + baseY + ' Z" fill="url(#trAreaGrad)"/>');
        }

        function drawLine(arr, color, dashed, hollow) {
          if (arr.length > 1) {
            var pts = arr.map(function (v, i) { return getX(i) + ',' + getY(v); });
            parts.push('<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + (dashed ? 2 : 2.5) + '"' + (dashed ? ' stroke-dasharray="5 4"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>');
          }
          arr.forEach(function (v, i) {
            var isH = trState.lineHoverIdx === i;
            parts.push('<circle cx="' + getX(i) + '" cy="' + getY(v) + '" r="' + (isH ? 5.5 : 4) + '" fill="' + (hollow ? '#FFFFFF' : color) + '" stroke="' + (hollow ? color : '#FFFFFF') + '" stroke-width="' + (isH ? 2.2 : 1.8) + '"/>');
          });
        }

        if (showB && showT) drawLine(prevB, '#6A7C5D', true, true);
        if (showB) drawLine(seriesB, '#6A7C5D', !showT, !showT);
        if (showT) drawLine(prevA, '#8B5E3C', true, true);
        drawLine(seriesA, '#3E2F23', false, false);

        var colW = n <= 1 ? plotW : (plotW / (n - 1));
        for (var j = 0; j < n; j++) {
          var rx = n <= 1 ? padL : Math.max(padL, getX(j) - colW / 2);
          var rw = (n <= 1) ? plotW : ((j === 0 || j === n - 1) ? colW / 2 : colW);
          parts.push('<rect class="tr-hit-col" data-tr-idx="' + j + '" x="' + rx + '" y="' + padT + '" width="' + rw + '" height="' + plotH + '" fill="transparent" style="cursor:crosshair;"/>');
        }

        svg.innerHTML = parts.join('');

        // Tooltip update helper
        svg.onmousemove = function (e) {
          var col = e.target.closest('.tr-hit-col');
          if (!col) return;
          var idx = Number(col.getAttribute('data-tr-idx'));
          if (trState.lineHoverIdx !== idx) {
            trState.lineHoverIdx = idx;
            renderTrendLineChart();
          }
          var tt = byId('trLineTooltip');
          var tLabels = getTrendTooltipLabels();
          var html = '<div class="lk-tooltip-title">' + escapeHtml(tLabels[idx]) + '</div>' +
            '<div class="lk-tooltip-row"><span class="lk-tt-dot-primary"></span><span>' + escapeHtml(itemA.name) + ': <strong>' + seriesA[idx] + ' porsi</strong></span></div>';
          if (showT) {
            html += '<div class="lk-tooltip-row compare"><span class="lk-tt-dot-compare"></span><span>Lalu: <strong>' + prevA[idx] + ' porsi</strong></span></div>';
          }
          if (showB) {
            html += '<div class="lk-tooltip-row"><span class="lk-tt-dot-primary" style="background-color:#6A7C5D;"></span><span>' + escapeHtml(itemB.name) + ': <strong>' + seriesB[idx] + ' porsi</strong></span></div>';
          }
          if (showB && showT) {
            html += '<div class="lk-tooltip-row compare"><span class="lk-tt-dot-compare"></span><span>B Lalu: <strong>' + prevB[idx] + ' porsi</strong></span></div>';
          }
          tt.innerHTML = html;
          tt.classList.remove('hidden');
          tt.style.left = Math.max(105, Math.min(wrap.clientWidth - 105, getX(idx))) + 'px';
          tt.style.top = Math.max(76, getY(seriesA[idx]) - 14) + 'px';
        };
        svg.onmouseleave = function () {
          trState.lineHoverIdx = null;
          byId('trLineTooltip').classList.add('hidden');
          renderTrendLineChart();
        };
      }

      function renderTrendView() {
        var mult = getTrPeriodMult();
        syncTrTimelineOptions();

        var paketItems = TR_PAKET_BASE.map(function (it) {
          return { name: it.name, meta: it.meta, qty: Math.round(it.qty * mult) };
        });
        renderDonutAndRanking({
          svgId: 'trPaketDonutSvg',
          listId: 'trPaketList',
          totalId: 'trPaketTotal',
          tooltipId: 'trPaketTooltip',
          wrapId: 'trPaketDonutWrap',
          expandBtnId: 'trPaketExpandBtn',
          items: paketItems,
          sort: trState.paketSort,
          expanded: trState.paketExpanded
        });

        var toppingFiltered = TR_TOPPING_BASE.filter(function (it) {
          return trState.toppingCat === 'semua' || it.cat === trState.toppingCat;
        }).map(function (it) {
          return { name: it.name, meta: it.meta, qty: Math.round(it.qty * mult) };
        });
        renderDonutAndRanking({
          svgId: 'trToppingDonutSvg',
          listId: 'trToppingList',
          totalId: 'trToppingTotal',
          tooltipId: 'trToppingTooltip',
          wrapId: 'trToppingDonutWrap',
          expandBtnId: 'trToppingExpandBtn',
          items: toppingFiltered,
          sort: trState.toppingSort,
          expanded: trState.toppingExpanded
        });

        renderTrendLineChart();
      }

      // Trend event listeners
      document.querySelectorAll('[data-tr-period]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          trState.period = btn.getAttribute('data-tr-period');
          document.querySelectorAll('[data-tr-period]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-tr-period') === trState.period);
          });
          byId('trDateSection').classList.toggle('hidden', trState.period !== 'kustom');
          byId('trDtpPopover').classList.add('hidden');
          renderTrendView();
        });
      });

      // 1. Switch Paling Laris / Kurang Laris (Makanan Paket)
      document.querySelectorAll('[data-tr-paket-sort]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          trState.paketSort = btn.getAttribute('data-tr-paket-sort');
          document.querySelectorAll('[data-tr-paket-sort]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-tr-paket-sort') === trState.paketSort);
          });
          renderTrendView();
        });
      });

      // 2. Lihat Selengkapnya / Lebih Sedikit (Makanan Paket & Topping)
      byId('trPaketExpandBtn').addEventListener('click', function () {
        trState.paketExpanded = !trState.paketExpanded;
        renderTrendView();
      });

      byId('trToppingExpandBtn').addEventListener('click', function () {
        trState.toppingExpanded = !trState.toppingExpanded;
        renderTrendView();
      });

      // 3. Filter Semua / Protein / Sayuran & Switch Laris/Kurang Laris (Topping)
      document.querySelectorAll('[data-tr-top-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          trState.toppingCat = btn.getAttribute('data-tr-top-cat');
          trState.toppingExpanded = false;
          document.querySelectorAll('[data-tr-top-cat]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-tr-top-cat') === trState.toppingCat);
          });
          renderTrendView();
        });
      });

      document.querySelectorAll('[data-tr-top-sort]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          trState.toppingSort = btn.getAttribute('data-tr-top-sort');
          document.querySelectorAll('[data-tr-top-sort]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-tr-top-sort') === trState.toppingSort);
          });
          renderTrendView();
        });
      });

      // 4. Switch Trend per Menu / Bandingkan 2 Menu
      document.querySelectorAll('[data-tr-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          trState.compareMode = btn.getAttribute('data-tr-mode');
          trState.lineHoverIdx = null;
          byId('trLineTooltip').classList.add('hidden');
          document.querySelectorAll('[data-tr-mode]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-tr-mode') === trState.compareMode);
          });
          renderTrendLineChart();
        });
      });

      // 5. Toggle Bandingkan Timeline (directly compares with previous period)
      byId('trCompareTimelineBtn').addEventListener('click', function () {
        trState.compareTimeline = !trState.compareTimeline;
        trState.timelineKey = 'prev';
        this.classList.toggle('active', trState.compareTimeline);
        this.setAttribute('aria-pressed', String(trState.compareTimeline));
        trState.lineHoverIdx = null;
        byId('trLineTooltip').classList.add('hidden');
        renderTrendLineChart();
      });

      // 6. Initialize Searchable Dropdown Comboboxes
      setupTrendCombobox('trMenuACombo', 'trMenuAInput', 'trMenuAList', 'menuA');
      setupTrendCombobox('trMenuBCombo', 'trMenuBInput', 'trMenuBList', 'menuB');

      // Trend Custom Date Picker (DTP)
      function renderTrDtpCalendar() {
        var y = trState.dtpViewYear;
        var m = trState.dtpViewMonth;
        var today = getTodayMidnight();
        byId('trDtpMonthLabel').textContent = MONTHS_LONG[m] + ' ' + y;

        var isAtOrAfterCurrentMonth = (y > today.getFullYear()) || (y === today.getFullYear() && m >= today.getMonth());
        byId('trDtpNextMonth').disabled = isAtOrAfterCurrentMonth;

        var firstDay = new Date(y, m, 1).getDay();
        var offset = (firstDay + 6) % 7;
        var daysInMonth = new Date(y, m + 1, 0).getDate();

        var html = '';
        for (var i = 0; i < offset; i++) {
          html += '<button type="button" class="dtp-day empty" disabled></button>';
        }
        for (var d = 1; d <= daysInMonth; d++) {
          var cellDate = new Date(y, m, d);
          var isFuture = cellDate.getTime() > today.getTime();
          var isSel = trState.dtpTempDate.getFullYear() === y &&
                      trState.dtpTempDate.getMonth() === m &&
                      trState.dtpTempDate.getDate() === d;
          var cls = 'dtp-day' + (isSel ? ' active' : '') + (isFuture ? ' disabled' : '');
          html += '<button type="button" class="' + cls + '" data-tr-dtp-day="' + d + '"' + (isFuture ? ' disabled' : '') + '>' + d + '</button>';
        }
        byId('trDtpGrid').innerHTML = html;
        var labelPrefix = trState.dtpTarget === 'start' ? 'Mulai: ' : 'Akhir: ';
        byId('trDtpSelectedText').textContent = labelPrefix + fmtDDMMMYYYY(trState.dtpTempDate);
      }

      document.querySelectorAll('[data-tr-dtp-target]').forEach(function (el) {
        el.addEventListener('click', function (e) {
          e.stopPropagation();
          var target = el.getAttribute('data-tr-dtp-target');
          trState.dtpTarget = target;
          var current = target === 'start' ? trState.startDate : trState.endDate;
          trState.dtpTempDate = new Date(current.getFullYear(), current.getMonth(), current.getDate());
          trState.dtpViewYear = trState.dtpTempDate.getFullYear();
          trState.dtpViewMonth = trState.dtpTempDate.getMonth();
          renderTrDtpCalendar();
          byId('trDtpPopover').classList.remove('hidden');
        });
      });

      byId('trDtpPrevMonth').addEventListener('click', function (e) {
        e.stopPropagation();
        trState.dtpViewMonth--;
        if (trState.dtpViewMonth < 0) {
          trState.dtpViewMonth = 11;
          trState.dtpViewYear--;
        }
        renderTrDtpCalendar();
      });

      byId('trDtpNextMonth').addEventListener('click', function (e) {
        e.stopPropagation();
        var today = getTodayMidnight();
        if (trState.dtpViewYear > today.getFullYear() || (trState.dtpViewYear === today.getFullYear() && trState.dtpViewMonth >= today.getMonth())) {
          return;
        }
        trState.dtpViewMonth++;
        if (trState.dtpViewMonth > 11) {
          trState.dtpViewMonth = 0;
          trState.dtpViewYear++;
        }
        renderTrDtpCalendar();
      });

      byId('trDtpGrid').addEventListener('click', function (e) {
        e.stopPropagation();
        var btn = e.target.closest('[data-tr-dtp-day]');
        if (!btn || btn.disabled) return;
        var day = Number(btn.getAttribute('data-tr-dtp-day'));
        var candidate = new Date(trState.dtpViewYear, trState.dtpViewMonth, day);
        if (candidate.getTime() > getTodayMidnight().getTime()) return;
        trState.dtpTempDate = candidate;
        renderTrDtpCalendar();
      });

      byId('trDtpApplyBtn').addEventListener('click', function (e) {
        e.stopPropagation();
        if (trState.dtpTarget === 'start') {
          trState.startDate = new Date(trState.dtpTempDate.getTime());
          byId('trStartDateText').value = fmtMMDDYYYY(trState.startDate);
        } else {
          trState.endDate = new Date(trState.dtpTempDate.getTime());
          byId('trEndDateText').value = fmtMMDDYYYY(trState.endDate);
        }

        var today = getTodayMidnight();
        var box = byId('trDateBox');
        var err = byId('trDateError');
        if (trState.startDate.getTime() > today.getTime() || trState.endDate.getTime() > today.getTime()) {
          box.classList.add('is-invalid');
          err.textContent = '⚠ Tanggal tidak boleh melebihi hari ini.';
          err.classList.remove('hidden');
        } else if (trState.startDate.getTime() > trState.endDate.getTime()) {
          box.classList.add('is-invalid');
          err.textContent = '⚠ Tanggal mulai (' + fmtDDMMMYYYY(trState.startDate) + ') tidak boleh lebih besar dari tanggal akhir (' + fmtDDMMMYYYY(trState.endDate) + ').';
          err.classList.remove('hidden');
        } else {
          box.classList.remove('is-invalid');
          err.classList.add('hidden');
          trState.validStart = new Date(trState.startDate.getTime());
          trState.validEnd = new Date(trState.endDate.getTime());
          renderTrendView();
        }
        byId('trDtpPopover').classList.add('hidden');
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('#trDateSection')) {
          byId('trDtpPopover').classList.add('hidden');
        }
      });

      populateTrendMenuSelects();
      renderTrendView();
    })();
  