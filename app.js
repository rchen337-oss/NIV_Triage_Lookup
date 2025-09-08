// ========== DATA ARRAYS ==========
const structural = [
  "aortic regurgitation due to bicuspid aortic valve",
  "calcification of mitral valve",
  "endocarditis of mitral valve",
  "family history of mitral valve disorder",
  "h/o mitral valve repair",
  "h/o mitral valve replacement with mechanical valve",
  "history of mitral valve prolapse",
  "aortic regurgitation",
  "mitral regurgitation",
  "mitral valve disease",
  "mitral valve disorder",
  "mitral valve insufficiency, etiology",
  "mitral valve prolapse",
  "mitral valve regurgitation",
  "mitral valve stenosis, etiology",
  "mitral valve stenosis",
  "s/p mitral valve repair",
  "s/p transcatheter mitral valve replacement",
  "mitral regurgitation by prior echocardiogram",
  "status post mitral valve repair",
  "status post mitral valve replacement",
  "to mitral regurgitation"
];

const ic = [
  "abnormal stress test",
  "abnormal finding on cardiovascular stress test",
  "abnormal stress electrocardiogram",
  "acute chest pain",
  "atypical chest pain",
  "chest pain",
  "chest pain at rest",
  "chest pain, atypical",
  "chest pain, type",
  "chronic chest pain",
  "left-sided chest pain",
  "positive cardiac stress test",
  "right-sided chest pain",
  "squeezing chest pain",
  "substernal chest pain"
];

const niOrIc = [
  "3+ pitting edema",
  "abnormal ekg",
  "acute ischemic stroke",
  "acute pericardial effusion",
  "atrial fibrillation",
  "aortic ejection murmur",
  "aortic heart murmur",
  "atrial tachycardia",
  "atrioventricular nodal re-entry tachycardia",
  "bilateral edema of lower extremity",
  "bilateral leg edema",
  "bilateral lower extremity edema",
  "bradycardia",
  "cardiac ischemia",
  "cardiac murmur",
  "cardiac murmur, previously undiagnosed",
  "chronic atrial fibrillation",
  "controlled type 1 diabetes mellitus with both eyes affected by proliferative retinopathy without macular edema",
  "diastolic dysfunction",
  "diastolic dysfunction, left ventricle",
  "diastolic murmur",
  "echocardiography shows left ventricular diastolic dysfunction",
  "edema of both legs",
  "edema, type",
  "encounter for pre-operative cardiovascular clearance",
  "family history of ischemic heart disease",
  "family history of ischemic heart disease and other diseases of the circulatory system",
  "frequent pvcs",
  "grade i diastolic dysfunction",
  "grade ii diastolic dysfunction",
  "heart murmur",
  "heart murmur previously undiagnosed",
  "heart palpitations",
  "history of atrial fibrillation",
  "history of cardiac murmur",
  "history of coronary artery stent placement",
  "history of palpitations",
  "history of tia",
  "history of tia and stroke",
  "history of ventricular tachycardia",
  "inappropriate sinus tachycardia",
  "intermittent palpitations",
  "left leg swelling",
  "left ventricular diastolic dysfunction, nyha class 3",
  "leg edema",
  "leg edema, right",
  "leg swelling",
  "localized edema",
  "longstanding persistent atrial fibrillation",
  "lower extremity edema",
  "lymphedema of both lower extremities",
  "murmur",
  "murmur, cardiac",
  "myocardial ischemia",
  "new onset atrial fibrillation",
  "nonsustained ventricular tachycardia",
  "non-sustained ventricular tachycardia",
  "other persistent atrial fibrillation",
  "other ventricular tachycardia",
  "paf",
  "palpitation",
  "palpitations",
  "paroxysmal atrial fibrillation",
  "paroxysmal atrial fibrillation with rapid ventricular response",
  "paroxysmal ventricular tachycardia",
  "pedal edema",
  "pericardial effusion",
  "peripheral edema",
  "permanent atrial fibrillation",
  "persistent atrial fibrillation",
  "persistent atrial fibrillation with rapid ventricular response",
  "persistent cough",
  "pleural effusion",
  "pleural effusion, left",
  "premature ventricular contractions",
  "preop cardiovascular exam",
  "pre-op evaluation",
  "preop examination",
  "preop testing",
  "preoperative cardiovascular examination",
  "pre-operative cardiovascular examination",
  "preoperative clearance",
  "pre-operative clearance",
  "presence of stent in lad coronary artery",
  "pvc",
  "pvc's",
  "right leg swelling",
  "s/p coronary artery stent placement",
  "s/p insertion of non-drug eluting coronary artery stent",
  "s/p vsd repair",
  "sinus bradycardia",
  "sinus tachycardia",
  "symptomatic bradycardia",
  "systolic ejection murmur",
  "systolic murmur",
  "tachycardia",
  "tia",
  "type 1 diabetes mellitus with nonproliferative retinopathy of right eye without macular edema",
  "type 2 diabetes mellitus with both eyes affected by nonproliferative retinopathy without macular edema, without long-term current use of insulin",
  "undiagnosed cardiac murmurs",
  "vt"
];

