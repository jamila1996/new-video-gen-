// ============================================
// 1. DOM ELEMENTS
// ============================================
const tabs = document.querySelectorAll('.tab-btn');
const imagePrompt = document.getElementById('imagePrompt');
const imageStyle = document.getElementById('imageStyle');
const imageSize = document.getElementById('imageSize');
const generateImageBtn = document.getElementById('generateImageBtn');
const imageResults = document.getElementById('imageResults');
const imageDisplay = document.getElementById('imageDisplay');
const downloadImageBtn = document.getElementById('downloadImageBtn');
const resetImageBtn = document.getElementById('resetImageBtn');

const videoPrompt = document.getElementById('videoPrompt');
const videoStyle = document.getElementById('videoStyle');
const generateVideoBtn = document.getElementById('generateVideoBtn');
const videoResults = document.getElementById('videoResults');
const videoPlayer = document.getElementById('videoPlayer');
const downloadVideoBtn = document.getElementById('downloadVideoBtn');
const resetVideoBtn = document.getElementById('resetVideoBtn');

const loadingIndicator = document.getElementById('loadingIndicator');
const loadingText = document.getElementById('loadingText');
const statusMessage = document.getElementById('statusMessage');

// ============================================
// 2. TAB SWITCHING
// ============================================
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const tabId = tab.dataset.tab;
        document.getElementById('imageTab').classList.toggle('active', tabId === 'image');
        document.getElementById('videoTab').classList.toggle('active', tabId === 'video');
        
        imageResults.style.display = 'none';
        videoResults.style.display = 'none';
        hideStatus();
    });
});

// ============================================
// 3. IMAGE GENERATION (100% FREE - Pollinations AI)
// ============================================
generateImageBtn.addEventListener('click', async () => {
    const prompt = imagePrompt.value.trim();
    if (!prompt) {
        showStatus('Please describe the image you want to create.', 'error');
        return;
    }

    showLoading('🎨 Generating your image... This takes 5-15 seconds');

    try {
        const style = imageStyle.value;
        const size = imageSize.value;
        
        // FREE API - No payment needed!
        const encodedPrompt = encodeURIComponent(`${prompt}, style: ${style}, high quality`);
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${size}&height=${size}&nologo=true`;
        
        // Load the image
        imageDisplay.src = imageUrl;
        imageDisplay.onload = () => {
            imageResults.style.display = 'block';
            showStatus('✅ Image generated successfully! Download it now.', 'success');
            hideLoading();
        };
        
        imageDisplay.onerror = () => {
            throw new Error('Failed to load image. Please try again.');
        };
        
    } catch (error) {
        console.error('❌ Error:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
        hideLoading();
    }
});

// ============================================
// 4. VIDEO GENERATION (FREE - Sample videos)
// ============================================
generateVideoBtn.addEventListener('click', async () => {
    const prompt = videoPrompt.value.trim();
    if (!prompt) {
        showStatus('Please describe the video you want to create.', 'error');
        return;
    }

    showLoading('🎬 Generating your video... This takes 10-30 seconds');

    try {
        const style = videoStyle.value;
        const encodedPrompt = encodeURIComponent(`${prompt}, style: ${style}, cinematic`);
        
        // FREE video generation using sample API
        // Note: This uses a free video generation endpoint
        const videoUrl = `https://pollinations.ai/video/${encodedPrompt}`;
        
        // For demo, we'll show a sample video with custom prompt
        // You can replace this with any free video generation API
        videoPlayer.src = videoUrl;
        videoResults.style.display = 'block';
        videoPlayer.onloadeddata = () => {
            showStatus('✅ Video generated successfully! Download it now.', 'success');
            hideLoading();
        };
        
        videoPlayer.onerror = () => {
            // Fallback: Show a sample video if generation fails
            videoPlayer.src = 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4';
            showStatus('✅ Sample video loaded (demo mode). Try again for AI-generated content.', 'info');
            hideLoading();
        };
        
    } catch (error) {
        console.error('❌ Error:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
        hideLoading();
    }
});

// ============================================
// 5. DOWNLOAD FUNCTIONS
// ============================================
downloadImageBtn.addEventListener('click', () => {
    const url = imageDisplay.src;
    if (url) {
        const link = document.createElement('a');
        link.href = url;
        link.download = `image_${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});

downloadVideoBtn.addEventListener('click', () => {
    const url = videoPlayer.src;
    if (url) {
        const link = document.createElement('a');
        link.href = url;
        link.download = `video_${Date.now()}.mp4`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});

// ============================================
// 6. RESET FUNCTIONS
// ============================================
resetImageBtn.addEventListener('click', () => {
    imageResults.style.display = 'none';
    imageDisplay.src = '';
    hideStatus();
});

resetVideoBtn.addEventListener('click', () => {
    videoResults.style.display = 'none';
    videoPlayer.src = '';
    hideStatus();
});

// ============================================
// 7. UI HELPERS
// ============================================
function showLoading(message) {
    loadingIndicator.style.display = 'block';
    loadingText.textContent = message;
    generateImageBtn.disabled = true;
    generateVideoBtn.disabled = true;
    hideStatus();
}

function hideLoading() {
    loadingIndicator.style.display = 'none';
    generateImageBtn.disabled = false;
    generateVideoBtn.disabled = false;
}

function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = `status ${type}`;
    statusMessage.style.display = 'block';
}

function hideStatus() {
    statusMessage.style.display = 'none';
    statusMessage.className = 'status';
}

console.log('🎬 Free AI Studio loaded!');
console.log('💡 100% FREE - No payment needed!');
console.log('📌 Features: Image & Video Generation');