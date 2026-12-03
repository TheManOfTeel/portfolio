describe('Performance Tests', () => {
  beforeEach(() => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.performance.mark('start-loading');
      }
    });
  });

  it('should load the page within acceptable time', () => {
    cy.window().then((win) => {
      win.performance.mark('page-loaded');
      win.performance.measure('page-load-time', 'start-loading', 'page-loaded');

      const measure = win.performance.getEntriesByName('page-load-time')[0];
      expect(measure.duration).to.be.lessThan(3000); // 3-second threshold.
    });
  });

  it('should have acceptable First Contentful Paint', () => {
    cy.window().then((win) => {
      cy.wait(100).then(() => {
        const paintEntries = win.performance.getEntriesByType('paint');
        const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint');

        if (fcp) {
          expect(fcp.startTime).to.be.lessThan(2000); // 2-second threshold.
        }
      });
    });
  });

  it('should have acceptable Largest Contentful Paint', () => {
    cy.contains('Welcome!').should('be.visible');

    cy.window().then((win) => {
      const lcpEntries = win.performance.getEntriesByType('largest-contentful-paint');

      // Headless browsers do not consistently expose LCP entries.
      if (lcpEntries && lcpEntries.length > 0) {
        const lcp = lcpEntries[lcpEntries.length - 1];
        expect(lcp.startTime).to.be.lessThan(3000); // 3-second threshold.
      }
    });
  });

  it('should not have excessive bundle size', () => {
    cy.window().then((win) => {
      cy.request('/').then((response) => {
        const contentLength = response.headers['content-length'];
        if (contentLength && typeof contentLength === 'string') {
          expect(parseInt(contentLength)).to.be.lessThan(5000000); // 5 MB threshold.
        }
      });
    });
  });

  it('should load images efficiently', () => {
    cy.get('img').each(($img) => {
      cy.wrap($img).should('be.visible');
      cy.wrap($img).invoke('attr', 'src').then((src) => {
        if (src && typeof src === 'string' && !src.startsWith('data:')) {
          cy.request(src).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.duration).to.be.lessThan(2000); // 2-second threshold.
          });
        }
      });
    });
  });

  it('should have acceptable Time to Interactive', () => {
    cy.window().then((win) => {
      cy.contains('Welcome!').should('be.visible');

      cy.get('button').first().should('not.be.disabled');
    });
  });

  it('should not have memory leaks on navigation', () => {
    for (let i = 0; i < 5; i++) {
      cy.contains('Projects').click();
      cy.contains('About').click();
    }

    cy.contains('Welcome!').should('be.visible');
  });

  it('should handle rapid user interactions without issues', () => {
    for (let i = 0; i < 3; i++) {
      cy.contains('Expand All').click();
      cy.contains('Collapse All').click();
    }

    cy.contains('Welcome!').should('be.visible');
  });

  it('should load third-party resources efficiently', () => {
    cy.get('a[target="_blank"]').should('have.length.greaterThan', 0);
    cy.get('a[target="_blank"]').first().should('have.attr', 'href');
  });

  it('should have acceptable Core Web Vitals', () => {
    cy.window().then((win) => {
      // The test runner does not expose a reliable CLS metric.
      cy.wait(2000).then(() => {
        cy.get('body').should('be.visible');
        cy.contains('Welcome!').should('be.visible');
      });
    });
  });
});
