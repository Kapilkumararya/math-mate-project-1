// --- Navigation ---
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('fade-in');
    });

    // Show selected page
    const selected = document.getElementById(pageId);
    if (selected) {
        selected.classList.remove('hidden');
        selected.classList.add('fade-in');
    }
}

// --- Polynomial Logic ---

function updatePolyInputs(type) {
    const container = document.getElementById('coeff-container');
    if (!container) return;
    
    container.innerHTML = ''; // Clear existing inputs
    
    let configs = [];

    // Define coefficients based on equation type
    // ax + b
    if (type === 'linear') {
        configs = [
            { id: 'c-a', label: 'a (Slope)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (Intercept)', placeholder: 'Enter b' }
        ];
    } 
    // ax^2 + bx + c
    else if (type === 'quadratic') {
        configs = [
            { id: 'c-a', label: 'a (x²)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (Constant)', placeholder: 'Enter c' }
        ];
    } 
    // ax^3 + bx^2 + cx + d
    else if (type === 'cubic') {
        configs = [
            { id: 'c-a', label: 'a (x³)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x²)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (x)', placeholder: 'Enter c' },
            { id: 'c-d', label: 'd (Constant)', placeholder: 'Enter d' }
        ];
    } 
    // ax^4 + bx^3 + cx^2 + dx + e
    else if (type === 'quartic') {
        configs = [
            { id: 'c-a', label: 'a (x⁴)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x³)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (x²)', placeholder: 'Enter c' },
            { id: 'c-d', label: 'd (x)', placeholder: 'Enter d' },
            { id: 'c-e', label: 'e (Constant)', placeholder: 'Enter e' }
        ];
    }

    // Generate HTML for inputs
    configs.forEach(conf => {
        const div = document.createElement('div');
        div.className = 'input-group flex flex-col';
        div.innerHTML = `
            <label class="text-xs text-slate-400 mb-1 font-bold ml-1">${conf.label}</label>
            <input type="number" id="${conf.id}" placeholder="${conf.placeholder}" 
                   class="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-white focus:outline-none transition-all w-full">
        `;
        container.appendChild(div);
    });

    // Add listeners to new inputs for dynamic preview
    configs.forEach(conf => {
        const input = document.getElementById(conf.id);
        if (input) {
            input.addEventListener('input', updatePolyEquationPreview);
        }
    });

    // Initial preview update
    updatePolyEquationPreview();
}

function updatePolyEquationPreview() {
    const type = document.getElementById('poly-type').value;
    const preview = document.getElementById('poly-equation-preview');
    if (!preview) return;

    // Helper to get value or default placeholder with color
    const getVal = (id, char) => {
        const el = document.getElementById(id);
        // If input has value, return it. Otherwise return blue colored character placeholder
        return (el && el.value !== '') ? el.value : `<span class='text-blue-400'>${char}</span>`;
    };

    let html = "";

    if (type === 'linear') {
        html = `f(x) = ${getVal('c-a', 'a')}x + ${getVal('c-b', 'b')}`;
    } 
    else if (type === 'quadratic') {
        html = `f(x) = ${getVal('c-a', 'a')}x² + ${getVal('c-b', 'b')}x + ${getVal('c-c', 'c')}`;
    } 
    else if (type === 'cubic') {
        html = `f(x) = ${getVal('c-a', 'a')}x³ + ${getVal('c-b', 'b')}x² + ${getVal('c-c', 'c')}x + ${getVal('c-d', 'd')}`;
    } 
    else if (type === 'quartic') {
        html = `f(x) = ${getVal('c-a', 'a')}x⁴ + ${getVal('c-b', 'b')}x³ + ${getVal('c-c', 'c')}x² + ${getVal('c-d', 'd')}x + ${getVal('c-e', 'e')}`;
    }

    preview.innerHTML = html;
}

