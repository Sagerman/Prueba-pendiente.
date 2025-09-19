document.addEventListener('DOMContentLoaded', function() {
  
  // IGRAP logo - navigate back to home
  const logo = document.querySelector('.group');
  if (logo) {
    logo.addEventListener('click', function() {
      window.location.href = 'index.html';
    });
  }

  // Navigation buttons
  const productosButton = document.querySelector('.div-wrapper');
  const contactoButton = document.querySelector('.overlap-3');
  const cotizaButton = document.querySelector('.overlap-4');

  if (productosButton) {
    productosButton.addEventListener('click', function() {
      window.location.href = 'productos.html';
    });
  }

  if (contactoButton) {
    contactoButton.addEventListener('click', function() {
      window.location.href = 'contacto.html';
    });
  }

  if (cotizaButton) {
    cotizaButton.addEventListener('click', function() {
      // Open WhatsApp with pre-filled message for quote request
      const whatsappURL = 'https://api.whatsapp.com/send?phone=51912207645&text=%C2%A1Hola!%20Deseo%20cotizar%20productos.%20%C2%BFPodr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n?';
      window.open(whatsappURL, '_blank');
      console.log('Cotiza clicked - opening WhatsApp for quote');
    });
  }

  // "IR AHORA" button for location
  const irAhoraButton = document.querySelector('.overlap-14');
  if (irAhoraButton) {
    irAhoraButton.addEventListener('click', function() {
      // Open Google Maps with the specific coordinates
      const googleMapsUrl = 'https://www.google.com/maps/place/12%C2%B003\'13.0%22S+77%C2%B002\'19.3%22W/@-12.0536111,-77.0412693,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-12.0536111!4d-77.0386944?entry=ttu&g_ep=EgoyMDI1MDkxMC4wIKXMDSoASAFQAw%3D%3D';
      window.open(googleMapsUrl, '_blank');
    });
  }


  // Add ripple effect to buttons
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

  // Search functionality for the component (Buscar button)
  const buscarButton = document.querySelector('.component .overlap-group-2');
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
    
    // Search options with their respective URLs (excluding nosotros since we're on nosotros page)
    const searchOptions = [
      { name: 'Inicio', url: 'index.html' },
      { name: 'Productos', url: 'productos.html' },
      { name: 'Contacto', url: 'contacto.html' },
      { name: 'Vinil', url: 'vinil.html' },
      { name: 'Laminados', url: 'laminados.html' },
      { name: 'Display (Roll Up)', url: 'display.html' },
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

  // Add ripple effect to all clickable elements
  const clickableElements = document.querySelectorAll(`
    .div-wrapper, .overlap-3, .overlap-4, .overlap-14, .group, .component .overlap-group-2
  `);

  clickableElements.forEach(element => {
    element.addEventListener('click', createRipple);
  });
});
