// Background images list
const backgrounds = [
    'blue_dark.png',
    'blue_light.png',
    'green_dark.png',
    'green_light.png',
    'orange_light.png',
    'orange-dark.png',
    'purple_dark.png',
    'purple_light.png',
    'red_dark.png',
    'red_light.png',
    'yellow_dark.png',
    'yellow_light.png'
];

let currentLogo = null;
let currentLogoFile = null;
let logoSize = 50;
let logoPosition = 'center';

// DOM elements
const logoInput = document.getElementById('logoInput');
const uploadArea = document.getElementById('uploadArea');
const logoPreview = document.getElementById('logoPreview');
const previewImage = document.getElementById('previewImage');
const changeLogoBtn = document.getElementById('changeLogoBtn');
const controls = document.getElementById('controls');
const previewsGrid = document.getElementById('previewsGrid');
const sizeSlider = document.getElementById('logoSize');
const sizeValue = document.getElementById('sizeValue');
const positionSelect = document.getElementById('logoPosition');

// Upload area click handler
uploadArea.addEventListener('click', () => {
    logoInput.click();
});

// Logo input change handler
logoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        currentLogoFile = file;
        loadLogo(file);
    }
});

// Change logo button
changeLogoBtn.addEventListener('click', () => {
    logoInput.click();
});

// Size slider
sizeSlider.addEventListener('input', (e) => {
    logoSize = parseInt(e.target.value);
    sizeValue.textContent = `${logoSize}%`;
    if (currentLogo) {
        updateAllPreviews();
    }
});

// Position select (if it exists)
if (positionSelect) {
    positionSelect.addEventListener('change', (e) => {
        logoPosition = e.target.value;
        if (currentLogo) {
            updateAllPreviews();
        }
    });
}

// Drag and drop handlers
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        // Check if it's an image file
        if (file.type.startsWith('image/')) {
            loadLogo(file);
        } else {
            alert('Please drop an image file.');
        }
    }
});

// Prevent default drag behaviors on the document
document.addEventListener('dragover', (e) => {
    e.preventDefault();
});

document.addEventListener('drop', (e) => {
    e.preventDefault();
});

// Paste handler for clipboard images
document.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    
    // Look for image in clipboard
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.indexOf('image') !== -1) {
            e.preventDefault();
            const blob = item.getAsFile();
            if (blob) {
                // Create a File-like object with a name for download purposes
                const file = new File([blob], 'pasted-image.png', { type: blob.type });
                loadLogo(file);
            }
            break;
        }
    }
});

// Load logo function
function loadLogo(file) {
    currentLogoFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            currentLogo = img;
            previewImage.src = e.target.result;
            logoPreview.style.display = 'block';
            uploadArea.style.display = 'none';
            controls.style.display = 'flex';
            generatePreviews();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Generate previews for all backgrounds
function generatePreviews() {
    previewsGrid.innerHTML = '';
    
    backgrounds.forEach(backgroundName => {
        const card = document.createElement('div');
        card.className = 'preview-card';
        
        const title = document.createElement('h3');
        title.textContent = backgroundName.replace('.png', '').replace('_', ' ').replace('-', ' ');
        
        const canvasContainer = document.createElement('div');
        // Add dark background class if background name contains "_dark" or "-dark"
        const isDark = backgroundName.includes('_dark') || backgroundName.includes('-dark');
        canvasContainer.className = isDark 
            ? 'preview-canvas-container dark-background' 
            : 'preview-canvas-container';
        
        const canvas = document.createElement('canvas');
        canvas.className = 'preview-canvas';
        canvas.width = 800;
        canvas.height = 800;
        
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'download-btn';
        downloadBtn.innerHTML = `
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            Download PNG
        `;
        
        card.appendChild(title);
        canvasContainer.appendChild(canvas);
        card.appendChild(canvasContainer);
        card.appendChild(downloadBtn);
        previewsGrid.appendChild(card);
        
        // Load background and composite
        loadBackgroundAndComposite(backgroundName, canvas, downloadBtn);
    });
    
    previewsGrid.style.display = 'grid';
}

// Load background and composite with logo
function loadBackgroundAndComposite(backgroundName, canvas, downloadBtn) {
    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.onload = () => {
        const ctx = canvas.getContext('2d');
        
        // Draw background
        ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
        
        // Draw logo if available
        if (currentLogo) {
            drawLogoOnCanvas(ctx, canvas.width, canvas.height);
        }
        
        // Set up download handler
        downloadBtn.onclick = () => {
            downloadCanvas(canvas, backgroundName);
        };
    };
    bgImg.src = `assets/images/backgrounds/${backgroundName}`;
}

// Draw logo on canvas
function drawLogoOnCanvas(ctx, canvasWidth, canvasHeight) {
    if (!currentLogo) return;
    
    // Calculate logo size based on percentage
    const maxDimension = Math.min(canvasWidth, canvasHeight);
    const logoWidth = (maxDimension * logoSize) / 100;
    const logoHeight = (maxDimension * logoSize) / 100;
    
    // Maintain aspect ratio
    const logoAspect = currentLogo.width / currentLogo.height;
    let finalWidth = logoWidth;
    let finalHeight = logoWidth / logoAspect;
    
    if (finalHeight > logoHeight) {
        finalHeight = logoHeight;
        finalWidth = logoHeight * logoAspect;
    }
    
    // Calculate position
    let x, y;
    switch (logoPosition) {
        case 'top-left':
            x = canvasWidth * 0.1;
            y = canvasHeight * 0.1;
            break;
        case 'top-right':
            x = canvasWidth - finalWidth - (canvasWidth * 0.1);
            y = canvasHeight * 0.1;
            break;
        case 'bottom-left':
            x = canvasWidth * 0.1;
            y = canvasHeight - finalHeight - (canvasHeight * 0.1);
            break;
        case 'bottom-right':
            x = canvasWidth - finalWidth - (canvasWidth * 0.1);
            y = canvasHeight - finalHeight - (canvasHeight * 0.1);
            break;
        case 'center':
        default:
            x = (canvasWidth - finalWidth) / 2;
            y = (canvasHeight - finalHeight) / 2;
            break;
    }
    
    // Draw logo
    ctx.drawImage(currentLogo, x, y, finalWidth, finalHeight);
}

// Update all previews
function updateAllPreviews() {
    const cards = document.querySelectorAll('.preview-card');
    cards.forEach((card, index) => {
        const canvas = card.querySelector('.preview-canvas');
        const ctx = canvas.getContext('2d');
        const bgImg = new Image();
        bgImg.crossOrigin = 'anonymous';
        bgImg.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
            if (currentLogo) {
                drawLogoOnCanvas(ctx, canvas.width, canvas.height);
            }
        };
        // Use the original background name from the backgrounds array
        bgImg.src = `assets/images/backgrounds/${backgrounds[index]}`;
    });
}

// Download canvas as PNG
function downloadCanvas(canvas, backgroundName) {
    canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const logoName = currentLogoFile?.name.replace(/\.[^/.]+$/, '') || logoInput.files[0]?.name.replace(/\.[^/.]+$/, '') || 'logo';
        const bgName = backgroundName.replace('.png', '');
        a.download = `${logoName}_${bgName}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 'image/png');
}