function calculatePoly() {
    const type = document.getElementById('poly-type').value;
    const xInput = document.getElementById('poly-x');
    const x = parseFloat(xInput ? xInput.value : 0);
    const resultBox = document.getElementById('poly-result');
    const equationDisplay = document.getElementById('poly-equation-display');

    if (isNaN(x)) {
        resultBox.innerText = "Enter x";
        return;
    }

    // Helper to safely get value or default to 0
    const getVal = (id) => {
        const el = document.getElementById(id);
        return el ? (parseFloat(el.value) || 0) : 0;
    };

    let result = 0;
    let eqString = "";

    if (type === 'linear') {
        const a = getVal('c-a');
        const b = getVal('c-b');
        result = (a * x) + b;
        eqString = `${a}(${x}) + ${b}`;
    } 
    else if (type === 'quadratic') {
        const a = getVal('c-a');
        const b = getVal('c-b');
        const c = getVal('c-c');
        result = (a * x * x) + (b * x) + c;
        eqString = `${a}(${x})² + ${b}(${x}) + ${c}`;
    } 
    else if (type === 'cubic') {
        const a = getVal('c-a');
        const b = getVal('c-b');
        const c = getVal('c-c');
        const d = getVal('c-d');
        result = (a * Math.pow(x, 3)) + (b * Math.pow(x, 2)) + (c * x) + d;
        eqString = `${a}(${x})³ + ... + ${d}`;
    } 
    else if (type === 'quartic') {
        const a = getVal('c-a');
        const b = getVal('c-b');
        const c = getVal('c-c');
        const d = getVal('c-d');
        const e = getVal('c-e');
        result = (a * Math.pow(x, 4)) + (b * Math.pow(x, 3)) + (c * Math.pow(x, 2)) + (d * x) + e;
        eqString = `${a}(${x})⁴ + ... + ${e}`;
    }

    // Display
    if (equationDisplay) equationDisplay.innerText = `Evaluating: ${eqString}`;
    if (resultBox) resultBox.innerText = parseFloat(result.toFixed(6));
}


// --- Trigonometric Logic ---
function updateTrigPreview() {
    const funcEl = document.getElementById('trig-func');
    const aEl = document.getElementById('trig-a');
    const bEl = document.getElementById('trig-b');
    const cEl = document.getElementById('trig-c');
    const previewEl = document.getElementById('trig-preview');

    if (!funcEl || !previewEl) return;

    const func = funcEl.value;
    const a = (aEl && aEl.value) ? aEl.value : 'A';
    const b = (bEl && bEl.value) ? bEl.value : 'B';
    const c = (cEl && cEl.value) ? cEl.value : 'C';
    
    previewEl.innerHTML = `f(x) = ${a} ${func}( ${b}x + ${c} )`;
}

function calculateTrig() {
    const func = document.getElementById('trig-func').value;
    const xInput = parseFloat(document.getElementById('trig-x').value);
    
    const unitEl = document.querySelector('input[name="angle-unit"]:checked');
    const unit = unitEl ? unitEl.value : 'deg';
    
    // Coefficients
    const getVal = (id, def) => {
        const el = document.getElementById(id);
        return el ? (parseFloat(el.value) || def) : def;
    };

    const A = getVal('trig-a', 1);
    const B = getVal('trig-b', 1);
    const C = getVal('trig-c', 0);

    const resultBox = document.getElementById('trig-result');

    if (isNaN(xInput)) {
        if (resultBox) resultBox.innerText = "Enter x";
        return;
    }

    // Prepare the angle (Bx + C)
    let angle = (B * xInput) + C;

    // Convert to radians if user selected Degrees
    if (unit === 'deg') {
        angle = angle * (Math.PI / 180);
    }

    let result = 0;
    if (func === 'sin') result = A * Math.sin(angle);
    if (func === 'cos') result = A * Math.cos(angle);
    if (func === 'tan') result = A * Math.tan(angle);

    if (resultBox) resultBox.innerText = parseFloat(result.toFixed(6));
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Polynomial Type Listener
    const polyTypeSelect = document.getElementById('poly-type');
    if (polyTypeSelect) {
        polyTypeSelect.addEventListener('change', function() {
            updatePolyInputs(this.value);
        });
        // Initial call to set up the default view
        updatePolyInputs(polyTypeSelect.value);
    }

    // 2. Initialize Trigonometry Listeners
    const trigInputs = ['trig-func', 'trig-a', 'trig-b', 'trig-c'];
    trigInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updateTrigPreview);
    });
    // Initial preview
    updateTrigPreview();
});