const heartFailure = [
  "acute heart failure type",
  "chronic heart failure",
  "acute heart failure",
  "benign hypertensive heart disease without heart failure",
  "chronic heart failure type",
  "chronic heart failure with mildly reduced ejection fraction",
  "congestive heart failure, hf chronicity, heart failure type",
  "heart failure with improved ejection fraction",
  "heart failure with mid-range ejection fraction",
  "heart failure with mildly reduced ejection fraction",
  "heart failure,",
  "high output congestive heart failure",
  "hypertensive cardiomegaly with heart failure",
  "hypertensive heart and kidney disease with chronic heart failure and stage 3b chronic kidney disease",
  "hypertensive heart and kidney disease with chronic heart failure and stage 3a chronic kidney disease",
  "hypertensive heart and renal disease with heart failure",
  "hypertensive heart disease with chronic heart failure",
  "hypertensive heart disease with heart failure",
  "hypertensive heart disease without heart failure",
  "lvh due to hypertensive disease, without heart failure",
  "new onset of congestive heart failure",
  "other heart failure",
  "symptom of congestive heart failure",
  "systolic congestive heart failure, hf chronicity",
  "diastolic heart failure",
  "systolic heart failure"
];

const epAfib = [
  "atrial flutter, type",
  "new onset atrial flutter",
  "paroxysmal atrial flutter",
  "s/p ablation of atrial fibrillation",
  "status post ablation of atrial fibrillation",
  "typical atrial flutter"
];

const ep = [
  "biventricular cardiac pacemaker in situ",
  "biventricular icd in place",
  "cardiac pacemaker in situ",
  "cardiomyopathy, nonischemic",
  "cardiomyopathy,",
  "cardiomyopathy, type",
  "dilated cardiomyopathy",
  "family history of cardiomyopathy",
  "family history of hypertrophic cardiomyopathy",
  "h/o paroxysmal supraventricular tachycardia",
  "history of cardiac radiofrequency ablation",
  "history of cardiomyopathy",
  "history of paroxysmal supraventricular tachycardia",
  "hypertrophic cardiomyopathy",
  "hypertrophic obstructive cardiomyopathy",
  "icd in place",
  "icd , single, in situ",
  "ischemic cardiomyopathy",
  "ischemic dilated cardiomyopathy",
  "mobitz i atrioventricular block",
  "mobitz type 2 second degree av block",
  "nonischemic cardiomyopathy",
  "non-ischemic cardiomyopathy",
  "nonischemic dilated cardiomyopathy",
  "normally functioning cardiac pacemaker present",
  "other cardiomyopathy",
  "pacemaker",
  "paroxysmal supraventricular tachycardia",
  "peripartum cardiomyopathy",
  "presence of amulet left atrial appendage closure device",
  "presence of watchman left atrial appendage closure device",
  "primary cardiomyopathy",
  "psvt",
  "s/p ablation of ventricular arrhythmia",
  "s/p catheter ablation of slow pathway",
  "s/p icd procedure",
  "sss",
  "supraventricular tachycardia",
  "svt",
  "takotsubo cardiomyopathy",
  "wolff-parkinson-white syndrome"
];

