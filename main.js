// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Image upload preview functionality
    const uploadAreas = document.querySelectorAll('.upload-area');
    const imageUploads = document.querySelectorAll('#imageUpload');
    const imagePreviews = document.querySelectorAll('#imagePreview');
    const previewImgs = document.querySelectorAll('#previewImg');
    const changeImageBtns = document.querySelectorAll('#changeImage');
    
    // Set up image upload for each page
    for (let i = 0; i < uploadAreas.length; i++) {
        const uploadArea = uploadAreas[i];
        const imageUpload = imageUploads[i];
        const imagePreview = imagePreviews[i];
        const previewImg = previewImgs[i];
        const changeImageBtn = changeImageBtns[i];
        
        if (uploadArea && imageUpload && imagePreview && previewImg) {
            uploadArea.addEventListener('click', function() {
                imageUpload.click();
            });
            
            imageUpload.addEventListener('change', function() {
                const file = this.files[0];
                if (file) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        previewImg.src = e.target.result;
                        uploadArea.style.display = 'none';
                        imagePreview.style.display = 'block';
                        
                        // Show issue details after image upload
                        const issueDetails = document.getElementById('issueDetails');
                        if (issueDetails) {
                            issueDetails.style.display = 'block';
                        }
                        
                        // Show confirmation details after image upload
                        const confirmationDetails = document.getElementById('confirmationDetails');
                        if (confirmationDetails) {
                            confirmationDetails.style.display = 'block';
                        }
                    };
                    
                    reader.readAsDataURL(file);
                }
            });
            
            if (changeImageBtn) {
                changeImageBtn.addEventListener('click', function() {
                    uploadArea.style.display = 'block';
                    imagePreview.style.display = 'none';
                    imageUpload.value = '';
                });
            }
            
            // Drag and drop functionality
            uploadArea.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.classList.add('drag-over');
            });
            
            uploadArea.addEventListener('dragleave', function() {
                this.classList.remove('drag-over');
            });
            
            uploadArea.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('drag-over');
                
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith('image/')) {
                    imageUpload.files = e.dataTransfer.files;
                    
                    const event = new Event('change', { bubbles: true });
                    imageUpload.dispatchEvent(event);
                }
            });
        }
    }
    
    // Book technician buttons
    const bookBtns = document.querySelectorAll('.book-btn');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const techName = this.getAttribute('data-tech');
            showNotification(`Booking request sent to ${techName}. You will be contacted shortly.`);
        });
    });
    
    // Volunteer buttons
    const volunteerBtns = document.querySelectorAll('.volunteer-btn');
    volunteerBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const volunteerName = this.getAttribute('data-volunteer');
            showNotification(`Request sent to ${volunteerName}. They will contact you soon.`);
        });
    });
    
    // Send to authorities button
    const sendToAuthoritiesBtn = document.getElementById('sendToAuthorities');
    if (sendToAuthoritiesBtn) {
        sendToAuthoritiesBtn.addEventListener('click', function() {
            showNotification('Report sent to local authorities. You will receive updates on the status of your report.');
        });
    }
    
    // Close report button
    const closeReportBtn = document.getElementById('closeReport');
    if (closeReportBtn) {
        closeReportBtn.addEventListener('click', function() {
            const confirmationForm = document.querySelector('.confirmation-form');
            const successMessage = document.getElementById('successMessage');
            
            if (confirmationForm && successMessage) {
                confirmationForm.style.display = 'none';
                successMessage.style.display = 'block';
            }
        });
    }
    
    // Request service button
    const requestServiceBtn = document.getElementById('requestService');
    if (requestServiceBtn) {
        requestServiceBtn.addEventListener('click', function() {
            showNotification('Service request sent. The technician will contact you shortly.');
        });
    }
    
    // Dashboard view details buttons
    const viewDetailsBtns = document.querySelectorAll('.view-details');
    const detailsModal = document.getElementById('detailsModal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const reportId = this.getAttribute('data-id');
            
            // In a real app, this would fetch data based on the report ID
            // For this demo, we'll use static data
            const reportData = {
                1: {
                    id: 'RPT-2023-0847',
                    type: 'Broken Smartphone Screen',
                    description: 'The screen of my iPhone 12 is cracked and the display is not responding to touch in some areas.',
                    status: 'Pending',
                    technician: 'Not assigned yet',
                    date: 'August 15, 2023'
                },
                2: {
                    id: 'RPT-2023-0832',
                    type: 'Leaky Kitchen Faucet',
                    description: 'The kitchen faucet is dripping constantly, even when fully turned off. The drip is coming from the base of the faucet.',
                    status: 'In Progress',
                    technician: 'Mike Davis',
                    date: 'August 10, 2023'
                },
                3: {
                    id: 'RPT-2023-0815',
                    type: 'Pothole on Main Street',
                    description: 'There is a large pothole on Main Street near the intersection with Oak Avenue. It\'s about 2 feet in diameter and 6 inches deep.',
                    status: 'In Progress',
                    technician: 'City Maintenance Team',
                    date: 'August 5, 2023'
                },
                4: {
                    id: 'RPT-2023-0728',
                    type: 'Broken Laptop Screen',
                    description: 'My laptop screen has a large crack across it and there are vertical lines appearing on the display.',
                    status: 'Resolved',
                    technician: 'Sarah Johnson',
                    date: 'July 28, 2023'
                },
                5: {
                    id: 'RPT-2023-0720',
                    type: 'Malfunctioning Refrigerator',
                    description: 'The refrigerator is not cooling properly. The freezer is working fine but the main compartment is warm.',
                    status: 'Resolved',
                    technician: 'John Smith',
                    date: 'July 20, 2023'
                }
            };
            
            const data = reportData[reportId];
            
            if (data && detailsModal) {
                document.getElementById('modalReportId').textContent = data.id;
                document.getElementById('modalIssueType').textContent = data.type;
                document.getElementById('modalDescription').textContent = data.description;
                document.getElementById('modalStatus').textContent = data.status;
                document.getElementById('modalTechnician').textContent = data.technician;
                document.getElementById('modalDate').textContent = data.date;
                
                detailsModal.style.display = 'block';
            }
        });
    });
    
    // Close modal buttons
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
    
    // Upload after-fix photo buttons
    const uploadAfterBtns = document.querySelectorAll('.upload-after');
    uploadAfterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            window.location.href = 'confirm.html';
        });
    });
    
    // Notification function
    function showNotification(message, isError = false) {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.textContent = message;
            notification.classList.add('show');
            
            if (isError) {
                notification.classList.add('error');
            }
            
            setTimeout(function() {
                notification.classList.remove('show');
                notification.classList.remove('error');
            }, 3000);
        }
    }
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e74c3c';
                } else {
                    field.style.borderColor = '#ddd';
                }
            });
            
            if (isValid) {
                showNotification('Form submitted successfully!');
                // In a real app, this would send the data to a server
            } else {
                showNotification('Please fill in all required fields.', true);
            }
        });
    });
    
    // Add animation to workflow steps on scroll
    const steps = document.querySelectorAll('.step');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(step);
    });
});

