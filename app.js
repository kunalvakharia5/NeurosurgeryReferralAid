const pathologies = {
    aneurysms: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
        title: "Cerebral Aneurysms",
        description: "Unruptured intracranial aneurysms (UIAs) are relatively common, found in 3-5% of the general population.",
        whenToRefer: [
            "Incidental finding on MRI/MRA or CT/CTA.",
            "Family history of aneurysms (2 or more first-degree relatives).",
            "Symptomatic unruptured aneurysm (e.g., CN III palsy).",
            "Follow-up for previously treated aneurysms."
        ],
        imaging: [
            "CTA Head or MRA Head (without and with contrast preferred)."
        ],
        urgency: [
            { level: "emergent", text: "Suspected rupture (thunderclap headache). Send to ED." },
            { level: "urgent", text: "Symptomatic unruptured aneurysm (new cranial nerve deficit)." },
            { level: "routine", text: "Incidental asymptomatic aneurysm." }
        ]
    },
    pituitary: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>',
        title: "Pituitary Tumors",
        description: "Benign tumors that can cause endocrine dysfunction or visual compromise due to mass effect on the optic chiasm.",
        whenToRefer: [
            "Incidental finding on imaging.",
            "Visual field deficits (bitemporal hemianopsia).",
            "Endocrine abnormalities not responsive to medical therapy.",
            "Pituitary apoplexy."
        ],
        imaging: [
            "MRI Brain with/without contrast (Pituitary Protocol).",
            "Formal visual field testing (Humphrey)."
        ],
        urgency: [
            { level: "emergent", text: "Pituitary apoplexy (acute visual loss). Send to ED." },
            { level: "urgent", text: "Progressive visual field deficits." },
            { level: "routine", text: "Incidental asymptomatic microadenomas." }
        ]
    },
    avm: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
        title: "Arteriovenous Malformations",
        description: "Abnormal tangles of blood vessels bypassing the capillary bed, carrying hemorrhage risk.",
        whenToRefer: [
            "Incidental finding on MRI or CT.",
            "Presentation with new-onset seizures.",
            "Chronic headaches with suggestive imaging."
        ],
        imaging: [
            "CTA Head or MRA Head.",
            "MRI Brain with and without contrast."
        ],
        urgency: [
            { level: "emergent", text: "Acute intracranial hemorrhage. Send to ED." },
            { level: "urgent", text: "New progressive neurologic deficit." },
            { level: "routine", text: "Incidental asymptomatic finding." }
        ]
    },
    fistulas: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><polyline points="14 2 14 8 20 8"/><path d="M2 15h10"/><path d="M9 18l3-3-3-3"/></svg>',
        title: "Dural AV Fistulas",
        description: "Abnormal connections between dural arteries and veins. Can cause hemorrhage or neurologic deficits.",
        whenToRefer: [
            "Pulsatile tinnitus (objective or subjective).",
            "Unexplained chemosis, proptosis (suspicion for CCF).",
            "Incidental finding on imaging."
        ],
        imaging: [
            "CTA Head or MRA Head with MRV."
        ],
        urgency: [
            { level: "emergent", text: "Acute hemorrhage or rapidly progressive visual loss. Send to ED." },
            { level: "urgent", text: "Severe pulsatile tinnitus, chemosis." },
            { level: "routine", text: "Mild asymptomatic fistulas." }
        ]
    },
    cavernous: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="8"/><line x1="12" y1="16" x2="12" y2="22"/><line x1="2" y1="12" x2="8" y2="12"/><line x1="16" y1="12" x2="22" y2="12"/></svg>',
        title: "Cavernous Malformations",
        description: "Low-flow vascular anomalies comprised of clusters of dilated capillaries.",
        whenToRefer: [
            "Incidental finding on MRI.",
            "New onset seizures with known cavernoma.",
            "Symptomatic hemorrhage."
        ],
        imaging: [
            "MRI Brain w/wo contrast (must include SWI or GRE sequences)."
        ],
        urgency: [
            { level: "urgent", text: "Acute symptomatic hemorrhage with new focal deficit." },
            { level: "routine", text: "Incidental finding or stable seizure disorder." }
        ]
    },
    meningiomas: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        title: "Meningiomas",
        description: "Typically slow-growing, benign tumors arising from the meninges.",
        whenToRefer: [
            "Any newly discovered meningioma on imaging.",
            "Growth of a previously stable meningioma.",
            "Symptomatic meningioma."
        ],
        imaging: [
            "MRI Brain with and without contrast."
        ],
        urgency: [
            { level: "urgent", text: "Rapidly progressive neurologic deficits or impending visual compromise." },
            { level: "routine", text: "Incidental, asymptomatic, or small meningiomas." }
        ]
    },
    braintumors: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>',
        title: "Brain Tumors",
        description: "Intra-axial brain tumors requiring multidisciplinary management.",
        whenToRefer: [
            "Newly identified mass lesion on CT or MRI.",
            "Known systemic cancer presenting with new neurologic symptoms.",
            "New onset adult seizures."
        ],
        imaging: [
            "MRI Brain with and without contrast (essential).",
            "CT Chest/Abdomen/Pelvis if metastasis is suspected."
        ],
        urgency: [
            { level: "emergent", text: "Herniation syndrome or acute hydrocephalus. Send to ED." },
            { level: "urgent", text: "Significant mass effect, new severe neurologic deficit." },
            { level: "routine", text: "Small, presumed low-grade lesions." }
        ]
    },
    skullbase: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12a10 10 0 0 0-20 0c0 5.5 3.5 10 10 10s10-4.5 10-10z"/><path d="M15 16h.01"/><path d="M9 16h.01"/><path d="M12 18h.01"/></svg>',
        title: "Skull Base Tumors",
        description: "Tumors including vestibular schwannomas requiring specialized care.",
        whenToRefer: [
            "Asymmetric sensorineural hearing loss or tinnitus.",
            "Cranial nerve palsies.",
            "Incidental skull base lesion."
        ],
        imaging: [
            "MRI Brain w/wo contrast (Internal Auditory Canal protocol)."
        ],
        urgency: [
            { level: "urgent", text: "Rapidly progressive cranial neuropathy." },
            { level: "routine", text: "Incidental small schwannomas." }
        ]
    },
    complex: {
        icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        title: "Complex Cranial Path",
        description: "Conditions like Trigeminal Neuralgia, Chiari Malformations.",
        whenToRefer: [
            "Trigeminal neuralgia refractory to medical therapy.",
            "Symptomatic Chiari malformation.",
            "Hemifacial spasm."
        ],
        imaging: [
            "Trigeminal: MRI Brain with FIESTA/CISS.",
            "Chiari: MRI Brain and Cervical Spine."
        ],
        urgency: [
            { level: "urgent", text: "Intractable pain preventing oral intake." },
            { level: "routine", text: "Stable, chronic symptoms." }
        ]
    }
};

