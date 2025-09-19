// Enhanced accordion functionality
document.addEventListener('DOMContentLoaded', function() {
  
  // Navigation functionality
  // IGRAP logo - navigate back to home
  const logo = document.querySelector('.group-5');
  if (logo) {
    logo.addEventListener('click', function() {
      window.location.href = 'index.html';
    });
  }

  // Navigation buttons
  const productosButton = document.querySelector('.group');
  const nosotrosButton = document.querySelector('.group-2');
  const contactoButton = document.querySelector('.group-3');
  const cotizaButton = document.querySelector('.group-4');
  const buscarButton = document.querySelector('.overlap-group-2');

  if (productosButton) {
    productosButton.addEventListener('click', function() {
      window.location.href = 'productos.html';
    });
  }

  if (nosotrosButton) {
    nosotrosButton.addEventListener('click', function() {
      window.location.href = 'nosotros.html';
    });
  }

  if (contactoButton) {
    contactoButton.addEventListener('click', function() {
      window.location.href = 'contacto.html';
    });
  }

  if (cotizaButton) {
    cotizaButton.addEventListener('click', function() {
      // Open WhatsApp with pre-filled message for display quote request
      const whatsappURL = 'https://api.whatsapp.com/send?phone=51912207645&text=%C2%A1Hola!%20Deseo%20cotizar%20Display%20Roll%20Up.%20%C2%BFPodr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n?';
      window.open(whatsappURL, '_blank');
      console.log('Cotiza clicked - opening WhatsApp for display quote');
    });
  }

  if (buscarButton) {
    buscarButton.addEventListener('click', function() {
      toggleSearchDropdown();
    });
  }

  // Search functionality
  function toggleSearchDropdown() {
    // Remove existing dropdown if it exists
    const existingDropdown = document.querySelector('.search-dropdown');
    if (existingDropdown) {
      existingDropdown.remove();
      return;
    }

    // Create dropdown container
    const dropdown = document.createElement('div');
    dropdown.className = 'search-dropdown';
    
    // Search options with their respective URLs (excluding display since we're on display page)
    const searchOptions = [
      { name: 'Inicio', url: 'index.html' },
      { name: 'Productos', url: 'productos.html' },
      { name: 'Nosotros', url: 'nosotros.html' },
      { name: 'Contacto', url: 'contacto.html' },
      { name: 'Laminados', url: 'laminados.html' },
      { name: 'Vinil', url: 'vinil.html' },
      { name: 'Impresoras', url: 'impresoras.html' }
    ];

    // Create search input
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Buscar...';
    searchInput.className = 'search-input';
    
    // Create options container
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'search-options';

    // Function to filter and display options
    function displayOptions(filter = '') {
      optionsContainer.innerHTML = '';
      
      const filteredOptions = searchOptions.filter(option => 
        option.name.toLowerCase().includes(filter.toLowerCase())
      );

      filteredOptions.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.className = 'search-option';
        optionElement.textContent = option.name;
        optionElement.addEventListener('click', function() {
          window.location.href = option.url;
          dropdown.remove();
        });
        optionsContainer.appendChild(optionElement);
      });

      // Show "No results" if no matches
      if (filteredOptions.length === 0 && filter) {
        const noResults = document.createElement('div');
        noResults.className = 'search-no-results';
        noResults.textContent = 'No se encontraron resultados';
        optionsContainer.appendChild(noResults);
      }
    }

    // Initial display of all options
    displayOptions();

    // Add event listener for search input
    searchInput.addEventListener('input', function() {
      displayOptions(this.value);
    });

    // Assemble dropdown
    dropdown.appendChild(searchInput);
    dropdown.appendChild(optionsContainer);

    // Position dropdown relative to search button
    const searchButtonRect = buscarButton.getBoundingClientRect();
    dropdown.style.position = 'fixed';
    dropdown.style.top = (searchButtonRect.bottom + 5) + 'px';
    dropdown.style.left = searchButtonRect.left + 'px';
    dropdown.style.zIndex = '1000';

    // Add to document
    document.body.appendChild(dropdown);

    // Focus on input
    searchInput.focus();

    // Close dropdown when clicking outside
    document.addEventListener('click', function closeDropdown(e) {
      if (!dropdown.contains(e.target) && !buscarButton.contains(e.target)) {
        dropdown.remove();
        document.removeEventListener('click', closeDropdown);
      }
    });
  }

  // Add ripple effect to navigation buttons
  function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  }

  // Add ripple effect to all clickable navigation elements
  const clickableElements = document.querySelectorAll(`
    .group, .group-2, .group-3, .group-4, .group-5, .overlap-group-2
  `);

  clickableElements.forEach(element => {
    element.addEventListener('click', createRipple);
  });

  // Download button functionality
  const downloadButton = document.querySelector('.component-2');
  if (downloadButton) {
    downloadButton.addEventListener('click', function() {
      window.open('https://drive.google.com/file/d/1hFxIqYPw0h8hQgKu0YRDo53Dx1H6LJCD/view?usp=sharing', '_blank');
    });
  }

  // Accordion functionality
  const usosSection = document.querySelector('.usos-adecuados-section');
  const ventajasSection = document.querySelector('.ventajas-section');
  const hazQueTuMarca = document.querySelector('.HAZ-QUE-TU-MARCA');
  const group6 = document.querySelector('.group-6');

  function resetAllPositions() {
    // Reset all elements to their original positions
    if (ventajasSection) ventajasSection.style.transform = '';
    if (hazQueTuMarca) hazQueTuMarca.style.transform = '';
    if (group6) group6.style.transform = '';
  }

  function updatePositions() {
    const usosExpanded = usosSection && usosSection.classList.contains('expanded');
    const ventajasExpanded = ventajasSection && ventajasSection.classList.contains('expanded');

    // Reset all positions first
    resetAllPositions();

    // Apply transforms based on what's expanded
    if (usosExpanded && !ventajasExpanded) {
      // Only USOS ADECUADOS is expanded
      if (ventajasSection) ventajasSection.style.transform = 'translateY(160px)';
      if (hazQueTuMarca) hazQueTuMarca.style.transform = 'translateY(160px)';
      if (group6) group6.style.transform = 'translateY(160px)';
    } else if (ventajasExpanded && !usosExpanded) {
      // Only VENTAJAS is expanded
      if (hazQueTuMarca) hazQueTuMarca.style.transform = 'translateY(200px)';
      if (group6) group6.style.transform = 'translateY(200px)';
    } else if (usosExpanded && ventajasExpanded) {
      // Both are expanded (shouldn't happen with current logic, but just in case)
      if (ventajasSection) ventajasSection.style.transform = 'translateY(160px)';
      if (hazQueTuMarca) hazQueTuMarca.style.transform = 'translateY(360px)';
      if (group6) group6.style.transform = 'translateY(360px)';
    }
    // If neither is expanded, all positions remain reset (original positions)
  }

  function toggleSection(section, otherSection) {
    const isExpanded = section.classList.contains('expanded');
    
    // Close other section if it's open
    if (otherSection && otherSection.classList.contains('expanded')) {
      otherSection.classList.remove('expanded');
    }
    
    // Toggle current section
    if (isExpanded) {
      section.classList.remove('expanded');
    } else {
      section.classList.add('expanded');
    }

    // Update all positions based on current state
    updatePositions();
  }

  if (usosSection) {
    usosSection.addEventListener('click', function() {
      toggleSection(usosSection, ventajasSection);
    });
  }

  if (ventajasSection) {
    ventajasSection.addEventListener('click', function() {
      toggleSection(ventajasSection, usosSection);
    });
  }
});
