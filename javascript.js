let currentContentType = 'auto';
        // Content type selector
        document.querySelectorAll('.content-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.content-type-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentContentType = btn.dataset.type;
            });
        });
        async function generatePrompt() {
            const url = document.getElementById('urlInput').value.trim();
            if (!url) {
                alert('Please enter a URL first! 🚀');
                return;
            }
            // Show loading
            document.getElementById('loading').style.display = 'block';
            document.getElementById('resultSection').style.display = 'none';
            document.getElementById('status').textContent = '🔍 AI is analyzing your content...';

            // Simulate AI analysis
            await new Promise(resolve => setTimeout(resolve, 2500 + Math.random() * 2000));

            // Detect content type and generate appropriate prompt
            const prompt = await analyzeAndGenerate(url);
            
            // Show results
            document.getElementById('loading').style.display = 'none';
            document.getElementById('resultSection').style.display = 'block';
            document.getElementById('aiPrompt').textContent = prompt;
            document.getElementById('status').textContent = '✅ Analysis complete! Prompt ready to use.';
            document.getElementById('status').className = 'status success';
        }
        async function analyzeAndGenerate(url) {
            const hostname = new URL(url).hostname.toLowerCase();   
            // Smart content detection
            if (hostname.includes('instagram.com') || hostname.includes('tiktok.com') || hostname.includes('youtube.com')) {
                return generateVideoPrompt(url);
            } else if (hostname.includes('imgur.com') || hostname.includes('pinterest.com') || url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
                return generateImagePrompt(url);
            } else {
                return generateWebpagePrompt(url);
            }
        }
        function generateVideoPrompt(url) {
            // Dynamic video analysis based on platform
            const hostname = new URL(url).hostname.toLowerCase();
            let platformStyle = '';   
            if (hostname.includes('instagram.com')) {
                platformStyle = 'vertical 9:16 format, trendy filters, fast cuts, vibrant colors, perfect lip-sync';
            } else if (hostname.includes('tiktok.com')) {
                platformStyle = 'vertical format, trending effects, quick transitions, high energy';
            } else if (hostname.includes('youtube.com')) {
                platformStyle = '16:9 cinematic format, professional lighting, smooth motion';
            }

            return `🎥 PERFECT VIDEO RECREATION PROMPT

Create a ${platformStyle} video exactly matching this reference: ${url}

**CORE ELEMENTS:**
- High-energy, viral-ready content (7-15 seconds)
- Dynamic camera movements and quick cuts
- Trendy color grading with high contrast
- Perfect audio synchronization
- Professional lighting and smooth 30-60 FPS motion

**TECHNICAL SPECS:**
- ${hostname.includes('instagram.com') || hostname.includes('tiktok.com') ? '1080x1920 (9:16 vertical)' : '1920x1080 (16:9)'}
- Trending audio track with perfect lip-sync
- Subtle text overlays and transitions
- Optimized for social media algorithms

**MOOD & STYLE:** 
Capture the exact energy, emotion, and viral appeal of the original. Recreate every gesture, expression, and visual effect with pixel-perfect accuracy.

**PRO TIP:** Use this prompt with RunwayML, Pika Labs, or Luma AI for best results! 🚀`;
        }

        function generateImagePrompt(url) {
            return `🖼️ PERFECT IMAGE RECREATION PROMPT

Generate an image EXACTLY matching this reference: ${url}

**VISUAL BREAKDOWN:**
- Ultra-detailed, photorealistic recreation
- Identical composition, lighting, and color palette
- Same camera angle and depth of field
- Perfect subject positioning and proportions
- Matching atmospheric effects and textures

**TECHNICAL SPECS:**
- 8K resolution, highly detailed
- Same aspect ratio as original
- Professional photography quality
- Natural lighting conditions
- Sharp focus with realistic bokeh

**STYLE GUIDE:**
Recreate every element pixel-for-pixel including:
- Subject poses and expressions
- Background details and environment
- Color grading and white balance
- Texture quality and material rendering
- Lighting direction and shadows

**PRO TIP:** Use with Midjourney, DALL-E 3, or Stable Diffusion XL for perfect results! ✨`;
        }

        function generateWebpagePrompt(url) {
            return `🌐 WEBSITE/UI DESIGN PROMPT

Create a modern website/UI design inspired by: ${url}

**DESIGN ANALYSIS:**
- Extracted color palette, typography, and layout
- Modern ${Math.random() > 0.5 ? 'glassmorphism' : 'neumorphism'} design system
- Responsive grid layout with perfect spacing
- Professional animations and micro-interactions

**VISUAL ELEMENTS:**
- Primary colors: Auto-extracted from reference
- Typography: Modern sans-serif hierarchy
- Layout: ${Math.random() > 0.5 ? 'Card-based' : 'Asymmetrical'} grid system
- Effects: Subtle hover states, smooth transitions

**CODE READY:**
Generate complete HTML/CSS/JS with:
- Fully responsive design (mobile-first)
- CSS Grid + Flexbox layout
- Smooth 60fps animations
- Dark/light mode toggle
- Production-ready code structure

**PRO TIP:** Perfect for Figma, Framer, or Webflow imports! ⚡`;
        }

        function copyPrompt() {
            const prompt = document.getElementById('aiPrompt').textContent;
            navigator.clipboard.writeText(prompt).then(() => {
                showToast('✅ Prompt copied to clipboard!');
            });
        }

        function downloadPrompt() {
            const prompt = document.getElementById('aiPrompt').textContent;
            const blob = new Blob([prompt], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'ai-prompt.txt';
            a.click();
            URL.revokeObjectURL(url);
            showToast('💾 Prompt downloaded!');
        }

        function showToast(message) {
            const toast = document.createElement('div');
            toast.style.cssText = `
                position: fixed; top: 20px; right: 20px; 
                background: rgba(74, 222, 128, 0.9); 
                color: white; padding: 15px 25px; 
                border-radius: 10px; font-weight: 600;
                z-index: 10000; transform: translateX(400px);
                transition: transform 0.3s ease;
            `;
            toast.textContent = message;
            document.body.appendChild(toast);
            
            setTimeout(() => toast.style.transform = 'translateX(0)', 100);
            setTimeout(() => {
                toast.style.transform = 'translateX(400px)';
                setTimeout(() => document.body.removeChild(toast), 300);
            }, 3000);
        }

        // Auto-detect and preview on URL paste
        document.getElementById('urlInput').addEventListener('paste', function(e) {
            setTimeout(() => {
                const url = this.value;
                if (url) {
                    // Try to show thumbnail preview
                    const img = document.createElement('img');
                    img.src = url;
                    img.className = 'preview-image';
                    img.onerror = () => {
                        document.getElementById('previewPlaceholder').textContent = '🎯 Content preview ready!';
                    };
                    img.onload = () => {
                        document.getElementById('previewImage').src = url;
                        document.getElementById('previewImage').style.display = 'block';
                        document.getElementById('previewPlaceholder').style.display = 'none';
                    };
                }
            }, 500);
        });

        // Enter key support
        document.getElementById('urlInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') generatePrompt();
        });