// Enhanced Image Upload Functionality
function setupImageUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const changeImageBtn = document.getElementById('changeImage');
    const uploadSpinner = document.getElementById('uploadSpinner');
    const successCheckmark = document.getElementById('successCheckmark');
    
    if (!uploadArea || !imageUpload || !imagePreview || !previewImg) return;
    
    // Click to upload
    uploadArea.addEventListener('click', function(e) {
        // Prevent click if clicking on buttons inside
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
            imageUpload.click();
        }
    });
    
    // File selection
    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            handleImageUpload(file);
        } else {
            showNotification('Please select a valid image file', true);
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            handleImageUpload(files[0]);
        } else {
            showNotification('Please drop a valid image file', true);
        }
    });
    
    // Handle image upload
    function handleImageUpload(file) {
        // Show loading state
        uploadArea.classList.add('uploading');
        uploadSpinner.style.display = 'block';
        
        // Simulate upload delay
        setTimeout(() => {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Hide loading
                uploadArea.classList.remove('uploading');
                uploadSpinner.style.display = 'none';
                
                // Show success animation
                successCheckmark.style.display = 'block';
                
                setTimeout(() => {
                    successCheckmark.style.display = 'none';
                    
                    // Show preview
                    previewImg.src = e.target.result;
                    uploadArea.style.display = 'none';
                    imagePreview.style.display = 'block';
                    
                    // Show issue details
                    const issueDetails = document.getElementById('issueDetails');
                    if (issueDetails) {
                        issueDetails.style.display = 'block';
                        issueDetails.style.animation = 'fadeIn 0.5s ease-in-out';
                    }
                    
                    // Show confirmation details
                    const confirmationDetails = document.getElementById('confirmationDetails');
                    if (confirmationDetails) {
                        confirmationDetails.style.display = 'block';
                        confirmationDetails.style.animation = 'fadeIn 0.5s ease-in-out';
                    }
                    
                    showNotification('Image uploaded successfully!');
                }, 1000);
            };
            
            reader.readAsDataURL(file);
        }, 1500); // Simulate upload time
    }
    
    // Change image button
    if (changeImageBtn) {
        changeImageBtn.addEventListener('click', function() {
            resetUploadArea();
        });
    }
    
    // Reset upload area
    function resetUploadArea() {
        uploadArea.style.display = 'block';
        imagePreview.style.display = 'none';
        imageUpload.value = '';
        uploadArea.classList.remove('uploading', 'drag-over');
        uploadSpinner.style.display = 'none';
        successCheckmark.style.display = 'none';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupImageUpload();
    
    // Add ripple effect to upload area
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
});

