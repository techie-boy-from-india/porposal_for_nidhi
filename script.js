// Simplified JavaScript for gentle interactions

// Add hover effect to photo items
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth transitions to nav links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add active class to clicked link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Simple console message to show the page is loaded
    console.log('Proposal website loaded successfully!');
});

// Add subtle hover effects
document.addEventListener('mouseover', function(e) {
    if (e.target.classList.contains('memory-item') || e.target.classList.contains('photo-item')) {
        e.target.style.transform = 'translateY(-5px)';
        e.target.style.transition = 'transform 0.3s ease';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.classList.contains('memory-item') || e.target.classList.contains('photo-item')) {
        e.target.style.transform = 'translateY(0)';
    }
});