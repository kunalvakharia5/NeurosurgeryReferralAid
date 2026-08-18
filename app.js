const pathologies = {
    aneurysms: {
        icon: "🩸",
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
        icon: "🧠",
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
        icon: "🔀",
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
        icon: "🌊",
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
        icon: "🍇",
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
        icon: "🛡️",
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
        icon: "🦠",
        title: "Brain Tumors (Gliomas/Mets)",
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
        icon: "💀",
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
        icon: "⚡",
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
const gridContainer = document.getElementById('pathology-grid');
const referBtn = document.getElementById('refer-btn');

// Render Grid
Object.entries(pathologies).forEach(([key, data]) => {
    const card = document.createElement('div');
    card.className = 'grid-card';
    card.innerHTML = `
        <div class="icon">${data.icon}</div>
        <h3>${data.title}</h3>
    `;
    card.onclick = () => showDetail(key);
    gridContainer.appendChild(card);
});

// Setup Referral Button
referBtn.href = REFERRAL_LINK;

// Navigation Logic
function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[viewName].classList.add('active');
    
    // Update bottom nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Update Header
    if (viewName === 'home') {
        headerTitle.textContent = "Neurosurgery Guidelines";
        backBtn.style.display = 'none';
        referBtn.parentElement.style.display = 'flex';
    } else if (viewName === 'about') {
        headerTitle.textContent = "About Dr. Vakharia";
        backBtn.style.display = 'none';
        referBtn.parentElement.style.display = 'flex';
    } else {
        headerTitle.textContent = "Clinical Parameters";
        backBtn.style.display = 'block';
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
        <p style="margin-bottom: 1.5rem; color: var(--text-muted);">${data.description}</p>
        
        <div class="section">
            <h3>📋 When to Refer</h3>
            <ul>${data.whenToRefer.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
        
        <div class="section">
            <h3>📸 Required Imaging</h3>
            <ul>${data.imaging.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
        
        <div class="section">
            <h3>⏱️ Urgency Parameters</h3>
            <ul>${urgencyHtml}</ul>
        </div>
    `;
    
    switchView('detail');
    window.scrollTo(0,0);
}

// Event Listeners
backBtn.onclick = () => switchView('home');

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => switchView(btn.dataset.view);
});

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker registered'))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}
