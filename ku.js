// Toggle distance learning options
document.getElementById('learning-mode').addEventListener('change', function() {
    const distanceOptions = document.getElementById('distance-options');
    if (this.value === 'distance') {
        distanceOptions.style.display = 'block';
    } else {
        distanceOptions.style.display = 'none';
    }
});

// Form submission
document.getElementById('student-registration').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const course = document.getElementById('course').value;
    const intake = document.getElementById('intake').value;
    const learningMode = document.getElementById('learning-mode').value;
    
    // Simple validation
    if (!fullname || !email || !phone || !course || !intake || !learningMode) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // For distance learning, check if at least one platform is selected
    if (learningMode === 'distance') {
        const platforms = document.querySelectorAll('input[name="platform"]:checked');
        if (platforms.length === 0) {
            alert('Please select at least one distance learning platform.');
            return;
        }
    }
    
    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    alert(`Registration submitted successfully!\n\nName: ${fullname}\nEmail: ${email}\nCourse: ${getCourseName(course)}\nIntake: ${getIntakeName(intake)}\nLearning Mode: ${getLearningModeName(learningMode)}`);
    
    // Reset form
    this.reset();
    document.getElementById('distance-options').style.display = 'none';
});

// Helper functions to get display names
function getCourseName(courseValue) {
    const courses = {
        'computer-science': 'Computer Science',
        'business-admin': 'Business Administration',
        'education': 'Education',
        'tourism': 'Tourism',
        'diploma-cs': 'Diploma in Computer Science'
    };
    return courses[courseValue] || courseValue;
}

function getIntakeName(intakeValue) {
    const intakes = {
        'jan': 'January',
        'mar': 'March',
        'aug': 'August',
        'dec': 'December'
    };
    return intakes[intakeValue] || intakeValue;
}

function getLearningModeName(modeValue) {
    const modes = {
        'on-campus': 'On-Campus',
        'distance': 'Distance Learning'
    };
    return modes[modeValue] || modeValue;
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Add animation to elements when they come into view
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements that should be animated
    document.querySelectorAll('.card, .course-card, .intake-item').forEach(el => {
        observer.observe(el);
    });
});
