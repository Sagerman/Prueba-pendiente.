// Button click handlers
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
  const nosotrosButton = document.querySelector('.overlap-4');
  const cotizaButton = document.querySelector('.overlap-6');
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

  if (cotizaButton) {
    cotizaButton.addEventListener('click', function() {
      // Open WhatsApp with pre-filled message for quote request
      const whatsappURL = 'https://api.whatsapp.com/send?phone=51912207645&text=%C2%A1Hola!%20Deseo%20cotizar%20productos.%20%C2%BFPodr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n?';
      window.open(whatsappURL, '_blank');
      console.log('Cotiza clicked - opening WhatsApp for quote');
    });
  }

  if (buscarButton) {
    buscarButton.addEventListener('click', function() {
      toggleSearchDropdown();
    });
  }

  // Facebook button click handler
  const facebookButton = document.querySelector('.rectangle-5');
  
  if (facebookButton) {
    facebookButton.addEventListener('click', function() {
      window.open('https://www.facebook.com/Igrap.Peru', '_blank');
    });
  }

  // Instagram button click handler
  const instagramButton = document.querySelector('.rectangle-6');
  
  if (instagramButton) {
    instagramButton.addEventListener('click', function() {
      window.open('https://www.instagram.com/igrap.pe/', '_blank');
    });
  }

  // WhatsApp button click handler
  const whatsappButton = document.querySelector('.overlap-8');
  
  if (whatsappButton) {
    whatsappButton.addEventListener('click', function() {
      window.open('https://api.whatsapp.com/send?phone=51912207645&text=Enlace%3A%0Ahttps%3A%2F%2Ffb.me%2Fjnsnhqifo%0A%0A%C2%A1Hola!%20Podr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n%20de...&source_url=https%3A%2F%2Ffb.me%2Fjnsnhqifo&icebreaker=%C2%A1Hola!%20Podr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n%20de...&app=facebook&entry_point=post_cta&jid=51912207645%40s.whatsapp.net&lid=142782580686882%40lid&show_ad_attribution=1&source=FB_Post&token=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3NTYzMTAyOTQsInBob25lIjoiNTE5MTIyMDc2NDUiLCJ0ZXh0IjoiRW5sYWNlOlxuaHR0cHM6XC9cL2ZiLm1lXC9qbnNuaHFpZm9cblxuXHUwMGExSG9sYSEgUG9kclx1MDBlZGFzIGRhcm1lIG1cdTAwZTFzIGluZm9ybWFjaVx1MDBmM24gZGUuLi4iLCJzb3VyY2VfdXJsIjoiaHR0cHM6XC9cL2ZiLm1lXC9qbnNuaHFpZm8iLCJpY2VicmVha2VyIjoiXHUwMGExSG9sYSEgUG9kclx1MDBlZGFzIGRhcm1lIG1cdTAwZTFzIGluZm9ybWFjaVx1MDBmM24gZGUuLi4iLCJhcHAiOiJmYWNlYm9vayIsImVudHJ5X3BvaW50IjoicG9zdF9jdGEiLCJqaWQiOiI1MTkxMjIwNzY0NVx1MDA0MHMud2hhdHNhcHAubmV0IiwibGlkIjoiMTQyNzgyNTgwNjg2ODgyXHUwMDQwbGlkIiwic2hvd19hZF9hdHRyaWJ1dGlvbiI6MSwic291cmNlIjoiRkJfUG9zdCIsInNvdXJjZV9pZCI6IjEzNjcwMTc5NzIwOTM5OTQiLCJjb250ZXh0IjoiQWZlaTZJM1BrVVdTU01QZVJja3BlTjJGOUYzRWZlZkpXT1BOamlNay1XLVNmY0RxamJhaWZsM2h5UzJqSWR6c2FMZUlpOGVkdTZVTHNkVXR5REVVSk04YUEtX1Y2VWpaY3Z0WHBCNFA3V2YtWXFld2lwbVFlWUJOVWJ4V1ozYmVReHRSNnlFSnAzd3NKWVhzM1h0czluNERrdjN1ajdCNllaeGFhMmtaZUh5RWY5bTlMckZZMjhRUTRKZVhaWEh2UW9PQXFEZ2lKS2I5cGhmbU5EYzJ1UlpQTXBReEw0NlRMYVpNWmw5bGhWblhHZDh4MTVwbWRUendfZ2E0MW1xaDIwYUg0MjdiV1NneUJVMm1VZk9mVkNiajhjdldOVE1pUjQyWGFLRWhMNU14aUtGVFJTSG9XWjY2OXlwcUJPc3dTYVFqLU1NYWtGUEFFYXYzZC1vMDdjWTF0aWQ2Q19BNGxIMjNCMlY0aG9fbGtOYyJ9.6-02ohqYBQHl2pTrjLIZJfYVl-pmbKQL1MtjZA6QOb6VB4ARp2nf07Hjh7WW4lruYKqzhS6qvk2F-Jan_uTDfA&fbclid=IwZXh0bgNhZW0CMTAAYnJpZBExazc1T0RPcUx5eUhHUURvWAEeJE3ZV2XNlBB1LFKPvOW0dZarJS8Bt1wQzhw_TpSk5h-uU7yudxJYc7giELY_aem_XbpGV1zo_T-q_DqwsX_4Rw', '_blank');
    });
  }

  // "ESCRIBENOS AQUI" button scroll to WhatsApp section
  const escribenosButton = document.querySelector('.overlap-group');
  
  if (escribenosButton) {
    escribenosButton.addEventListener('click', function() {
      const whatsappSection = document.querySelector('.overlap-8');
      if (whatsappSection) {
        whatsappSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
      }
    });
  }

  // Demo Virtual button click handler
  const demoVirtualButton = document.querySelector('.rectangle-3');
  
  if (demoVirtualButton) {
    demoVirtualButton.addEventListener('click', function() {
      const contactForm = document.getElementById('contactForm');
      const descriptionField = contactForm.querySelector('textarea[name="descripcion"]');
      
      if (contactForm && descriptionField) {
        // Scroll to contact form
        contactForm.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
        
        // Fill description field after scroll
        setTimeout(() => {
          descriptionField.value = 'Solicito información para agendar una Demo Virtual. Por favor, contactarme para coordinar fecha y hora.';
          descriptionField.focus();
          
          // Add visual feedback
          descriptionField.style.backgroundColor = '#ffffff80';
          descriptionField.style.boxShadow = '0 0 10px rgba(255, 161, 11, 0.3)';
          descriptionField.style.transform = 'translateY(-2px)';
          
          // Remove visual feedback after 2 seconds
          setTimeout(() => {
            descriptionField.style.backgroundColor = '';
            descriptionField.style.boxShadow = '';
            descriptionField.style.transform = '';
          }, 2000);
        }, 800);
      }
    });
  }

  // Demo Presencial button click handler
  const demoPresencialButton = document.querySelector('.rectangle-4');
  
  if (demoPresencialButton) {
    demoPresencialButton.addEventListener('click', function() {
      const contactForm = document.getElementById('contactForm');
      const descriptionField = contactForm.querySelector('textarea[name="descripcion"]');
      
      if (contactForm && descriptionField) {
        // Scroll to contact form
        contactForm.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
        
        // Fill description field after scroll
        setTimeout(() => {
          descriptionField.value = 'Solicito información para agendar una Demo Presencial. Por favor, contactarme para coordinar fecha, hora y ubicación.';
          descriptionField.focus();
          
          // Add visual feedback
          descriptionField.style.backgroundColor = '#ffffff80';
          descriptionField.style.boxShadow = '0 0 10px rgba(255, 161, 11, 0.3)';
          descriptionField.style.transform = 'translateY(-2px)';
          
          // Remove visual feedback after 2 seconds
          setTimeout(() => {
            descriptionField.style.backgroundColor = '';
            descriptionField.style.boxShadow = '';
            descriptionField.style.transform = '';
          }, 2000);
        }, 800);
      }
    });
  }

  // Contact form handler
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitButton = contactForm.querySelector('.form-submit');
      const originalText = submitButton.querySelector('.text-wrapper-24').textContent;
      
      // Disable button and show loading state
      submitButton.disabled = true;
      submitButton.querySelector('.text-wrapper-24').textContent = 'ENVIANDO...';
      
      // Create FormData object
      const formData = new FormData(contactForm);
      
      // Send form data to Formspree
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          // Show success message
          showSuccessMessage('¡Mensaje enviado exitosamente! Te contactaremos pronto.');
          
          // Reset form
          contactForm.reset();
        } else {
          throw new Error('Error en el envío');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        showSuccessMessage('Error al enviar el mensaje. Por favor, intenta nuevamente.', true);
      })
      .finally(() => {
        // Re-enable button
        submitButton.disabled = false;
        submitButton.querySelector('.text-wrapper-24').textContent = originalText;
      });
    });
  }

  // Function to show success/error messages
  function showSuccessMessage(message, isError = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    if (isError) {  messageDiv.style.backgroundColor = '#f44336';
    }
    
    document.body.appendChild(messageDiv);
    
    // Show message
    setTimeout(() => {
      messageDiv.classList.add('show');
    }, 100);
    
    // Hide and remove message after 4 seconds
    setTimeout(() => {
      messageDiv.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(messageDiv);
      }, 300);
    }, 4000);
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

  // Add ripple effect to all clickable elements
  const clickableElements = document.querySelectorAll(`
    .div-wrapper, .overlap-4, .overlap-6, .overlap-group-2, .group,
    .overlap-group, .overlap-8, .rectangle-3, .rectangle-4, .rectangle-5,
    .rectangle-6, .rectangle-7, .form-submit
  `);

  clickableElements.forEach(element => {
    element.addEventListener('click', createRipple);
  });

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
    
    // Search options with their respective URLs (excluding contacto since we're on contacto page)
    const searchOptions = [
      { name: 'Inicio', url: 'index.html' },
      { name: 'Productos', url: 'productos.html' },
      { name: 'Nosotros', url: 'nosotros.html' },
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
});
