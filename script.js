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

    if (type === 'linear') {
        configs = [
            { id: 'c-a', label: 'a (Slope)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (Intercept)', placeholder: 'Enter b' }
        ];
    } else if (type === 'quadratic') {
        configs = [
            { id: 'c-a', label: 'a (x²)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (Constant)', placeholder: 'Enter c' }
        ];
    } else if (type === 'cubic') {
        configs = [
            { id: 'c-a', label: 'a (x³)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x²)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (x)', placeholder: 'Enter c' },
            { id: 'c-d', label: 'd (Constant)', placeholder: 'Enter d' }
        ];
    } else if (type === 'quartic') {
        configs = [
            { id: 'c-a', label: 'a (x⁴)', placeholder: 'Enter a' },
            { id: 'c-b', label: 'b (x³)', placeholder: 'Enter b' },
            { id: 'c-c', label: 'c (x²)', placeholder: 'Enter c' },
            { id: 'c-d', label: 'd (x)', placeholder: 'Enter d' },
            { id: 'c-e', label: 'e (Constant)', placeholder: 'Enter e' }
        ];
    }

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

    configs.forEach(conf => {
        const input = document.getElementById(conf.id);
        if (input) input.addEventListener('input', updatePolyEquationPreview);
    });
    updatePolyEquationPreview();
}

function updatePolyEquationPreview() {
    const type = document.getElementById('poly-type').value;
    const preview = document.getElementById('poly-equation-preview');
    if (!preview) return;

    const getVal = (id, char) => {
        const el = document.getElementById(id);
        return (el && el.value !== '') ? el.value : `<span class='text-blue-400'>${char}</span>`;
    };

    let html = "";
    if (type === 'linear') html = `f(x) = ${getVal('c-a', 'a')}x + ${getVal('c-b', 'b')}`;
    else if (type === 'quadratic') html = `f(x) = ${getVal('c-a', 'a')}x² + ${getVal('c-b', 'b')}x + ${getVal('c-c', 'c')}`;
    else if (type === 'cubic') html = `f(x) = ${getVal('c-a', 'a')}x³ + ${getVal('c-b', 'b')}x² + ${getVal('c-c', 'c')}x + ${getVal('c-d', 'd')}`;
    else if (type === 'quartic') html = `f(x) = ${getVal('c-a', 'a')}x⁴ + ... + ${getVal('c-e', 'e')}`;

    preview.innerHTML = html;
}

function calculatePoly() {
    const type = document.getElementById('poly-type').value;
    const xInput = document.getElementById('poly-x');
    const x = parseFloat(xInput ? xInput.value : 0);
    const resultBox = document.getElementById('poly-result');
    const equationDisplay = document.getElementById('poly-equation-display');

    if (isNaN(x)) {
        if(resultBox) resultBox.innerText = "Enter x";
        return;
    }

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
    } else if (type === 'quadratic') {
        const a = getVal('c-a'); b = getVal('c-b'); c = getVal('c-c');
        result = (a * x * x) + (b * x) + c;
        eqString = `${a}(${x})² + ${b}(${x}) + ${c}`;
    } else if (type === 'cubic') {
        const a = getVal('c-a'); b = getVal('c-b'); c = getVal('c-c'); d = getVal('c-d');
        result = (a * Math.pow(x, 3)) + (b * Math.pow(x, 2)) + (c * x) + d;
        eqString = `${a}(${x})³ + ...`;
    } else if (type === 'quartic') {
        const a = getVal('c-a'); b = getVal('c-b'); c = getVal('c-c'); d = getVal('c-d'); e = getVal('c-e');
        result = (a * Math.pow(x, 4)) + (b * Math.pow(x, 3)) + (c * Math.pow(x, 2)) + (d * x) + e;
        eqString = `${a}(${x})⁴ + ...`;
    }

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

    let angle = (B * xInput) + C;
    if (unit === 'deg') angle = angle * (Math.PI / 180);

    let result = 0;
    if (func === 'sin') result = A * Math.sin(angle);
    if (func === 'cos') result = A * Math.cos(angle);
    if (func === 'tan') result = A * Math.tan(angle);

    if (resultBox) resultBox.innerText = parseFloat(result.toFixed(6));
}

