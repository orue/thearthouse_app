describe("Make sure site loads", () => {
  it("Page Loads", () => {
    cy.visit("/")
    cy.contains("I Accept").click()

    expect(true).to.equal(true)
  })
})
