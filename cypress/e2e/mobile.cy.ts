describe('Mobile Responsiveness Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Mobile Layout (iPhone 6)', () => {
    beforeEach(() => {
      cy.viewport('iphone-6');
    });

    it('should display mobile-optimized toolbar', () => {
      cy.get('mat-toolbar').should('be.visible');
      cy.contains('Danny Teel').should('be.visible');
    });

    it('should display mobile-optimized footer', () => {
      cy.get('.footer-bar').should('be.visible');
      cy.get('.footer-toolbar').should('exist');
    });

    it('should show icon buttons instead of text buttons', () => {
      cy.get('button mat-icon').should('have.length.greaterThan', 0);
      cy.get('button').should('be.visible');
    });

    it('should display tabs with icons', () => {
      cy.get('mat-tab-header mat-icon').should('have.length.greaterThan', 0);
      cy.contains('About').should('be.visible');
      cy.contains('Projects').should('be.visible');
    });

    it('should handle touch interactions', () => {
      cy.contains('Projects').click();
      cy.get('app-projects').should('be.visible');
    });

    it('should display mobile-optimized expand/collapse buttons', () => {
      cy.get('button mat-icon').should('exist');
    });

    it('should maintain functionality in mobile view', () => {
      cy.get('button').first().click();
      cy.get('body').should('be.visible');

      cy.contains('Projects').click();
      cy.get('app-projects').should('be.visible');
    });
  });

  describe('Tablet Layout (iPad)', () => {
    beforeEach(() => {
      cy.viewport('ipad-2');
    });

    it('should display tablet-optimized layout', () => {
      cy.get('mat-toolbar').should('be.visible');
      cy.contains('Download Resume').should('be.visible');
    });

    it('should display tablet-optimized footer', () => {
      cy.get('.footer-bar').should('be.visible');
      cy.get('.footer-toolbar').should('exist');
    });

    it('should show appropriate button sizes', () => {
      cy.get('button').should('be.visible');
      cy.get('button mat-icon').should('exist');
    });

    it('should handle tablet-specific interactions', () => {
      cy.contains('Projects').click();
      cy.get('app-projects').should('be.visible');
    });
  });

  describe('Desktop Layout (MacBook)', () => {
    beforeEach(() => {
      cy.viewport('macbook-15');
    });

    it('should display full desktop layout', () => {
      cy.contains('Download Resume').should('be.visible');
      cy.contains(/Mode/).should('be.visible');
    });

    it('should display desktop-optimized footer', () => {
      cy.get('.footer-bar').should('be.visible');
      cy.get('.footer-toolbar').should('exist');
    });

    it('should show full button text', () => {
      cy.get('button').contains('Download Resume').should('be.visible');
      cy.get('button').contains(/Dark Mode|Light Mode/).should('be.visible');
    });
  });

  describe('Orientation Changes', () => {
    it('should handle orientation change from portrait to landscape', () => {
      cy.viewport('iphone-6', 'portrait');
      cy.contains('About').should('be.visible');

      cy.viewport('iphone-6', 'landscape');
      cy.contains('About').should('be.visible');
      cy.get('mat-toolbar').should('be.visible');
    });

    it('should center the image viewer within a landscape viewport', () => {
      cy.viewport(667, 375);
      cy.contains('Projects').click();
      cy.get('mat-expansion-panel-header').contains('MDARD LPS').click();
      cy.get('button[aria-label="View MDARD LPS image"]').click();

      cy.window().then((win) => {
        cy.get('.cdk-overlay-pane.image-viewer-dialog').should(($pane) => {
          const pane = $pane[0];
          const paneRect = pane.getBoundingClientRect();
          const image = pane.querySelector('.image-viewer-content img') as HTMLImageElement;
          const imageRect = image.getBoundingClientRect();
          const surface = pane.querySelector('.mat-mdc-dialog-surface') as HTMLElement;
          const viewportWidth = win.document.documentElement.clientWidth;
          const viewportHeight = win.visualViewport?.height ?? win.document.documentElement.clientHeight;
          const viewportCenter = viewportWidth / 2;

          expect(paneRect.left).to.be.greaterThan(0);
          expect(paneRect.right).to.be.lessThan(viewportWidth);
          expect(paneRect.top).to.be.at.least(0);
          expect(paneRect.bottom).to.be.at.most(viewportHeight);
          expect(paneRect.left + paneRect.width / 2).to.be.closeTo(viewportCenter, 2);
          expect(imageRect.left + imageRect.width / 2).to.be.closeTo(viewportCenter, 3);
          expect(imageRect.top).to.be.greaterThan(paneRect.top);
          expect(imageRect.bottom).to.be.lessThan(paneRect.bottom);
          expect(surface.scrollHeight).to.be.at.most(surface.clientHeight + 1);
        });
      });
    });

    it('should size the image viewer proportionally on tablet portrait and landscape', () => {
      for (const [width, height] of [[768, 1024], [1024, 768]]) {
        cy.viewport(width, height);
        cy.contains('Projects').click();
        cy.get('mat-expansion-panel-header').contains('MDARD LPS').click();
        cy.get('button[aria-label="View MDARD LPS image"]').click();

        cy.get('.cdk-overlay-pane.image-viewer-dialog').should(($pane) => {
          const pane = $pane[0];
          const paneRect = pane.getBoundingClientRect();
          const content = pane.querySelector('.image-viewer-content') as HTMLElement;
          const contentRect = content.getBoundingClientRect();
          const image = content.querySelector('img') as HTMLImageElement;
          const imageRect = image.getBoundingClientRect();
          const expectedContentHeight = Math.min(height * 0.65, width * 0.7, 850);
          const viewportWidth = pane.ownerDocument.documentElement.clientWidth;

          expect(contentRect.height).to.be.closeTo(expectedContentHeight, expectedContentHeight * 0.03);
          expect(imageRect.height).to.be.at.most(contentRect.height);
          expect(paneRect.top).to.be.at.least(0);
          expect(paneRect.bottom).to.be.at.most(height);
          expect(paneRect.left + paneRect.width / 2).to.be.closeTo(viewportWidth / 2, 2);
        });

        cy.get('.image-viewer-header button[aria-label="Close image viewer"]').click();
        cy.get('mat-expansion-panel-header').contains('MDARD LPS').click();
      }
    });
  });

  it('should not show horizontal overflow in the image viewer', () => {
    cy.viewport(1280, 900);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('MDARD LPS').click();
    cy.get('button[aria-label="View MDARD LPS image"]').click();

    cy.get('.mat-mdc-dialog-surface').should(($surface) => {
      const surface = $surface[0];
      expect(surface.scrollWidth).to.be.at.most(surface.clientWidth);
    });

    cy.get('.image-viewer-content').should(($content) => {
      const content = $content[0];
      expect(content.scrollWidth).to.be.at.most(content.clientWidth);
    });
  });

  it('should zoom the viewer image and allow scrolling to inspect it', () => {
    cy.viewport(667, 375);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('MDARD LPS').click();
    cy.get('button[aria-label="View MDARD LPS image"]').click();

    let fittedImageWidth = 0;
    cy.get('.image-viewer-content img').then(($image) => {
      fittedImageWidth = $image[0].getBoundingClientRect().width;
    });

    cy.get('.image-viewer-zoom-toggle').click()
      .should('have.attr', 'aria-pressed', 'true')
      .and('have.attr', 'aria-label', 'Zoom out of MDARD LPS');
    cy.get('.image-viewer-content img').should(($image) => {
      expect($image[0].getBoundingClientRect().width).to.be.greaterThan(fittedImageWidth);
    });
    cy.get('.image-viewer-content').should(($content) => {
      expect($content[0].scrollWidth).to.be.greaterThan($content[0].clientWidth);
    });
    cy.get('.image-viewer-header button[aria-label="Close image viewer"]').should('be.visible');

    cy.get('.image-viewer-zoom-toggle').click()
      .should('have.attr', 'aria-pressed', 'false')
      .and('have.attr', 'aria-label', 'Zoom in on MDARD LPS');
  });

  it('should keep the viewer size stable when zooming in portrait on a phone', () => {
    cy.viewport(393, 852);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('Relativity Review Center').click();
    cy.get('button[aria-label="View Relativity Review Center image"]').click();

    cy.window().then((win) => {
      const availableWidth = win.document.documentElement.clientWidth;
      cy.get('.image-viewer-content').should(($content) => {
        expect($content[0].getBoundingClientRect().height)
          .to.be.closeTo(Math.min(availableWidth * 0.75, 400), 1);
      });
    });

    let fittedWidth = 0;
    let fittedHeight = 0;
    cy.get('.cdk-overlay-pane.image-viewer-dialog').then(($pane) => {
      const rect = $pane[0].getBoundingClientRect();
      fittedWidth = rect.width;
      fittedHeight = rect.height;
    });

    cy.get('.image-viewer-zoom-toggle').click();
    cy.get('.cdk-overlay-pane.image-viewer-dialog').should(($pane) => {
      const rect = $pane[0].getBoundingClientRect();
      expect(rect.width).to.be.closeTo(fittedWidth, 1);
      expect(rect.height).to.be.closeTo(fittedHeight, 1);
    });
    cy.get('.image-viewer-content').should(($content) => {
      expect($content[0].scrollWidth).to.be.greaterThan($content[0].clientWidth);
    });
  });

  it('should keep the viewer size stable when zooming on desktop', () => {
    cy.viewport(1280, 900);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('Relativity Review Center').click();
    cy.get('button[aria-label="View Relativity Review Center image"]').click();

    let fittedWidth = 0;
    let fittedHeight = 0;
    cy.get('.cdk-overlay-pane.image-viewer-dialog').then(($pane) => {
      const rect = $pane[0].getBoundingClientRect();
      fittedWidth = rect.width;
      fittedHeight = rect.height;
    });

    cy.get('.image-viewer-zoom-toggle').click();
    cy.get('.cdk-overlay-pane.image-viewer-dialog').should(($pane) => {
      const rect = $pane[0].getBoundingClientRect();
      expect(rect.width).to.be.closeTo(fittedWidth, 1);
      expect(rect.height).to.be.closeTo(fittedHeight, 1);
    });
  });

  it('should clean up the viewer when reopening images across project panels', () => {
    cy.viewport(1280, 900);
    cy.contains('Projects').click();
    cy.get('app-projects').contains('Collapse All').click();

    const imageTitles = ['MDARD LPS', 'Relativity Review Center', 'MDARD LPS', 'Relativity Review Center'];
    for (const title of imageTitles) {
      const header = cy.get('app-projects').contains('mat-expansion-panel-header', title);
      header.click();
      header.should('have.attr', 'aria-expanded', 'true');

      cy.get(`button[aria-label="View ${title} image"]`).should('be.visible').click();
      cy.get('.image-viewer-zoom-toggle').click();
      cy.get('.image-viewer-zoom-toggle').click();
      cy.get('.image-viewer-header button[aria-label="Close image viewer"]').click();
      cy.get('.image-viewer-dialog').should('not.exist');
      cy.get('.cdk-overlay-backdrop').should('not.exist');

      header.click();
      header.should('have.attr', 'aria-expanded', 'false');
      header.closest('mat-expansion-panel').find('.mat-expansion-panel-content-wrapper').should(($wrapper) => {
        expect($wrapper[0].getBoundingClientRect().height).to.equal(0);
      });
    }

    cy.get('main').should('be.visible');
  });

  it('should keep the image viewer close button visible with a long title', () => {
    cy.viewport(320, 568);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('Michigan State Police CAP').click();
    cy.get('button[aria-label="View Michigan State Police CAP image"]').click();

    cy.get('.image-viewer-header').within(() => {
      cy.get('h2').should('be.visible');
      cy.get('button[aria-label="Close image viewer"]').should('be.visible');
    });

    cy.window().then((win) => {
      cy.get('.image-viewer-header').should(($header) => {
        const heading = $header.find('h2')[0].getBoundingClientRect();
        const closeButton = $header.find('button[aria-label="Close image viewer"]')[0].getBoundingClientRect();

        expect(heading.right).to.be.at.most(closeButton.left);
        expect(closeButton.right).to.be.at.most(win.document.documentElement.clientWidth);
        expect(closeButton.bottom).to.be.at.most(win.visualViewport?.height ?? win.document.documentElement.clientHeight);
      });
    });
  });

  it('should not add leading whitespace to a wrapped title on an iPhone Pro viewport', () => {
    cy.viewport(393, 852);
    cy.contains('Projects').click();
    cy.get('mat-expansion-panel-header').contains('Relativity Review Center').click();
    cy.get('button[aria-label="View Relativity Review Center image"]').click();

    cy.get('.image-viewer-header h2').should('have.text', 'Relativity Review Center');
    cy.get('.image-viewer-header button[aria-label="Close image viewer"]').should('be.visible');
  });

  describe('Touch and Gesture Support', () => {
    beforeEach(() => {
      cy.viewport('iphone-6');
    });

    it('should support tap interactions', () => {
      cy.contains('Projects').click();
      cy.get('app-projects').should('be.visible');
    });

    it('should handle accordion panel interactions on mobile', () => {
      cy.viewport('iphone-6');
      cy.contains('About').click({ force: true });
      // Let the accordion transition finish before interacting with its panel.
      cy.wait(300);
      cy.get('mat-expansion-panel').should('have.length.greaterThan', 0);
      cy.get('mat-expansion-panel-header').first().click({ force: true });
      // Let the expansion transition finish before checking the panel.
      cy.wait(500);
      cy.get('mat-expansion-panel').should('exist');
    });
  });
});
