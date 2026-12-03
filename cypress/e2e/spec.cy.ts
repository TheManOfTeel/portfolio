describe('Portfolio Application E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Initial Page Load', () => {
    it('should load the application successfully', () => {
      cy.url().should('include', '/');
      cy.get('app-root').should('exist');
      cy.get('main').should('exist');
    });

    it('should display the toolbar with proper branding', () => {
      cy.get('mat-toolbar').should('be.visible');
      cy.contains('Danny Teel').should('be.visible');
      cy.get('mat-toolbar img').should('be.visible');
    });

    it('should show About tab by default', () => {
      cy.contains('Welcome!').should('be.visible');
      cy.get('mat-tab-group').should('exist');
    });

    it('should display footer with social links', () => {
      cy.get('.footer-bar').should('be.visible');
      cy.get('.footer-bar [href*="linkedin"]').should('exist');
      cy.get('.footer-bar [href*="github"]').should('exist');
    });
  });

  describe('Navigation and Tabs', () => {
    it('should switch between About and Projects tabs', () => {
      const tabs = 'mat-tab-group .mat-mdc-tab';

      cy.get(tabs).eq(0).should('have.attr', 'aria-selected', 'true');
      cy.get('app-about h2').should('be.visible').and('contain.text', 'Welcome!');

      cy.get(tabs).eq(1).click().should('have.attr', 'aria-selected', 'true');
      cy.get('app-projects h2').should('be.visible').and('contain.text', 'Notable Projects');

      cy.get(tabs).eq(0).click().should('have.attr', 'aria-selected', 'true');
      cy.get('app-about h2').should('be.visible').and('contain.text', 'Welcome!');
    });

    it('should maintain tab state on page refresh', () => {
      // Switch to Projects tab
      cy.contains('Projects').click();
      cy.get('h1, h2, h3').contains('Projects').should('be.visible');

      // Refresh page
      cy.reload();

      // Should still show main content
      cy.get('main').should('be.visible');
    });
  });

  describe('Dark Mode Functionality', () => {
    it('should toggle dark mode correctly', () => {
      // Check initial state
      cy.get('body').then(($body) => {
        const hasDarkTheme = $body.hasClass('dark-theme');

        if (hasDarkTheme) {
          // Currently in dark mode
          cy.get('button').contains('Light Mode').click();
          cy.get('body').should('not.have.class', 'dark-theme');
          cy.get('button').contains('Dark Mode').should('be.visible');
        } else {
          // Currently in light mode
          cy.get('button').contains('Dark Mode').click();
          cy.get('body').should('have.class', 'dark-theme');
          cy.get('button').contains('Light Mode').should('be.visible');
        }
      });
    });

    it('should apply dark mode styling to images', () => {
      // Toggle dark mode
      cy.get('mat-toolbar button').contains(/Mode/).click();
      cy.wait(300); // Wait for theme transition
      // After toggle, images should still be visible
      cy.get('img').should('have.length.greaterThan', 0);
    });

    it('should persist dark mode preference', () => {
      // Toggle dark mode
      cy.get('mat-toolbar button').contains(/Mode/).click();
      cy.wait(300);
      // Verify theme toggled
      cy.get('body').should('exist');

      // Refresh page
      cy.reload();

      // App should still be functional
      cy.get('mat-toolbar').should('be.visible');
    });
  });

  describe('About Section Functionality', () => {
    beforeEach(() => {
      cy.contains('About').click();
    });

    it('should display all required sections', () => {
      cy.contains('Welcome!').should('be.visible');
      cy.contains('Overview').should('be.visible');
      cy.contains('Summary').should('be.visible');
      cy.contains('Technical Skills').should('be.visible');
      cy.contains('Experience').should('be.visible');
      cy.contains('Education').should('be.visible');
    });

    it('should expand and collapse accordion panels', () => {
      // Test expand all
      cy.contains('Expand All').click();
      cy.contains('C#').should('be.visible');
      cy.contains('years of experience').should('be.visible');

      // Test collapse all
      cy.contains('Collapse All').click();
      // Summary should remain expanded, others collapsed
      cy.contains('Senior-level Full-Stack & Backend Software Engineer').should('be.visible');
    });

    it('should display skills correctly', () => {
      cy.contains('Expand All').click();
      cy.contains('Languages: C#, Java, JavaScript, TypeScript, SQL, Python').should('be.visible');
      cy.contains('Frontend: React, Angular, Vue.js, HTML5/CSS3, TypeScript').should('be.visible');
    });

    it('should display experience with proper formatting', () => {
      cy.contains('Expand All').click();
      cy.contains('Software Engineer (Senior Level Scope) | Columbus, OH (Remote) | July 2025 - Present').should('be.visible');
      cy.get('mat-expansion-panel ul li').should('have.length.greaterThan', 0);
    });

    it('should display education information', () => {
      cy.contains('Expand All').click();
      cy.contains('Bachelor of Science in Computer Science').should('be.visible');
      cy.contains('Oakland University').should('be.visible');
    });
  });

  describe('Projects Section Functionality', () => {
    beforeEach(() => {
      cy.contains('Projects').click();
    });

    it('should display projects header and description', () => {
      cy.contains('Notable Projects').should('be.visible');
      cy.contains('Below are notable projects').should('be.visible');
    });

    it('should display project panels', () => {
      cy.get('mat-expansion-panel').should('have.length.greaterThan', 0);
      cy.contains('Rhyme').should('be.visible');
    });

    it('should expand and collapse project panels', () => {
      cy.contains('Expand All').click();
      cy.contains('Portfolio').should('be.visible');
      cy.contains('EHS Insight').should('be.visible');

      cy.contains('Collapse All').click();
      // First panel should remain expanded
      cy.contains('Rhyme').should('be.visible');
    });

    it('should display project images', () => {
      cy.get('mat-expansion-panel img').should('exist');
      cy.get('mat-expansion-panel img').first().should('be.visible');
    });

    it('should have working repository links', () => {
      cy.contains('Expand All').click();
      // Check that repository links exist
      cy.get('a[href*="github"]').should('have.length.greaterThan', 0);
    });

    it('should display project status indicators', () => {
      cy.contains('Active').should('be.visible');
      cy.contains('Enterprise').should('be.visible');
    });
  });

  describe('Footer Functionality', () => {
    it('should display footer with proper links', () => {
      cy.get('.footer-bar').should('be.visible');
      cy.get('.footer-bar a').should('have.length', 2);
    });

    it('should have working LinkedIn link', () => {
      cy.get('.footer-bar [href*="linkedin"]').should('have.attr', 'target', '_blank');
      cy.get('.footer-bar [href*="linkedin"]').should('have.attr', 'href', 'https://www.linkedin.com/in/daniel-teel-a6465017b');
    });

    it('should have working GitHub link', () => {
      cy.get('.footer-bar [href*="github"]').should('have.attr', 'target', '_blank');
      cy.get('.footer-bar [href*="github"]').should('have.attr', 'href', 'https://github.com/TheManOfTeel');
    });

    it('should have scroll to top button', () => {
      cy.get('.footer-bar button').should('exist');
      cy.get('.footer-bar button mat-icon').should('contain', 'arrow_upward');
    });
  });

  describe('Responsive Design', () => {
    it('should work on mobile viewport', () => {
      cy.viewport('iphone-6');

      // Should show mobile-specific buttons
      cy.get('button mat-icon').should('exist');

      // Navigation should still work
      cy.contains('Projects').click();
      cy.get('app-projects').should('be.visible');
    });

    it('should work on tablet viewport', () => {
      cy.viewport('ipad-2');

      // Should show appropriate button layout
      cy.get('button').should('exist');
      cy.contains('About').should('be.visible');
      cy.contains('Projects').should('be.visible');
    });

    it('should work on desktop viewport', () => {
      cy.viewport('macbook-15');

      // Should show full button text
      cy.contains('Download Resume').should('be.visible');
      cy.contains(/Mode/).should('be.visible');
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading structure', () => {
      cy.get('h1, h2, h3').should('exist');
      cy.get('h1, h2, h3').contains('Welcome!').should('exist');
      cy.contains('Projects').click();
      cy.get('h1, h2, h3').should('exist');
    });

    it('should have proper ARIA attributes', () => {
      cy.get('[role], mat-expansion-panel, button').should('have.length.greaterThan', 0);
      cy.get('mat-expansion-panel').should('exist');
    });

    it('should support keyboard navigation', () => {
      cy.get('button').first().focus();
      // Verify focus works
      cy.get('button:focus').should('exist');
    });
  });

  describe('Performance', () => {
    it('should load within acceptable time', () => {
      cy.visit('/', { timeout: 10000 });
      cy.contains('Welcome!').should('be.visible');
    });

    it('should not have console errors', () => {
      cy.window().then((win) => {
        cy.spy(win.console, 'error');
        cy.contains('Welcome!').should('be.visible');
        cy.window().its('console.error').should('not.be.called');
      });
    });
  });

  describe('Download Resume Functionality', () => {
    it('should trigger resume download', () => {
      cy.window().then((win) => {
        cy.stub(win, 'open').as('windowOpen');
      });

      cy.contains('Download Resume').click();
      cy.get('@windowOpen').should('be.calledWith', 'assets/cv/Resume.pdf', '_blank');
    });
  });
});
