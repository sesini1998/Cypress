describe("Login Feature", () => {

    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/index.html");
    });

    it("should login successfully", () => {

        cy.get("#email")
            .type("admin@test.com");

        cy.get("#password")
            .type("Password123");

        cy.get("#login-btn")
            .click();

        cy.url()
            .should("include", "dashboard.html");

        cy.contains("Welcome")
            .should("be.visible");

    });

});