// --- NEW CUSTOM SOLVER LOGIC ---
function calculateCustom() {
    const eqInput = document.getElementById('custom-eq');
    const xInput = document.getElementById('custom-x');
    const resultBox = document.getElementById('custom-result');
    const errorBox = document.getElementById('custom-error');

    // Reset UI
    resultBox.innerText = "---";
    errorBox.classList.add('hidden');
    resultBox.classList.remove('text-red-400');
    resultBox.classList.add('text-emerald-400');

    if (!eqInput || !xInput) return;

    let expression = eqInput.value;
    const xVal = parseFloat(xInput.value);

    // --- CLEANUP LOGIC FOR COPIED EQUATIONS ---

    // 1. Remove anything after '=' (e.g., "x^2 - 4 = 0" -> "x^2 - 4")
    if (expression.includes('=')) {
        expression = expression.split('=')[0];
    }

    // 2. Unicode Replacements
    expression = expression.replace(/𝑥/g, 'x'); 
    expression = expression.replace(/[−–]/g, '-');
    expression = expression.replace(/×/g, '*');
    expression = expression.replace(/÷/g, '/');

    // 3. Remove ALL whitespace
    // Handles "s i n 4" -> "sin4", "x \n 2" -> "x2"
    expression = expression.replace(/\s+/g, '');

    // 4. LaTeX specific cleanup
    // Remove \( and \) wrappers
    expression = expression.replace(/\\\(/g, '').replace(/\\\)/g, '');
    
    // Handle Fractions: \frac{a}{b} -> ((a)/(b))
    // We loop to handle nested fractions or multiple fractions
    while (expression.includes('\\frac')) {
        expression = expression.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))');
    }

    // 5. Inverse Trig special case (sin^{-1} -> asin)
    // Needs to happen before general trig power heuristic
    expression = expression.replace(/sin\^\{-1\}/g, 'asin');
    expression = expression.replace(/cos\^\{-1\}/g, 'acos');
    expression = expression.replace(/tan\^\{-1\}/g, 'atan');

    // 6. Trig Power Heuristic: sin4(x) -> (sin(x))^4
    // Matches "sin", "cos", or "tan", followed by a digit, followed by "("
    // We explicitly wrap the whole thing in parenthesis to ensure correct mathematical order
    expression = expression.replace(/(sin|cos|tan)(\d+)\(([^)]+)\)/g, '($1($3))^$2');

    // 7. Implicit Power Heuristic: x followed immediately by digit -> x^digit
    // "x4" -> "x^4"
    expression = expression.replace(/x(\d+)/g, 'x^$1');

    // 8. General LaTeX/Syntax cleanup
    // Replace remaining {} with ()
    expression = expression.replace(/\{/g, '(').replace(/\}/g, ')');
    // Remove backslashes (e.g. \sin -> sin)
    expression = expression.replace(/\\/g, '');


    if (expression === "") {
        showError("Please enter an equation");
        return;
    }
    if (isNaN(xVal)) {
        showError("Please enter a valid number for x");
        return;
    }

    try {
        const scope = {
            x: xVal,
            e: Math.E,
            pi: Math.PI,
            ln: math.log,     // Natural Logarithm
            log: math.log10,  // Base 10 Logarithm (Calculator standard)
            exp: math.exp     // Exponential function
        };

        const result = math.evaluate(expression, scope);
        
        if (typeof result === 'object') {
            resultBox.innerText = result.toString();
        } else {
            resultBox.innerText = parseFloat(result.toFixed(6));
        }

    } catch (err) {
        showError("Invalid equation syntax");
        console.error(err);
    }
}

function showError(msg) {
    const resultBox = document.getElementById('custom-result');
    const errorBox = document.getElementById('custom-error');
    
    resultBox.innerText = "Error";
    resultBox.classList.remove('text-emerald-400');
    resultBox.classList.add('text-red-400');
    
    errorBox.innerText = msg;
    errorBox.classList.remove('hidden');
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Poly Init
    const polyTypeSelect = document.getElementById('poly-type');
    if (polyTypeSelect) {
        polyTypeSelect.addEventListener('change', function() {
            updatePolyInputs(this.value);
        });
        updatePolyInputs(polyTypeSelect.value);
    }

    // 2. Trig Init
    ['trig-func', 'trig-a', 'trig-b', 'trig-c'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updateTrigPreview);
    });
    updateTrigPreview();
});