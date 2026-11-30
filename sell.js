const form = document.getElementById('sellForm');
const photos = document.getElementById('productPhotos');
const preview = document.getElementById('photoPreview');
let urls = [];
form.addEventListener('submit', function(event) {
    event.preventDefault();
    document.getElementById('sellStatus').textContent = 'Demo complete! Your submission is ready for review. Nothing was sent.';
});
photos.addEventListener('change', function() {
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
    preview.replaceChildren();
    const files = Array.from(photos.files);
    const valid = files.length <= 8 && files.every(file => ['image/jpeg','image/png','image/webp'].includes(file.type) && file.size <= 10 * 1024 * 1024);
    photos.setCustomValidity(valid ? '' : 'Choose up to eight JPG, PNG or WEBP photos, each under 10 MB.');
    if (!valid) { photos.reportValidity(); return; }
    files.forEach(file => {
        const img = document.createElement('img');
        const url = URL.createObjectURL(file);
        urls.push(url);
        img.src = url;
        img.alt = 'Product photo preview';
        preview.appendChild(img);
    });
});
document.getElementById('submitItem').disabled = false;