// ========== CONFIGURATION ==========
const AFIB_WHITELIST = ["atrial fibrillation", "atrial flutter", "watchman", "left atrial appendage closure device", "amulet"];
const GENERIC_WORDS = ["ablation", "s/p", "status post", "history of", "h/o"];

// ========== HELPER FUNCTIONS ==========

// Deduplicate arrays at runtime
function deduplicate(arr) {
    return [...new Set(arr.map(item => item.toLowerCase().trim()))];
}

// Normalize text for matching
function normalize(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[,\/']/g, ' ')  // Replace punctuation with spaces
        .replace(/\s+/g, ' ')    // Collapse multiple spaces
        .trim();
}

// Expand synonyms and abbreviations
function expandSynonyms(text) {
    let expanded = text;
    
    // AFib variations
    expanded = expanded.replace(/\b(af|afib)\b/g, 'atrial fibrillation');
    expanded = expanded.replace(/\bflutter\b/g, 'atrial flutter');
    
    // SVT variations
    expanded = expanded.replace(/\bsvt\b/g, 'supraventricular tachycardia');
    expanded = expanded.replace(/\bpsvt\b/g, 'paroxysmal supraventricular tachycardia');
    
    // History/status abbreviations
    expanded = expanded.replace(/\bh\/o\b/g, 'history of');
    expanded = expanded.replace(/\bs\/p\b/g, 'status post');
    
    // Unify ischemic spelling
    expanded = expanded.replace(/\bnon-ischemic\b/g, 'nonischemic');
    
    // Device abbreviations
    expanded = expanded.replace(/\bicd\b/g, 'implantable cardioverter-defibrillator');
    expanded = expanded.replace(/\blad\b/g, 'left anterior descending');
    
    // Preop variations
    expanded = expanded.replace(/\b(preop|pre-op)\b/g, 'preoperative');
    
    // PVC variations
    expanded = expanded.replace(/\b(pvc|pvcs)\b/g, 'premature ventricular contractions');
    
    // Other abbreviations
    expanded = expanded.replace(/\bvt\b/g, 'ventricular tachycardia');
    expanded = expanded.replace(/\btia\b/g, 'transient ischemic attack');
    
    return expanded;
}

// Levenshtein distance implementation
function levenshtein(a, b) {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    
    const matrix = [];
    
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }
    
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    
    return matrix[b.length][a.length];
}

// Check if most tokens match with distance <= 1
function tokensMatch(input, candidate) {
    const inputTokens = input.split(' ').filter(t => t.length > 0);
    const candidateTokens = candidate.split(' ').filter(t => t.length > 0);
    
    if (inputTokens.length === 0 || candidateTokens.length === 0) return false;
    
    let matches = 0;
    for (const inputToken of inputTokens) {
        for (const candidateToken of candidateTokens) {
            if (levenshtein(inputToken, candidateToken) <= 1) {
                matches++;
                break;
            }
        }
    }
    
    return matches >= Math.ceil(inputTokens.length * 0.6); // Most tokens (60%+) match
}

// Match against a list with scoring
function matchList(input, list, categoryName) {
    const matches = [];
    const normalizedInput = normalize(expandSynonyms(input));
    
    for (const item of list) {
        const normalizedItem = normalize(item);
        
        // Substring match (highest priority)
        if (normalizedItem.includes(normalizedInput) || normalizedInput.includes(normalizedItem)) {
            matches.push({
                term: item,
                category: categoryName,
                score: 'substring',
                distance: 0
            });
        } else {
            // Fuzzy match
            const distance = levenshtein(normalizedInput, normalizedItem);
            if (distance <= 2 || tokensMatch(normalizedInput, normalizedItem)) {
                matches.push({
                    term: item,
                    category: categoryName,
                    score: 'fuzzy',
                    distance: distance
                });
            }
        }
    }
    
    // Sort by score type (substring first) then by distance
    matches.sort((a, b) => {
        if (a.score !== b.score) {
            return a.score === 'substring' ? -1 : 1;
        }
        return a.distance - b.distance;
    });
    
    return matches;
}

