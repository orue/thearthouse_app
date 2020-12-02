<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Exhibitions</li>
          <li>{{ exhibition.slug }}</li>
          <li>Submissions</li>
        </ul>
      </div>
    </div>

    <!-- Start Checkout Area -->
    <section class="checkout-area ptb-60">
      <div class="container">
        <!-- logged in message  -->
        <div v-show="!loggedIn" class="row">
          <div class="col-lg-12 col-ms-12">
            <div class="user-actions">
              <i class="fas fa-sign-in-alt" />
              Submit your artwork for publication in this exhibition. In order to submit an application, please
              <nuxt-link to="/login"> login </nuxt-link> or
              <nuxt-link to="/signup"> create an account.</nuxt-link>
            </div>
          </div>
        </div>

        <div class="row">
          <!-- Wizard start -->
          <div v-show="loggedIn" class="col-md-8 order-md-1">
            <form-wizard
              color="var(--primary)"
              title="Submission"
              subtitle=""
              next-button-text="Continue"
              finish-button-text="Submit Application"
              :start-index="3"
              @on-complete="submitPayment"
            >
              <!-- tab 1 - artist (contact info, bio, etc.)  -->
              <tab-content title="Your info" icon="ti-user" :before-change="checkArtistInfo">
                <div class="tabs-style">
                  <p>Provide some basic information to display with your artwork.</p>

                  <div class="form-group col-md-12 order-md-1">
                    <b-form-input v-model="fullName" placeholder="Enter your Name" @keydown.enter.prevent="() => {}" />
                  </div>

                  <Email v-model="email" />

                  <div class="form-group col-md-12 order-md-1">
                    <vue-phone-number-input v-model="phone" />
                  </div>

                  <div class="form-group col-md-12 order-md-1">
                    <b-form-input
                      v-model="artistUrl"
                      placeholder="Link to your personal website"
                      @keydown.enter.prevent="() => {}"
                    />
                  </div>

                  <div class="form-group col-md-12 order-md-1">
                    <p>
                      Please upload an artist’s statement and CV or Resume to provide context for the work submitted to this
                      exhibition:
                    </p>
                    <b-form-file
                      v-model="artistStatement"
                      placeholder="Upload your artist statement..."
                      drop-placeholder="Drop file here..."
                      accept=".pdf"
                    />
                    <div v-show="artistStatement" class="mt-3">
                      Selected file: {{ artistStatement ? artistStatement.name : "" }}
                    </div>

                    <b-form-file
                      v-model="cvResume"
                      placeholder="Upload your CV / resume..."
                      drop-placeholder="Drop file here..."
                      accept=".pdf"
                    />
                    <div v-show="cvResume" class="mt-3">Selected file: {{ cvResume ? cvResume.name : "" }}</div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 2 - artwork(s)  -->
              <tab-content title="Your Artworks" icon="ti-image" :before-change="checkArtworks">
                <div class="tabs-style">
                  <h4 class="mb-3">Your Artworks</h4>
                  <h5>
                    <strong>Add up to {{ allowedArtworks }} artworks:</strong>
                    <span v-show="artworks.length > 0">({{ remainingArtworks }} left)</span>
                  </h5>

                  <AddArtworkModal :enabled="remainingArtworks > 0" @saveChanges="AddArtwork" />
                  <div class="row">
                    <div v-for="(artwork, idx) in artworks" :key="idx" class="col-lg-3 col-md-3 d-flex align-items-stretch">
                      <ArtworkCard :artwork="artwork" />
                    </div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 3 - payment  -->
              <tab-content title="Payment Info" icon="ti-credit-card" :before-change="checkBilling">
                <div class="tabs-style">
                  <h4 class="mb-3">Payment Information</h4>
                  <div class="form-group col-md-12 order-md-1">
                    <label for="card">Credit or debit card</label>
                    <div id="card" ref="card" class="form-control credit-card text-center" />
                    <div id="card-errors" role="alert">&nbsp;</div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 4 - review -->
              <tab-content title="Review" icon="ti-check-box" :before-change="checkReview">
                <div class="tabs-style">
                  <h4>Review Your Submission</h4>
                  <div class="row">
                    <div class="artist-info-review col-md-12 pl-5 mt-5">
                      <h5 class="text-primary">Your Info:</h5>
                      <h6>Name: {{ fullName }}</h6>
                      <h6>Email: {{ email }}</h6>
                      <h6>Phone: {{ phone }}</h6>
                    </div>

                    <div class="artist-info-review col-md-12 pl-5 mt-5">
                      <h5 class="text-primary">Your Artworks:</h5>
                      <div class="row">
                        <div
                          v-for="(artwork, idx) in artworks"
                          :key="idx"
                          class="col-lg-3 col-md-3 d-flex align-items-stretch"
                        >
                          <ArtworkCard :artwork="artwork" />
                        </div>
                      </div>
                    </div>

                    <div class="exhibition-review col-md-12 pl-5 mt-5">
                      <ul class="list-group mb-3 sticky-top">
                        <h5 class="text-primary">Exhibition: {{ exhibition.title }}</h5>
                        <li class="list-group-item d-flex justify-content-center lh-condensed">
                          <b-img :src="exhibition.thumbUrl" thumbnail rounded="0" />
                          <div class="mt-2 pl-2">
                            <h5 class="my-2 text-left text-primary">{{ exhibition.title }}</h5>
                            <h6 class="text-muted text-left">lorem ipsum</h6>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between lh-condensed">
                          <div>
                            <h6 class="my-0">Submission Fee</h6>
                          </div>
                          <span class="text-muted">{{ price | formatCurrency }} for {{ allowedArtworks }} artworks</span>
                        </li>
                        <li class="list-group-item d-flex justify-content-between">
                          <span>Total (USD)</span>
                          <strong>{{ price | formatCurrency }}</strong>
                        </li>
                      </ul>
                    </div>
                    <div class="form-check col-md-12 pl-5 mt-5">
                      <input id="agreement" v-model="agreeToTerms" type="checkbox" class="form-check-input" />
                      <label for="agreement">I agree to the Terms and conditions.</label>
                    </div>
                  </div>
                </div>
              </tab-content>
            </form-wizard>
          </div>
          <!-- End checkout form -->
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import Email from "@/components/UI/Email"
import AddArtworkModal from "@/components/frontEnd/submissions/AddArtworkModal.vue"
import ArtworkCard from "@/components/user/ArtworkCard.vue"
export default {
  name: "ExhibitionSubmissions",
  components: { Email, AddArtworkModal, ArtworkCard },
  data() {
    return {
      fullName: "",
      email: "",
      phone: "",
      artistUrl: "",
      agreeToTerms: false,
      artworks: [],
      artistStatement: null,
      cvResume: null,
    }
  },
  computed: {
    ...mapState({
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition
      },
      user: (state) => {
        return state.user.user
      },
      remainingArtworks() {
        return this.allowedArtworks - this.artworks.length
      },
    }),
    loggedIn() {
      return this.user.id !== undefined
    },
    allowedArtworks() {
      return this.exhibition.submissionAllowedArtworks || 0
    },
    price() {
      return this.exhibition.submissionFee || 0
    },
    artistInfo() {
      return { fullName: this.fullName, email: this.email, phone: this.phone, artistUrl: this.artistUrl }
    },
  },
  watch: {
    user() {
      if (this.user.email && !this.email) this.email = this.user.email
      if (this.user.phone && !this.phone) this.phone = this.user.phone
      if (this.user.firstName && !this.fullName) this.fullName = `${this.user.firstName} ${this.user.lastName}`
    },
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
    const exhibition = store.state.frontEnd.exhibitions.exhibition
    if (exhibition && exhibition.published === false) {
      return redirect("/exhibitions")
    }
  },
  async mounted() {
    this.email = this.userEmail
    if (this.user.firstName && !this.fullName) this.fullName = `${this.user.firstName} ${this.user.lastName}`
    if (this.user.email && !this.email) this.email = this.user.email
    if (this.user.phone && !this.phone) this.phone = this.user.phone.replace("(", "").replace(")", "").replace(" ", "")

    const elements = this.$stripe.elements()
    this.card = elements.create("card", {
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
    this.card.on("change", function (event) {
      var displayError = document.getElementById("card-errors")
      if (event.error) {
        console.error(event.error.message)
        displayError.textContent = event.error.message
      } else {
        displayError.textContent = ""
      }
    })

    this.card.mount(this.$refs.card)
  },
  methods: {
    AddArtwork(artwork) {
      artwork.coverImageUrl = artwork.images[0].imageUrl
      artwork.artistName = ""
      artwork.url = ""
      this.artworks.push(artwork)
    },
    checkArtistInfo() {
      try {
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    checkArtworks() {
      try {
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    checkBilling() {
      try {
        if (document.getElementById("card-errors").textContent !== "") {
          this.$snotify.error("Please complete the required payment information.")
          return false
        }
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    checkReview() {
      try {
        if (!this.agreeToTerms) {
          this.$snotify.error("Please agree to the terms and conditions before continuing.")
          return false
        }
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    submitPayment() {
      const self = this
      this.$stripe
        .confirmCardPayment(this.paymentIntentSecret, {
          payment_method: {
            card: this.card,
            billing_details: {
              name: `${this.fullName}`,
              email: this.email,
            },
          },
          shipping: {
            name: `${this.fullName}`,
            phone: this.phone,
          },
          receipt_email: this.email,
        })
        .then(function (result) {
          if (result.error) {
            // Show error to your customer (e.g., insufficient funds)
            console.error(result.error.message)
            self.$snotify.error(result.error.message)
          } else {
            // The payment has been processed!
            if (result.paymentIntent.status === "succeeded") {
              self.$store
                .dispatch("cms/exhibitions/addSubmission", {
                  stripeResult: result,
                  artistInfo: self.artistInfo,
                  artworks: self.artworks,
                })
                .then((completedOrder) => {
                  self.$snotify.success("Success -- your submission has been received")
                })
                .catch((error) => {
                  console.error({ error })
                  self.$snotify.error(error)
                })
              // Show a success message to your customer
              // There's a risk of the customer closing the window before callback
              // execution. Set up a webhook or plugin to listen for the
              // payment_intent.succeeded event that handles any business critical
              // post-payment actions.
            }
          }
        })
        .catch((error) => {
          console.error({ error })
          self.$snotify.error(error)
        })
    },
  },
}
</script>

<style lang="scss" scoped></style>
