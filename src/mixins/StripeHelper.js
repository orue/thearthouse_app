export default {
  InitializeCard(stripe, errorDivId = "card-errors") {
    const elements = stripe.elements()
    const card = elements.create("card", {
      iconStyle: "solid",
      style: {
        base: {
          iconColor: "#df8023 ",
          fontSize: "16px",
          fontSmoothing: "antialiased",
          fontWeight: 300,
          fontFamily: "Roboto, sans-serif",
          lineHeight: "1.429",
          "::placeholder": {
            color: "#686868",
          },
        },
      },
    })
    card.on("change", function (event) {
      var displayError = document.getElementById(errorDivId)
      if (event.error) {
        console.error(event.error.message)
        displayError.textContent = event.error.message
      } else {
        displayError.textContent = ""
      }
    })
    return card
  },

  async ProcessPayment(stripe, self) {
    return stripe.confirmCardPayment(self.paymentIntentSecret, {
      payment_method: {
        card: self.card,
        billing_details: {
          name: `${self.fullName}`,
          email: self.email,
        },
      },
      shipping: {
        name: `${self.fullName}`,
        phone: self.phone,
        address: self.stripeAddress,
      },
      receipt_email: self.email,
    })
  },
}