// Check AFib whitelist presence
function hasAfibWhitelist(input) {
    const normalizedInput = normalize(expandSynonyms(input));
    return AFIB_WHITELIST.some(term => normalizedInput.includes(normalize(term)));
}

// Check negative rule for ventricular ablation
function hasNegativeRule(input) {
    const normalizedInput = normalize(expandSynonyms(input));
    const hasVentricular = normalizedInput.includes('ventricular');
    const hasAblationTerms = ['ablation', 'status post', 's/p'].some(term => normalizedInput.includes(term));
    return hasVentricular && hasAblationTerms;
}

// Check if input is only generic words
function isOnlyGenericWords(input) {
    const normalizedInput = normalize(expandSynonyms(input));
    const words = normalizedInput.split(' ').filter(w => w.length > 0);
    const normalizedGeneric = GENERIC_WORDS.map(w => normalize(w));
    
    return words.length > 0 && words.every(word => 
        normalizedGeneric.some(generic => word.includes(generic) || generic.includes(word))
    );
}

// Main classification function
function classify(input) {
    if (!input || input.trim().length === 0) {
        return { category: 'Empty', matches: [], note: 'Please enter a diagnosis.' };
    }
    
    // Check for negative rule first
    if (hasNegativeRule(input)) {
        const epMatches = matchList(input, deduplicate(ep), 'EP');
        return {
            category: 'EP',
            matches: epMatches.slice(0, 3),
            note: 'Ventricular ablation procedure classified as EP (not EP-AFib).'
        };
    }
    
    // Check if only generic words
    if (isOnlyGenericWords(input)) {
        return {
            category: 'Unclear',
            matches: [],
            note: 'Generic terms alone cannot determine category. Try a more specific diagnosis.'
        };
    }
    
    // Get matches from all categories
    const allMatches = [
        ...matchList(input, deduplicate(structural), 'Structural'),
        ...matchList(input, deduplicate(ic), 'IC'),
        ...matchList(input, deduplicate(niOrIc), 'NI or IC'),
        ...matchList(input, deduplicate(heartFailure), 'Heart Failure'),
        ...matchList(input, deduplicate(epAfib), 'EP - AFib'),
        ...matchList(input, deduplicate(ep), 'EP')
    ];
    
    if (allMatches.length === 0) {
        return {
            category: 'Unclear',
            matches: [],
            note: 'No confident match found. Try a more specific term or check Manual Lookup.'
        };
    }
    
    // Apply AFib gating rules
    const epAfibMatches = allMatches.filter(m => m.category === 'EP - AFib');
    if (epAfibMatches.length > 0 && hasAfibWhitelist(input)) {
        return {
            category: 'EP - AFib',
            matches: allMatches.slice(0, 3),
            note: 'This category indicates atrial fibrillation/flutter procedures.'
        };
    }
    
    // Priority-based classification
    const priority = ['EP - AFib', 'EP', 'Structural', 'Heart Failure', 'IC', 'NI or IC'];
    
    for (const cat of priority) {
        const categoryMatches = allMatches.filter(m => m.category === cat);
        if (categoryMatches.length > 0) {
            return {
                category: cat,
                matches: allMatches.slice(0, 3),
                note: getCategoryNote(cat)
            };
        }
    }
    
    return {
        category: 'Unclear',
        matches: allMatches.slice(0, 3),
        note: 'Multiple potential matches found. Review manually or try a more specific term.'
    };
}

