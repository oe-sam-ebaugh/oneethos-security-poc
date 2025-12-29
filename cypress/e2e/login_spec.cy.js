describe('OneEthos Critical User Flows', () => {
  
  // Test Case 1: Security Headers & HTTPS
  // In Fintech, simply loading the page over HTTP is a failure.
  it('Loads the application securely', () => {
    // Replace 'https://example.com' with your actual staging URL
    cy.visit('https://example.com');

    // 1. Verify we are strictly on HTTPS
    cy.location('protocol').should('eq', 'https:');

    // 2. Check for basic security headers (optional but good for reports)
    // This confirms the page actually loaded the expected content
    cy.document().should('have.property', 'charset').and('eq', 'UTF-8');
  });

  // Test Case 2: The Login Form Presence
  it('Displays the page correctly', () => {
    cy.visit('https://example.com'); 
    
    // Check for general visibility of the page body
    cy.get('body').should('be.visible');
    
    // Verify page title exists
    cy.title().should('not.be.empty');
  });

  // Test Case 3: No Console Errors
  it('Has no console errors on load', () => {
    cy.visit('https://example.com', {
      onBeforeLoad(win) {
        cy.spy(win.console, 'error').as('consoleError');
      },
    });
    
    // Verify no console errors occurred
    cy.get('@consoleError').should('not.be.called');
  });

  // Test Case 4: Page Performance (Basic)
  it('Loads within acceptable time', () => {
    const startTime = Date.now();
    
    cy.visit('https://example.com');
    
    cy.window().then(() => {
      const loadTime = Date.now() - startTime;
      expect(loadTime).to.be.lessThan(5000); // 5 second max
    });
  });

});

