/**
 * Automated Screenshot State Helper for QDSSC Virtual Lab
 * Injects state presets for capturing authentic screenshots
 */
(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode') || window.location.hash.replace('#', '');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            const startBtn = document.getElementById('btn-start-pause');
            const explodeBtn = document.getElementById('btn-explode');
            const recordBtn = document.getElementById('btn-record-reading');
            
            if (mode === 'active' || mode === 'exploded' || mode === 'charts' || mode === 'table') {
                // Activate simulation
                if (startBtn) startBtn.click();
            }
            
            if (mode === 'exploded') {
                // Trigger exploded view
                if (explodeBtn) explodeBtn.click();
            }
            
            if (mode === 'charts') {
                document.body.classList.add('mode-charts');
                const chartsTab = document.querySelector('button[onclick*="tab-charts"]');
                if (chartsTab) chartsTab.click();
            }
            
            if (mode === 'table') {
                document.body.classList.add('mode-table');
                // Populate several realistic readings in the table
                if (recordBtn) {
                    recordBtn.click();
                    const sliderG = document.getElementById('slider-irradiance');
                    const sliderT = document.getElementById('slider-temperature');
                    const sliderR = document.getElementById('slider-load');
                    
                    if (sliderG) { sliderG.value = 600; sliderG.dispatchEvent(new Event('input')); }
                    recordBtn.click();
                    
                    if (sliderG) { sliderG.value = 1200; sliderG.dispatchEvent(new Event('input')); }
                    if (sliderT) { sliderT.value = 45; sliderT.dispatchEvent(new Event('input')); }
                    recordBtn.click();
                    
                    if (sliderR) { sliderR.value = 15; sliderR.dispatchEvent(new Event('input')); }
                    recordBtn.click();
                }
                const tableTab = document.querySelector('button[onclick*="tab-table"]');
                if (tableTab) tableTab.click();
            }
            
            if (mode === 'theory') {
                document.body.classList.add('mode-theory');
                const theoryTab = document.querySelector('button[onclick*="tab-theory"]');
                if (theoryTab) theoryTab.click();
            }
        }, 1200);
    });
})();