// Dashboard specific functionality
function initDashboard() {
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const reportItems = document.querySelectorAll('.report-item');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filter reports
                reportItems.forEach(item => {
                    const status = item.getAttribute('data-status');
                    
                    if (filter === 'all') {
                        item.style.display = 'block';
                    } else if (filter === 'pending' && status === 'pending') {
                        item.style.display = 'block';
                    } else if (filter === 'progress' && status === 'progress') {
                        item.style.display = 'block';
                    } else if (filter === 'resolved' && status === 'resolved') {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Add animation to report items on load
    reportItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on dashboard page
    if (window.location.pathname.includes('dashboard.html') || 
        window.location.pathname.endsWith('dashboard')) {
        initDashboard();
    }
    
    // Rest of the existing code...
});

// Help page functionality
function initHelpPage() {
    // Category card interactions
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showNotification(`Filtering by ${category} category`);
            
            // In a real app, this would filter the worker cards
            setTimeout(() => {
                showNotification(`Showing ${category} specialists`);
            }, 500);
        });
    });
    
    // Contact worker buttons
    const contactBtns = document.querySelectorAll('.contact-worker');
    const contactModal = document.getElementById('contactModal');
    const modalWorkerName = document.getElementById('modalWorkerName');
    const modalWorkerPhoto = document.getElementById('modalWorkerPhoto');
    const modalWorkerSpecialty = document.getElementById('modalWorkerSpecialty');
    const modalWorkerRating = document.getElementById('modalWorkerRating');
    const sendContactBtn = document.getElementById('sendContactBtn');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const workerName = this.getAttribute('data-worker');
            const workerCard = this.closest('.worker-card');
            const workerPhoto = workerCard.querySelector('.worker-photo').src;
            const workerSpecialty = workerCard.querySelector('.worker-specialty').textContent;
            const workerRating = workerCard.querySelector('.rating-text').textContent;
            
            if (modalWorkerName && modalWorkerPhoto && modalWorkerSpecialty && modalWorkerRating) {
                modalWorkerName.textContent = workerName;
                modalWorkerPhoto.src = workerPhoto;
                modalWorkerSpecialty.textContent = workerSpecialty;
                modalWorkerRating.textContent = workerRating;
                contactModal.style.display = 'block';
            }
        });
    });
    
    // Send contact request
    if (sendContactBtn) {
        sendContactBtn.addEventListener('click', function() {
            const message = document.getElementById('contactMessage').value;
            const method = document.getElementById('contactMethod').value;
            const urgency = document.getElementById('urgencyLevel').value;
            
            if (message.trim()) {
                showNotification('Contact request sent successfully!');
                contactModal.style.display = 'none';
                
                // Clear form
                document.getElementById('contactMessage').value = '';
                
                // Log the contact request (in a real app, this would send to backend)
                console.log('Contact Request:', {
                    worker: modalWorkerName.textContent,
                    message,
                    method,
                    urgency,
                    timestamp: new Date()
                });
            } else {
                showNotification('Please enter a message', true);
            }
        });
    }
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const locationFilter = document.getElementById('locationFilter');
    const availabilityFilter = document.getElementById('availabilityFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
    
    // Enter key search
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    function performSearch() {
        const searchTerm = searchInput.value.trim();
        const category = categoryFilter.value;
        const location = locationFilter.value.trim();
        const availability = availabilityFilter.value;
        const rating = parseFloat(ratingFilter.value);
        
        if (searchTerm || category !== 'all' || location || availability !== 'all' || rating > 0) {
            showNotification('Searching for workers...');
            
            // Simulate search
            setTimeout(() => {
                const results = Math.floor(Math.random() * 20) + 5;
                showNotification(`Found ${results} workers matching your criteria`);
            }, 1000);
        } else {
            showNotification('Please enter search criteria', true);
        }
    }
    
    // Add hover effects to worker cards
    const workerCards = document.querySelectorAll('.worker-card');
    workerCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize help page when loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on help page
    if (window.location.pathname.includes('help.html') || 
        window.location.pathname.endsWith('help')) {
        initHelpPage();
    }
    
    // Rest of existing code...
});