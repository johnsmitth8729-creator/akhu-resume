// Automatic date setup
const dateSpan = document.getElementById('currentDate');
const now = new Date();
dateSpan.innerText = String(now.getDate()).padStart(2, '0') + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + now.getFullYear();

// Toggle publications visibility
document.getElementById('togglePublications').addEventListener('change', function(e) {
    const section = document.getElementById('publications-section');
    if (e.target.checked) {
        section.classList.remove('hidden');
    } else {
        section.classList.add('hidden');
    }
});

// Profile Photo handling
document.getElementById('photoUpload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('personalPhoto').src = event.target.result;
            showToast('Personal profile photo updated!', 'success');
        };
        reader.readAsDataURL(file);
    } else if (file) {
        showToast('Please select a valid image file.', 'warning');
    }
});

// Dynamic generic row item add
function addItem(listId) {
    const list = document.getElementById(listId);
    const li = document.createElement('li');
    li.className = 'group flex items-start gap-2 justify-between';
    li.innerHTML = `
        <div class="flex items-start gap-2 w-full">
            <span contenteditable="true" class="font-medium focus:bg-white w-full">New item - click to edit...</span>
        </div>
        <button onclick="this.parentElement.remove()" class="no-print opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 ml-2 transition-opacity"><i class="fa-solid fa-trash-can text-xs"></i></button>
    `;
    list.appendChild(li);
    li.querySelector('span[contenteditable="true"]').focus();
}

// Academic Education block insert
function addEducationItem() {
    const container = document.getElementById('education-container');
    const div = document.createElement('div');
    div.className = 'group relative bg-slate-50 hover:bg-slate-100/70 p-2.5 rounded-lg transition-all';
    div.innerHTML = `
        <button onclick="this.parentElement.remove()" class="no-print absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"><i class="fa-solid fa-trash-can text-xs"></i></button>
        <div class="flex justify-between items-start flex-wrap gap-2">
            <h4 contenteditable="true" class="font-bold text-slate-800 text-sm">Institution Name</h4>
            <span contenteditable="true" class="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">Years</span>
        </div>
        <p contenteditable="true" class="text-xs text-slate-600 font-medium mt-0.5">Specialization / Major</p>
    `;
    container.appendChild(div);
    div.querySelector('h4').focus();
}

// Job Experience block insert
function addExperienceItem() {
    const container = document.getElementById('experience-container');
    const div = document.createElement('div');
    div.className = 'group relative bg-slate-50 hover:bg-slate-100/70 p-2.5 rounded-lg transition-all';
    div.innerHTML = `
        <button onclick="this.parentElement.remove()" class="no-print absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"><i class="fa-solid fa-trash-can text-xs"></i></button>
        <div class="flex justify-between items-start flex-wrap gap-2">
            <h4 contenteditable="true" class="font-bold text-slate-800 text-sm">University or Company Name</h4>
            <span contenteditable="true" class="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Years</span>
        </div>
        <p contenteditable="true" class="text-xs text-slate-600 font-medium mt-0.5">Job Title / Role</p>
    `;
    container.appendChild(div);
    div.querySelector('h4').focus();
}

// Publication block insert
function addPublicationItem() {
    const container = document.getElementById('publications-container');
    const div = document.createElement('div');
    div.className = 'group relative bg-slate-50 hover:bg-slate-100/70 p-2.5 rounded-lg transition-all';
    div.innerHTML = `
        <button onclick="this.parentElement.remove()" class="no-print absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"><i class="fa-solid fa-trash-can text-xs"></i></button>
        <div class="flex justify-between items-start flex-wrap gap-2">
            <h4 contenteditable="true" class="font-bold text-slate-800 text-sm">"Publication Title"</h4>
            <span contenteditable="true" class="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">Year</span>
        </div>
        <p contenteditable="true" class="text-xs text-slate-600 font-medium mt-0.5">Journal / Publisher Details</p>
    `;
    container.appendChild(div);
    div.querySelector('h4').focus();
}

// PROGRAMMATIC HIGH-FIDELITY PDF DOWNLOAD USING html2pdf.js WITH SCROLL OFFSET FIX
function downloadA4PortraitPDF() {
    showToast('Assembling PDF document blocks...', 'success');
    const element = document.getElementById('cv-document');
    
    // Temporarily add pdf-mode to apply print styling
    element.classList.add('pdf-mode');

    const name = document.getElementById('val-name')?.innerText || 'CV';
    const opt = {
        margin:       20,
        filename:     `${name.replace(/\s+/g, '_')}_Al_Khwarizmi_CV.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { 
            scale: 2, 
            useCORS: true, 
            logging: false,
            scrollY: 0, // CRITICAL FIX: prevents blank space at top of PDF when scrolled down
            scrollX: 0 
        },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak:    { mode: ['css', 'legacy'] }
    };

    // Generate and download the PDF
    html2pdf().set(opt).from(element).save().then(() => {
        element.classList.remove('pdf-mode');
        showToast('PDF Document downloaded successfully!', 'success');
    }).catch(err => {
        console.error('PDF Generation Error:', err);
        element.classList.remove('pdf-mode');
        showToast('Error generating PDF document.', 'warning');
    });
}



function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.innerText = message;
    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
        toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3000);
}

// SIGNATURE CANVAS IMPLEMENTATION
const sigCanvas = document.getElementById('signatureCanvas');
const sigCtx = sigCanvas.getContext('2d');
let sigDrawing = false;

// Royal blue ink color
sigCtx.strokeStyle = '#1d4ed8'; 
sigCtx.lineWidth = 2.5;
sigCtx.lineCap = 'round';
sigCtx.lineJoin = 'round';

function getSigPos(e) {
    const rect = sigCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: (clientX - rect.left) * (sigCanvas.width / rect.width),
        y: (clientY - rect.top) * (sigCanvas.height / rect.height)
    };
}

function startSigDrawing(e) {
    sigDrawing = true;
    sigCtx.beginPath();
    const pos = getSigPos(e);
    sigCtx.moveTo(pos.x, pos.y);
    e.preventDefault();
}

function drawSig(e) {
    if (!sigDrawing) return;
    const pos = getSigPos(e);
    sigCtx.lineTo(pos.x, pos.y);
    sigCtx.stroke();
    e.preventDefault();
}

function stopSigDrawing() {
    sigDrawing = false;
}

// Mouse listeners
sigCanvas.addEventListener('mousedown', startSigDrawing);
sigCanvas.addEventListener('mousemove', drawSig);
window.addEventListener('mouseup', stopSigDrawing);

// Touch listeners for mobile
sigCanvas.addEventListener('touchstart', startSigDrawing, { passive: false });
sigCanvas.addEventListener('touchmove', drawSig, { passive: false });
window.addEventListener('touchend', stopSigDrawing);

function clearSignature() {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    showToast('Signature cleared!', 'success');
}
