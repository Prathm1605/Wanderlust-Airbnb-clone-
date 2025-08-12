// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', function() {
      const searchTerm = searchInput.value.trim();
      if (searchTerm) {
        // For demo purposes, just show an alert
        alert(`Searching for: ${searchTerm}`);
        // In a real app, you would redirect to search results or make an API call
        // window.location.href = `/listings/search?q=${encodeURIComponent(searchTerm)}`;
      }
    });
  }
  
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
  }
  
  // Category filter functionality
  const categoryItems = document.querySelectorAll('.category-item');
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      // Remove active class from all items
      categoryItems.forEach(cat => cat.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
      
      const category = this.querySelector('span').textContent;
      // For demo purposes, just show an alert
      alert(`Filtering by category: ${category}`);
      // In a real app, you would filter the listings or make an API call
      // filterListingsByCategory(category);
    });
  });
  
  // Toggle switch functionality for GST
  const taxToggle = document.getElementById('taxToggle');
  if (taxToggle) {
    taxToggle.addEventListener('change', function() {
      const isChecked = this.checked;
      updateGSTDisplay(isChecked);
    });
  }
});

// Function to update GST display
function updateGSTDisplay(showGST) {
  const gstTexts = document.querySelectorAll('.gst-text');
  
  gstTexts.forEach(gstText => {
    if (showGST) {
      gstText.style.display = 'inline';
    } else {
      gstText.style.display = 'none';
    }
  });
  
  console.log(`GST display updated: ${showGST ? 'ON' : 'OFF'}`);
}

// Function to filter listings by category (placeholder for future implementation)
function filterListingsByCategory(category) {
  console.log(`Filtering listings by category: ${category}`);
  // Implementation would go here
}

// Function to update price display (placeholder for future implementation)
function updatePriceDisplay(showTaxes) {
  console.log(`Updating price display - show taxes: ${showTaxes}`);
  // Implementation would go here
}