// Get category-specific notes
function getCategoryNote(category) {
    const notes = {
        'Structural': 'This category indicates structural heart disease clinic.',
        'IC': 'This category indicates interventional cardiology clinic.',
        'NI or IC': 'This category indicates either non-invasive or interventional cardiology clinic.',
        'Heart Failure': 'This category indicates heart failure clinic.',
        'EP - AFib': 'This category indicates electrophysiology clinic for atrial fibrillation/flutter.',
        'EP': 'This category indicates electrophysiology clinic.',
        'Unclear': 'No confident classification. Consider manual review.'
    };
    return notes[category] || 'This category indicates the recommended clinic for referral.';
}

// ========== UI FUNCTIONS ==========

// Display results
function displayResult(result) {
    const resultCard = document.getElementById('result-card');
    const categoryBadge = document.getElementById('category-badge');
    const matchedTerms = document.getElementById('matched-terms');
    const resultNote = document.getElementById('result-note');
    
    resultCard.classList.remove('hidden');
    
    // Set category badge
    categoryBadge.textContent = result.category;
    categoryBadge.className = 'category-badge ' + result.category.toLowerCase().replace(/\s/g, '-').replace(/\-/g, '-');
    
    // Display matched terms
    if (result.matches && result.matches.length > 0) {
        matchedTerms.innerHTML = `
            <h4>Matched term(s):</h4>
            ${result.matches.map(match => `
                <div class="match-item">
                    <span class="match-term">${match.term}</span>
                    <span class="match-category">[${match.category}]</span>
                    <span class="match-score">${match.score}${match.distance > 0 ? ` (d:${match.distance})` : ''}</span>
                </div>
            `).join('')}
        `;
    } else {
        matchedTerms.innerHTML = '<h4>No specific matches found</h4>';
    }
    
    // Set note
    resultNote.textContent = result.note;
}

// Populate manual lookup
function populateManualLookup() {
    const container = document.getElementById('manual-lookup-content');
    
    const categories = [
        { name: 'Structural', data: deduplicate(structural), count: deduplicate(structural).length },
        { name: 'IC', data: deduplicate(ic), count: deduplicate(ic).length },
        { name: 'NI or IC', data: deduplicate(niOrIc), count: deduplicate(niOrIc).length },
        { name: 'Heart Failure', data: deduplicate(heartFailure), count: deduplicate(heartFailure).length },
        { name: 'EP - AFib', data: deduplicate(epAfib), count: deduplicate(epAfib).length },
        { name: 'EP', data: deduplicate(ep), count: deduplicate(ep).length }
    ];
    
    container.innerHTML = categories.map(cat => `
        <div class="lookup-category">
            <h5>${cat.name} (count: ${cat.count})</h5>
            <div class="lookup-items">
                ${cat.data.map(item => `<div class="lookup-item">${item}</div>`).join('')}
            </div>
        </div>
    `).join('');
}

// Handle form submission
function handleSubmit() {
    const input = document.getElementById('diagnosis-input');
    const warning = document.getElementById('input-warning');
    const value = input.value.trim();
    
    // Clear previous warning
    warning.classList.add('hidden');
    
    if (!value) {
        warning.classList.remove('hidden');
        return;
    }
    
    const result = classify(value);
    displayResult(result);
}

// ========== EVENT LISTENERS ==========

document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('diagnosis-input');
    const checkBtn = document.getElementById('check-btn');
    const exampleBtns = document.querySelectorAll('.example-btn');
    
    // Populate manual lookup on load
    populateManualLookup();
    
    // Handle check button click
    checkBtn.addEventListener('click', handleSubmit);
    
    // Handle Enter key in input
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    });
    
    // Handle example buttons
    exampleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const example = this.dataset.example;
            input.value = example;
            handleSubmit();
        });
    });
    
    // Clear warning when user starts typing
    input.addEventListener('input', function() {
        const warning = document.getElementById('input-warning');
        warning.classList.add('hidden');
    });
});