const REFERRAL_LINK = "https://script.google.com/macros/s/AKfycbw0Je0U-aCBjrAYfdJrRvtwb_Jc9-aQQLTJvi099jJJEX9Z-dXDUD-70M2R9qqaSZfHEg/exec";

// DOM Elements
const views = {
    home: document.getElementById('view-home'),
    detail: document.getElementById('view-detail'),
    about: document.getElementById('view-about')
};

const headerTitle = document.getElementById('header-title');
const backBtn = document.getElementById('back-btn');
const listContainer = document.getElementById('pathology-list');
const referBtn = document.getElementById('refer-btn');

let currentView = 'home';

// Render iOS List
Object.entries(pathologies).forEach(([key, data]) => {
    const item = document.createElement('div');
    item.className = 'ios-list-item';
    item.innerHTML = `
        <div class="list-icon">${data.icon}</div>
        <div class="list-content">
            <h3>${data.title}</h3>
        </div>
        <div class="chevron">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </div>
    `;
    item.onclick = () => showDetail(key);
    listContainer.appendChild(item);
});

// Setup Referral Button
referBtn.href = REFERRAL_LINK;

// Navigation Logic
function switchView(viewName, isBack = false) {
    if (viewName === currentView) return;
    
    const outView = views[currentView];
    const inView = views[viewName];
    
    // Set up initial state for incoming view
    inView.classList.remove('hidden-right', 'slide-out-left', 'slide-in-right');
    outView.classList.remove('hidden-right', 'slide-out-left', 'slide-in-right');

    if (isBack) {
        inView.classList.add('slide-out-left');
        inView.style.display = 'block';
        void inView.offsetWidth; // reflow
        inView.classList.remove('slide-out-left');
        inView.classList.add('active');
        outView.classList.add('slide-in-right');
    } else {
        inView.classList.add('slide-in-right');
        inView.style.display = 'block';
        void inView.offsetWidth; // reflow
        inView.classList.remove('slide-in-right');
        inView.classList.add('active');
        outView.classList.add('slide-out-left');
    }
    
    setTimeout(() => {
        outView.classList.remove('active', 'slide-out-left', 'slide-in-right');
        outView.style.display = 'none';
    }, 350);

    currentView = viewName;
    
    // Update bottom nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Update Header
    if (viewName === 'home') {
        headerTitle.textContent = "Guidelines";
        backBtn.style.display = 'none';
        referBtn.parentElement.style.display = 'flex';
    } else if (viewName === 'about') {
        headerTitle.textContent = "About";
        backBtn.style.display = 'none';
        referBtn.parentElement.style.display = 'flex';
    } else {
        headerTitle.textContent = "Parameters";
        backBtn.style.display = 'flex';
        referBtn.parentElement.style.display = 'flex';
    }
}

function showDetail(key) {
    const data = pathologies[key];
    const detailContent = document.getElementById('detail-content');
    
    let urgencyHtml = data.urgency.map(u => 
        `<li><span class="urgency-badge urgency-${u.level}">${u.level.toUpperCase()}</span> ${u.text}</li>`
    ).join('');

    detailContent.innerHTML = `
        <div class="detail-header">
            <div class="icon">${data.icon}</div>
            <h2>${data.title}</h2>
        </div>
        <p style="margin-bottom: 1.5rem; color: var(--text-muted); padding: 0 1.5rem; text-align: center;">${data.description}</p>
        
        <div class="section">
            <h3>When to Refer</h3>
            <ul>${data.whenToRefer.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
        
        <div class="section">
            <h3>Required Imaging</h3>
            <ul>${data.imaging.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
        
        <div class="section">
            <h3>Urgency Parameters</h3>
            <ul>${urgencyHtml}</ul>
        </div>
    `;
    
    switchView('detail', false);
    window.scrollTo(0,0);
}

// Event Listeners
backBtn.onclick = () => switchView('home', true);

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => switchView(btn.dataset.view, false);
});

// Search Filter Logic
const searchInput = document.querySelector('.search-bar input');
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.ios-list-item');
        items.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            if(title.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker registered'))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}
