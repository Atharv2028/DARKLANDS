document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded successfully!');

    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Thank you for clicking! This is a demo interaction.');
        });
    }
});
