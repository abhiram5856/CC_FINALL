// roadmap.js - Roadmap Generator (Coming Soon)

// Initialize the roadmap functionality
function initRoadmap() {
    // Get the main container
    const roadmapContainer = document.getElementById('roadmap-container');
    const generatorPane = document.getElementById('generator-pane');
    const myPane = document.getElementById('my-pane');
    
    // Create and display the coming soon message
    function showComingSoon() {
        const comingSoonHTML = `
            <div class="coming-soon-container" style="
                text-align: center;
                padding: 4rem 2rem;
                max-width: 800px;
                margin: 2rem auto;
                background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                border: 1px solid rgba(0, 0, 0, 0.05);
            ">
                <div style="
                    background: #4a6cf7;
                    width: 80px;
                    height: 80px;
                    margin: 0 auto 2rem;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 8px 20px rgba(74, 108, 247, 0.3);
                    animation: pulse 2s infinite;
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                </div>
                
                <h2 style="
                    font-size: 2.5rem;
                    color: #212529;
                    margin-bottom: 1rem;
                    font-weight: 700;
                    background: linear-gradient(90deg, #4a6cf7, #7a4bff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                ">Coming Soon!</h2>
                
                <p style="
                    font-size: 1.25rem;
                    color: #495057;
                    max-width: 600px;
                    margin: 0 auto 2rem;
                    line-height: 1.6;
                ">
                    We're working hard to bring you an amazing learning experience. 
                    Our interactive roadmaps will help you master any technology track.
                </p>
                
                <div style="
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                    margin-top: 2rem;
                    flex-wrap: wrap;
                ">
                    <a href="#" class="notify-btn" style="
                        padding: 0.75rem 2rem;
                        font-size: 1.1rem;
                        border-radius: 8px;
                        text-decoration: none;
                        transition: all 0.3s ease;
                        background: #4a6cf7;
                        color: white;
                        border: none;
                        cursor: pointer;
                        font-weight: 500;
                        box-shadow: 0 4px 15px rgba(74, 108, 247, 0.3);
                    ">
                        Notify Me When It's Ready
                    </a>
                    
                    <a href="index.html" class="back-btn" style="
                        padding: 0.75rem 2rem;
                        font-size: 1.1rem;
                        border-radius: 8px;
                        text-decoration: none;
                        transition: all 0.3s ease;
                        border: 2px solid #4a6cf7;
                        color: #4a6cf7;
                        background: white;
                        font-weight: 500;
                    ">
                        Back to Home
                    </a>
                </div>
                
                <div style="margin-top: 3rem;">
                    <p style="color: #6c757d; margin-bottom: 1.5rem;">In the meantime, check out our other features:</p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <a href="events.html" class="feature-badge" style="
                            padding: 0.75rem 1.5rem;
                            background: #e9ecef;
                            border-radius: 12px;
                            color: #212529;
                            text-decoration: none;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 0.75rem;
                            transition: all 0.2s ease;
                            border: 1px solid #dee2e6;
                        ">
                            <span style="font-size: 1.25rem;">📅</span>
                            <span>Events</span>
                        </a>
                        <a href="skill-swap.html" class="feature-badge" style="
                            padding: 0.75rem 1.5rem;
                            background: #e9ecef;
                            border-radius: 12px;
                            color: #212529;
                            text-decoration: none;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 0.75rem;
                            transition: all 0.2s ease;
                            border: 1px solid #dee2e6;
                        ">
                            <span style="font-size: 1.25rem;">🔄</span>
                            <span>Skill Swap</span>
                        </a>
                        <a href="mentorship.html" class="feature-badge" style="
                            padding: 0.75rem 1.5rem;
                            background: #e9ecef;
                            border-radius: 12px;
                            color: #212529;
                            text-decoration: none;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 0.75rem;
                            transition: all 0.2s ease;
                            border: 1px solid #dee2e6;
                        ">
                            <span style="font-size: 1.25rem;">👥</span>
                            <span>Mentorship</span>
                        </a>
                    </div>
                </div>
                
                <style>
                    @keyframes pulse {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.05); }
                        100% { transform: scale(1); }
                    }
                    
                    .notify-btn:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 6px 20px rgba(74, 108, 247, 0.4);
                        background: #3a5bd9 !important;
                    }
                    
                    .back-btn:hover {
                        background: #f8f9fa !important;
                        transform: translateY(-2px);
                    }
                    
                    .feature-badge:hover {
                        transform: translateY(-3px) !important;
                        box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1) !important;
                        background: #f1f3f5 !important;
                        border-color: #ced4da !important;
                    }
                </style>
            </div>
        `;
        
        // Apply the coming soon message to all relevant containers
        const containers = [roadmapContainer, generatorPane];
        containers.forEach(container => {
            if (container) container.innerHTML = comingSoonHTML;
        });
        
        if (myPane) myPane.innerHTML = '';
        
        // Add click handler for the notify button
        setTimeout(() => {
            const notifyBtn = document.querySelector('.notify-btn');
            if (notifyBtn) {
                notifyBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    alert('Thank you for your interest! We\'ll notify you when Roadmaps are available.');
                });
            }
        }, 100);
    }
    
    // Show the coming soon message
    showComingSoon();
    
    // Disable the generate button if it exists
    const generateBtn = document.getElementById('generate-btn');
    if (generateBtn) {
        generateBtn.disabled = true;
        generateBtn.style.opacity = '0.7';
        generateBtn.style.cursor = 'not-allowed';
    }
}

// Initialize when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initRoadmap();
});
