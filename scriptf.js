// scriptf.js
// Requires jQuery + Bootstrap bundle (already included in HTML)
$(function(){
  const translationsUrl = 'data/translations.json';

  // ------------------- LANGUAGE SWITCH -------------------
  let currentLang = localStorage.getItem("lang") || "en";
  loadLanguage(currentLang);

  function loadLanguage(lang){
    fetch(translationsUrl)
      .then(r => {
        if(!r.ok) throw new Error('translations load failed');
        return r.json();
      })
      .then(data => {
        document.querySelectorAll("[data-i18n]").forEach(el => {
          const key = el.dataset.i18n;
          if(data[lang] && data[lang][key]) el.textContent = data[lang][key];
        });
        localStorage.setItem("lang", lang);
        const dd = document.getElementById("langDropdown");
        if(dd) dd.textContent = (lang || 'en').toUpperCase();
      })
      .catch(err => {
        console.warn('Could not load translations:', err);
      });
  }

  document.querySelectorAll(".lang-select").forEach(btn => {
    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      const lang = btn.dataset.lang;
      loadLanguage(lang);
    });
  });


  // --- DOM Shortcuts ---
  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => Array.from(document.querySelectorAll(sel));


  // ---------------- DATA ----------------
  const trainers = [
    { id: 1, name: "Aruzhan K.", specialty: "Personal Trainer · Strength & Fitness", photo: "images/t1.jpg", bio: "Профессиональный тренер с 4+ годами опыта. Разработала более 200 индивидуальных тренировочных программ." },
    { id: 2, name: "Daniyar T.", specialty: "HIIT · Fat Burn · Mobility", photo: "images/t2.jpg", bio: "Сертифицированный инструктор по групповой и функциональной подготовке. Поможет достичь результата эффективно." },
    { id: 3, name: "Amina S.", specialty: "Yoga & Flexibility", photo: "images/t3.jpg", bio: "Инструктор по йоге. Специализируется на растяжке, дыхательных техниках и восстановлении тела." }
  ];

  // Programs (short list)
  const programs = [
    { id:1, title:'Beginner Bootcamp', level:'beginner', desc:'Full body program for beginners', price:'$40/mo', image:'images/beginner_bootcamp.jpeg' },
    { id:2, title:'HIIT Express', level:'advanced', desc:'High-intensity interval training', price:'$60/mo', image:'images/hiit_express.jpeg' },
    { id:3, title:'Yoga Flow', level:'intermediate', desc:'Flexibility and balance', price:'$50/mo', image:'images/yoga_flow.jpeg' },
    { id:4, title:'Strength & Conditioning', level:'advanced', desc:'Weight training program', price:'$65/mo', image:'images/Strength_Conditioning.jpeg' },
    { id:5, title:'Cardio Blast', level:'intermediate', desc:'Improves stamina', price:'$50/mo', image:'images/Cardio_Blast.jpeg' },
    { id:6, title:'Swimming', level:'beginner', desc:'Full-body water workout for endurance and strength.', price:'$55/mo', image:'images/swimming.jpeg' },
    { id:7, title:'Fly Yoga', level:'intermediate', desc:'Aerial yoga for flexibility and core strength.', price:'$65/mo', image:'images/fly_yoga.jpeg' },
    { id:8, title:'Metcon Boxing', level:'advanced', desc:'Metabolic conditioning combined with boxing drills.', price:'$70/mo', image:'images/metconboxing.jpeg' },
    { id:9, title:'Cross Training', level:'advanced', desc:'Mixed discipline training to improve overall fitness.', price:'$75/mo', image:'images/cross_training.jpeg' }
  ];

  // Clubs (with added `format` property for filtering)
  const clubs = [
    { id:1, title:"Invictus Fitness Green Mall", address:"Сыганак 17П", price:"770 000 ₸", monthly:"64 167 ₸", img:'images/club1.jpg', format: 'Fitness' },
    { id:2, title:"Invictus Fitness Samal", address:"мкрн. Самал-1, ул. Жолдасбекова, 9а", price:"350 000 ₸", monthly:"29 167 ₸", img:'images/club2.jpg', format: 'Fitness' },
    { id:3, title:"Invictus Fitness Gagarin", address:"прс. Гагарина, 286", price:"280 000 ₸", monthly:"23 333 ₸", img:'images/club3.jpg', format: 'Fitness' },
    { id:4, title:"Invictus Fitness Narxat", address:"мкр. Нурсат 121а", price:"320 000 ₸", monthly:"26 667 ₸", img:'images/club4.webp', format: 'GO' },
    { id:5, title:"Invictus Fitness Senley", address:"Карагайлы, 39", price:"500 000 ₸", monthly:"41 667 ₸", img:'images/club5.webp', format: 'GO' },
    { id:6, title:"Invictus Fitness Temirau", address:"Амангельды 1/1", price:"350 000 ₸", monthly:"29 167 ₸", img:'images/club6.webp', format: 'GO' },
    { id:7, title:"Invictus Fitness Highvill", address:"Байтурсынова 9", price:"770 000 ₸", monthly:"64 167 ₸", img:'images/club7.webp', format: 'Girls' },
    { id:8, title:"Invictus Fitness Al-Farabi", address:"Тамерлановское шоссе 19", price:"280 000 ₸", monthly:"23 333 ₸", img:'images/club8.webp', format: 'Girls' },
    { id:9, title:"Invictus Fitness Pool Center", address:"ул. Бассейная, 7", price:"430 000 ₸", monthly:"35 833 ₸", img:'images/club9.jpg', format: 'Girls' }
  ];

  // Footer year
  const yearEl = qs('#year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // ------------------- THEME TOGGLE -------------------
  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
  }

  const themeToggle = qs('#themeToggle');
  if(themeToggle){
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  }

  // ---------------- FORMATS HOVER SWITCH ----------------
  qsa('.format-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      qsa('.format-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const imgClass = item.dataset.img;
      qsa('.format-img').forEach(i => i.classList.remove('active'));
      const el = qs(`.${imgClass}`);
      if(el) el.classList.add('active');
    });
  });

  // ---------------- PROGRAMS: FILTER + PAGINATION ----------------
  const programsPerPage = 3;
  let programCurrentPage = 1;
  let filteredPrograms = [...programs];

  function renderProgramOptions() {
    const select = qs('#filterProgram');
    if(!select) return;
    select.innerHTML = '<option value="">All Programs</option>';
    programs.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.title;
      opt.textContent = p.title;
      select.appendChild(opt);
    });
  }

  function renderProgramsPaginated(list, page = 1) {
    const container = qs('#programList');
    if(!container) return;

    const totalPages = Math.max(1, Math.ceil(list.length / programsPerPage));
    if (page > totalPages) page = totalPages;
    programCurrentPage = page;

    container.innerHTML = '';

    const start = (page - 1) * programsPerPage;
    const end = start + programsPerPage;
    const pageItems = list.slice(start, end);

    if(pageItems.length === 0){
      container.innerHTML = '<div class="col-12"><p class="text-muted">No programs found.</p></div>';
    } else {
      pageItems.forEach(p => {
        container.innerHTML += `
          <div class="col">
            <div class="card card-program h-100">
              ${p.image ? `<img src="${p.image}" class="card-img-top" alt="${p.title}">` : ''}
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${p.title}</h5>
                <p class="card-text text-muted">${p.desc}</p>
                <div class="mt-auto d-flex justify-content-between align-items-center">
                  <div class="badge bg-secondary text-capitalize">${p.level}</div>
                  <div>
                    <strong>${p.price}</strong>
                    <button class="btn btn-sm btn-primary ms-2 enroll-btn" data-id="${p.id}">Enroll</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      });
    }

    renderProgramPagination(list.length, page);
  }

  function renderProgramPagination(totalItems, activePage) {
    const pagination = qs('#pagination');
    if(!pagination) return;

    const totalPages = Math.max(1, Math.ceil(totalItems / programsPerPage));
    pagination.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
      const li = document.createElement('li');
      li.className = `page-item ${i === activePage ? 'active' : ''}`;
      li.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
      pagination.appendChild(li);
    }
  }

  // delegate click for programs pagination
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.page-link');
    if(!a) return;
    if(a.closest('#pagination')){
      e.preventDefault();
      const page = parseInt(a.dataset.page, 10);
      if (!isNaN(page) && page !== programCurrentPage) {
        programCurrentPage = page;
        applyProgramFilter();
        // scroll into view
        const programsSection = qs('#programs');
        if(programsSection) window.scrollTo({ top: programsSection.offsetTop - 20, behavior: 'smooth' });
      }
    }
  });

  function applyProgramFilter(){
    const level = qs('#filterLevel') ? qs('#filterLevel').value : '';
    const selectedTitle = qs('#filterProgram') ? qs('#filterProgram').value : '';

    filteredPrograms = programs.filter(p => (level ? p.level === level : true));
    if (selectedTitle) filteredPrograms = filteredPrograms.filter(p => p.title === selectedTitle);

    const totalPages = Math.max(1, Math.ceil(filteredPrograms.length / programsPerPage));
    if (programCurrentPage > totalPages) programCurrentPage = totalPages;

    renderProgramsPaginated(filteredPrograms, programCurrentPage);
  }

  renderProgramOptions();
  applyProgramFilter();

  if (qs('#filterLevel')) qs('#filterLevel').addEventListener('change', () => { programCurrentPage = 1; applyProgramFilter(); });
  if (qs('#filterProgram')) qs('#filterProgram').addEventListener('change', () => { programCurrentPage = 1; applyProgramFilter(); });

  // Enroll button -> toast
  document.addEventListener('click', (e) => {
    if(e.target.matches('.enroll-btn')){
      const program = programs.find(p => p.id == e.target.dataset.id);
      if(program) showToast(`You selected: ${program.title}`, 'success');
    }
  });

  // ---------------- TRAINERS ----------------
  function renderTrainers(list){
    const container = qs('#trainerList');
    if(!container) return;
    container.innerHTML = '';

    if(!list.length){
      container.innerHTML = '<div class="col-12">No trainers available.</div>';
      return;
    }

    list.forEach(t => {
      container.innerHTML += `
        <div class="col-md-4">
          <div class="card trainer-card">
            <img src="${t.photo}" class="card-img-top" alt="${t.name}">
            <div class="card-body">
              <h5 class="card-title">${t.name}</h5>
              <p class="text-muted">${t.specialty}</p>
              <button class="btn btn-outline-primary btn-sm view-trainer" data-id="${t.id}">View</button>
            </div>
          </div>
        </div>
      `;
    });
  }

  renderTrainers(trainers);

  // Trainer modal
  document.addEventListener('click', (e) => {
    if(e.target.matches('.view-trainer')){
      const id = e.target.dataset.id;
      const t = trainers.find(x => x.id == id);
      if(!t) return;

      const titleEl = qs('#trainerModalTitle');
      const bodyEl = qs('#trainerModalBody');
      if(titleEl) titleEl.textContent = t.name;
      if(bodyEl) bodyEl.innerHTML = `
        <div class="row">
          <div class="col-md-5"><img src="${t.photo}" class="img-fluid rounded" alt="${t.name}"></div>
          <div class="col-md-7">
            <h5>${t.specialty}</h5>
            <p>${t.bio}</p>
          </div>
        </div>
      `;

      new bootstrap.Modal(qs('#trainerModal')).show();
    }
  });

  // ---------------- TOAST SYSTEM ----------------
  function showToast(message, type='info'){
    const container = qs('#toastContainer');
    if(!container) return;
    const el = document.createElement('div');
    el.className = `toast align-items-center text-bg-${type} border-0 show`;
    el.setAttribute('role','alert');
    el.setAttribute('aria-live','assertive');
    el.setAttribute('aria-atomic','true');
    el.style.marginBottom = '8px';
    el.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(el);
    setTimeout(()=> { el.classList.remove('show'); el.remove(); }, 2600);
  }

  // ---------------- COUNTER ANIMATION (IntersectionObserver) ----------------
  const counters = document.querySelectorAll(".stat-number");
  const speed = 120;

  if(counters.length){
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const counter = entry.target;
          function update() {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;
            const increment = Math.ceil(target / speed);
            if(count < target) {
              counter.innerText = Math.min(target, count + increment);
              setTimeout(update, 25);
            } else {
              counter.innerText = target;
            }
          }
          update();
          obs.unobserve(counter);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(c => obs.observe(c));
  }

  // ---------------- CLUBS: RENDER + PAGINATION with FILTERS ----------------
  const clubsPerPage = 3;
  let clubCurrentPage = 1;
  let activeClubFilter = null; // null = show all

  const cardsRoot = qs('#cards');
  const prevBtn = qs('#prevBtn');
  const nextBtn = qs('#nextBtn');
  const clubPagerContainer = qs('#clubPagerButtons');
  const chips = qsa('.chip'); // selectors from html

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }

  // get filtered clubs based on activeClubFilter
  function getFilteredClubs(){
    if(!activeClubFilter) return clubs.slice();
    return clubs.filter(c => String(c.format).toLowerCase() === String(activeClubFilter).toLowerCase());
  }

  function renderClubPager(totalPages){
    if(!clubPagerContainer) return;
    clubPagerContainer.innerHTML = '';
    for(let i=1;i<=totalPages;i++){
      const btn = document.createElement('button');
      btn.className = 'pag-btn me-1';
      btn.dataset.page = i;
      btn.textContent = i;
      if(i === clubCurrentPage) btn.classList.add('active');
      btn.setAttribute('aria-pressed', i === clubCurrentPage ? 'true' : 'false');
      clubPagerContainer.appendChild(btn);
      btn.addEventListener('click', ()=> renderClubPage(i));
    }
    updateClubPagerAria();
  }

  function renderClubPage(page){
    const filtered = getFilteredClubs();
    const totalPages = Math.max(1, Math.ceil(filtered.length / clubsPerPage));

    if(page < 1) page = 1;
    if(page > totalPages) page = totalPages;
    clubCurrentPage = page;

    // slice for current page
    const start = (page-1)*clubsPerPage;
    const slice = filtered.slice(start, start+clubsPerPage);

    if(cardsRoot){
      if(slice.length === 0){
        cardsRoot.innerHTML = '<p class="text-muted">Клубы не найдены.</p>';
      } else {
        cardsRoot.innerHTML = slice.map(it => `
          <article class="card" tabindex="0" aria-labelledby="title-${it.id}">
            <div style="position:relative;">
              <img src="${it.img}" alt="${escapeHtml(it.title)}" style="width:100%;height:auto;display:block;">
              <div class="badge" aria-hidden="true" style="position:absolute;left:10px;top:10px;">
                <div class="dot">🏋️</div>
                <div style="font-size:13px;">${escapeHtml(it.format)} • ${escapeHtml(it.price)}</div>
              </div>
            </div>
            <div class="card-body">
              <h3 id="title-${it.id}" class="title">${escapeHtml(it.title)}</h3>
              <div class="address">${escapeHtml(it.address)}</div>
              <div class="bottom">
                <div>
                  <span class="muted">от</span>
                  <span class="price">${escapeHtml(it.price)}</span>
                  <span class="monthly">${escapeHtml(it.monthly)} <span class="muted" style="font-weight:600;font-size:12px;">×12</span></span>
                </div>
                <div class="meta">
                  <div class="muted">📍 — км</div>
                </div>
              </div>
            </div>
          </article>
        `).join('');
      }
    }

    // update prev/next
    if(prevBtn) prevBtn.disabled = page === 1;
    if(nextBtn) nextBtn.disabled = page === totalPages;

    // render pager
    renderClubPager(totalPages);
  }

  if(prevBtn) prevBtn.addEventListener('click', ()=> renderClubPage(clubCurrentPage - 1));
  if(nextBtn) nextBtn.addEventListener('click', ()=> renderClubPage(clubCurrentPage + 1));

  // keyboard support left/right for clubs (only when focused inside clubs area)
  document.addEventListener('keydown', (e)=>{
    const active = document.activeElement;
    const inClubs = active && (qs('#cards')?.contains(active) || (active.closest && active.closest('#clubs')));
    if(!inClubs) return;
    if(e.key === 'ArrowLeft') renderClubPage(clubCurrentPage - 1);
    if(e.key === 'ArrowRight') renderClubPage(clubCurrentPage + 1);
  });

  // accessibility: add aria-current on active pag-btns (update when pager changes)
  function updateClubPagerAria(){
    if(!clubPagerContainer) return;
    Array.from(clubPagerContainer.children).forEach(btn=>{
      btn.setAttribute('aria-current', btn.dataset.page == clubCurrentPage ? 'true' : 'false');
      btn.setAttribute('aria-pressed', btn.dataset.page == clubCurrentPage ? 'true' : 'false');
    });
  }

  // -------------------- CHIP FILTERS (Fitness / GO / Girls) --------------------
  // initialize chips (they are simple divs with class .chip in HTML)
  function initChips(){
    if(!chips || !chips.length) return;
    chips.forEach(chip => {
      // set role/button attributes for accessibility
      chip.setAttribute('role', 'button');
      chip.setAttribute('tabindex', '0');
      chip.setAttribute('aria-pressed', 'false');

      // normalize text to use as format value
      const formatName = chip.textContent.trim();

      // click handler
      chip.addEventListener('click', (ev) => {
        ev.preventDefault();
        toggleChipFilter(formatName, chip);
      });

      // keyboard support
      chip.addEventListener('keydown', (ev) => {
        if(ev.key === 'Enter' || ev.key === ' '){
          ev.preventDefault();
          toggleChipFilter(formatName, chip);
        }
      });
    });
  }

  function toggleChipFilter(formatName, chipEl){
    // if this chip is already active -> deselect (show all)
    const isActive = chipEl.classList.contains('active');
    // remove active from all chips
    chips.forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-pressed','false');
    });

    if(isActive){
      activeClubFilter = null;
    } else {
      // activate this chip
      chipEl.classList.add('active');
      chipEl.setAttribute('aria-pressed','true');
      activeClubFilter = formatName;
    }

    // reset to page 1 after filter change
    clubCurrentPage = 1;
    renderClubPage(1);

    // small visual: ensure cards region gets focus for keyboard users
    if(cardsRoot) cardsRoot.focus && cardsRoot.focus();
  }

  // init chips
  initChips();

  // initial render for clubs (show all)
  renderClubPage(1);

  // small observer to update aria when pager re-renders
  const observer = new MutationObserver(()=> updateClubPagerAria());
  if(clubPagerContainer) observer.observe(clubPagerContainer, { childList: true });

});
