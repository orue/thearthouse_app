<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: exhibition.title, url: exhibition.url },
        { text: 'Submissions', url: '' },
      ]"
    />

    <section class="checkout-area ptb-60">
      <div class="container">
        <!-- logged in message  -->
        <client-only>
          <div v-show="!loggedIn" class="row">
            <div class="col-lg-12 col-ms-12">
              <div class="user-actions">
                <i class="fas fa-sign-in-alt" />
                <span>
                  Submit your artwork for publication in this exhibition.
                  <nuxt-link to="/login" class="text-primary">Click here to login or create an account</nuxt-link>
                </span>
              </div>
            </div>
          </div>
        </client-only>

        <div class="row">
          <div ref="rightSummary" class="col-md-4 order-md-2 mb-4">
            <ul class="list-group mb-3 sticky-top">
              <li class="list-group-item d-flex justify-content-center lh-condensed">
                <b-img :src="exhibition.thumbUrl" thumbnail rounded="0" />
                <div class="mt-2 pl-2">
                  <h5 class="my-2 text-left text-primary">{{ exhibition.title }}</h5>
                  <h6 class="text-muted text-left">{{ exhibition.subtitle }}</h6>
                </div>
              </li>
              <li class="list-group-item d-flex justify-content-between lh-condensed">
                <div>
                  <h6 class="text-muted pt-1">Fee</h6>
                </div>
                <span class="text-muted">{{ price | formatCurrency }} for {{ allowedArtworks }} artworks</span>
              </li>
              <li class="list-group-item d-flex justify-content-between">
                <span>Total</span>
                <strong>{{ price | formatCurrency }}</strong>
              </li>
            </ul>
            <h5 class="pl-4 pt-2">
              Add up to <b-badge pill variant="dark">{{ allowedArtworks }}</b-badge> artworks
              <span v-show="artworks.length > 0">({{ remainingArtworks }} left)</span>
            </h5>
          </div>

          <!-- Wizard start -->
          <div v-show="loggedIn" class="col-md-8 order-md-1">
            <form-wizard
              ref="formWizard"
              color="var(--primary)"
              title="Submission"
              subtitle=""
              next-button-text="Continue"
              finish-button-text="Submit Application"
              :start-index="submission.formStartIndex || 1"
              @on-complete="submitPayment"
            >
              <!-- tab 1 - artist (contact info, bio, etc.)  -->
              <tab-content title="Your info" icon="ti-user" :before-change="checkArtistInfo">
                <div class="tabs-style">
                  <h4 class="text-primary mb-3">Artist Information</h4>
                  <hr />
                  <Address :key="address.address1" v-model="address" size="small" title="Address:" />
                  <hr />
                  <Email v-model="email" title="Email:" />
                  <hr />
                  <div class="form-group col-md-12 order-md-1">
                    <h4 class="text-primary">Phone number:</h4>
                    <vue-phone-number-input :key="phone" v-model="phone" />
                  </div>
                  <hr />
                  <InputControl
                    v-model="artistUrl"
                    class="col-md-12 mb-3 text-primary"
                    title="Artist Url:"
                    placeholder="http://your.site.here"
                  />
                  <hr />
                  <div class="form-group col-md-12 order-md-1">
                    <h4 class="mb-3 text-primary">Artist Statement</h4>

                    <p>
                      Please upload an artist’s statement and CV or Resume to provide context for the work submitted to this
                      exhibition:
                    </p>
                    <hr />
                    <div class="mb-6">
                      <b-form-file
                        id="artistStatement"
                        ref="artistStatement"
                        v-model="artistStatement"
                        :placeholder="artistStatementPlaceholder"
                        :browse-text="artistStatementBrowseText"
                        drop-placeholder="Drop file here..."
                        accept=".pdf"
                        size="sm"
                        @change="UploadFile"
                      />
                      <!-- <label v-show="artistStatement !== undefined"> {{ (artistStatement || "").split("/").pop() }} </label>
                      <b-button> Change </b-button> -->
                    </div>

                    <hr />
                    <div class="mt-6">
                      <b-form-file
                        id="cvResume"
                        v-model="cvResume"
                        placeholder="Upload your CV / resume (pdf only)..."
                        drop-placeholder="Drop file here..."
                        accept=".pdf"
                        size="sm"
                      />
                    </div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 2 - artwork(s)  -->
              <tab-content lazy title="Your Artworks" icon="ti-gallery" :before-change="checkArtworks">
                <div class="tabs-style">
                  <h4 class="text-primary mb-3">Your Artworks</h4>
                  <hr />

                  <AddArtworkModal
                    :enabled="remainingArtworks > 0"
                    :exhibition-id="exhibition.id || 'undefined'"
                    :submission-id="submission.id || 'undefined'"
                    :artwork="selectedArtwork"
                    @addArtwork="AddArtwork"
                    @saveArtwork="SaveArtwork"
                    @AddArtworkPressed="openAddModal"
                  />

                  <div class="row">
                    <div v-for="(artwork, idx) in artworks" :key="idx" class="col-lg-3 col-md-3 d-flex align-items-stretch">
                      <ArtworkCard
                        :artwork="artwork"
                        @openEditModal="openEditModal(artwork)"
                        @deleteArtwork="deleteArtwork(artwork)"
                      />
                    </div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 3 - payment  -->
              <tab-content title="Payment Info" icon="ti-credit-card" :before-change="checkBilling">
                <div class="tabs-style">
                  <h4 class="text-primary mb-3">Payment Information</h4>
                  <hr />
                  <div class="form-group col-md-12 order-md-1 my-5">
                    <label for="card">Credit or debit card</label>
                    <div id="card" ref="card" class="form-control credit-card text-center" />
                    <div id="card-errors" role="alert">&nbsp;</div>
                  </div>
                </div>
              </tab-content>
              <!-- tab 4 - review -->
              <tab-content title="Review" icon="ti-check-box" :before-change="checkReview">
                <div class="tabs-style">
                  <h4 class="text-primary mb-3">Review Your Submission</h4>
                  <hr />
                  <div class="row">
                    <div class="artist-info-review col-md-12 pl-5 mt-5">
                      <h5 class="text-primary">Your Info:</h5>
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
                          <ArtworkCard
                            :artwork="artwork"
                            :show-delete-button="false"
                            @openEditModal="
                              () => {
                                return false
                              }
                            "
                          />
                        </div>
                      </div>
                    </div>
                    <ExhibitionCard :exhibition="exhibition" />

                    <div class="form-check col-md-12 pl-5 mt-5">
                      <label>
                        <TermsModal @agreeToTerms="agreeToTerms = true" />
                      </label>
                      <i v-show="agreeToTerms" class="fa fa-check text-success" />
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
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import Email from "@/components/UI/Email.vue"
import Address from "@/components/UI/Address.vue"
import AddArtworkModal from "@/components/frontEnd/submissions/AddArtworkModal.vue"
import ExhibitionCard from "@/components/frontEnd/submissions/ExhibitionCard.vue"
import ArtworkCard from "@/components/frontEnd/submissions/ArtworkCard.vue"
import InputControl from "@/components/UI/InputControl"
import TermsModal from "@/components/frontEnd/submissions/TermsModal.vue"

export default {
  name: "ExhibitionSubmissions",
  components: {
    Address,
    Email,
    AddArtworkModal,
    ArtworkCard,
    ExhibitionCard,
    InputControl,
    BreadCrumbs,
    TermsModal,
  },
  data() {
    return {
      address: {},
      email: "",
      phone: "",
      artistUrl: "",
      agreeToTerms: false,
      artworks: [],
      selectedArtwork: undefined,
      artistStatement: null,
      artistStatementText: "Upload your artist statement (pdf only)...",
      artistStatementBrowseText: "Browse",
      cvResume: null,
      fileUploadTasks: [],
    }
  },
  computed: {
    ...mapState({
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition
      },
      submission: (state) => {
        return state.cms.exhibitions.submission
      },
      user: (state) => {
        return state.user.user
      },
      remainingArtworks() {
        return this.allowedArtworks - this.artworks.length
      },
      changesMade() {
        return this.artworks.length !== this.submission.artworks.length
      },
    }),
    termsOfUse() {
      return this.$store.getters["cms/settings/termsOfUse"]
    },
    loggedIn() {
      return this.user.id && this.user.anonymous !== true
    },
    allowedArtworks() {
      return this.exhibition.submissionAllowedArtworks || 0
    },
    price() {
      return this.exhibition.submissionFee || 0
    },
    priceMessage() {
      return `${this.allowedArtworks} for ${this.price}`
    },
    artistInfo() {
      return { address: this.address, email: this.email, phone: this.phone, artistUrl: this.artistUrl }
    },
    editedSubmission() {
      return {
        id: this.submission.id,
        artistInfo: this.artistInfo,
        artworks: this.artworks,
      }
    },
    paymentIntentSecret() {
      return this.submission.paymentIntentSecret || ""
    },
    stripeAddress() {
      return {
        line1: this.address.address1,
        line2: this.address.address2,
        city: this.address.city,
        country: this.address.selectedCountry,
        postal_code: this.address.postalCode,
        state: this.address.stateProvinceRegion,
      }
    },
  },
  watch: {
    user() {
      this.$store.dispatch("cms/exhibitions/fetchSubmissionByUserId", this.exhibition.slug)

      if (this.user.email && !this.email) this.email = this.user.email
      if (this.user.phone && !this.phone) this.phone = this.user.phone
      if (this.user.name && !this.name) this.name = this.user.name
      if (this.user.address.address1 && !this.address.address1) this.address = { ...this.user.address }
    },
    submission() {
      if (this.submission.artistInfo) {
        this.address = { ...this.submission.artistInfo.address }
        this.email = this.submission.artistInfo.email
        this.phone = this.submission.artistInfo.phone
        this.artistUrl = this.submission.artistInfo.artistUrl || ""
      }
      if (this.submission.artworks) this.artworks = [...this.submission.artworks]
      if (this.submission.email) this.artworks = this.submission.email
      if (this.submission.phone) this.artworks = this.submission.phone
      if (this.submission.formStartIndex > 1) {
        if (this.submission.formStartIndex < 5) {
          const formWizard = this.$refs.formWizard
          for (let i = 0; i <= this.submission.formStartIndex; i++) {
            formWizard.activateTabAndCheckStep(i)
          }
        } else {
          this.$router.push(`/submissions/success?submissionId=${this.submission.id}`)
        }
      }
      if (this.submission.artistStatement) {
        const fileName = this.submission.artistStatement.split("/").pop()
        this.artistStatement = new File([""], this.submission.artistStatement.split("/").pop())
        this.artistStatementPlaceholder = fileName
        this.artistStatementBrowseText = "Change"
      }
      if (this.submission.cvResume) this.cvResume = this.submission.cvResume
    },
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
    const exhibition = store.state.frontEnd.exhibitions.exhibition
    if (exhibition) {
      if (exhibition.published === false) return redirect("/exhibitions")

      const submissionDeadline = moments.TimeStamp(exhibition.submissionDeadline)
      const currentDate = moments.TimeStamp(Date.now())

      if (submissionDeadline < currentDate) {
        // maybe show a "submission past deadline" message here instead of redirecting
        return redirect(`/exhibitions/${params.exhibitionSlug}`)
      }
    }

    const submission = await store.dispatch("cms/exhibitions/fetchSubmissionByUserId", params.exhibitionSlug)
    if (submission) {
      if (submission.formStartIndex && submission.formStartIndex === 5) {
        return redirect(`/submissions/success?submissionId=${submission.id}`)
      }
    } else {
      await store.dispatch("cms/exhibitions/addSubmission", { exhibitionSlug: params.exhibitionSlug })
    }
  },
  async beforeRouteLeave(to, from, next) {
    if (!this.changesMade) {
      next()
    } else {
      const value = await this.$bvModal.msgBoxConfirm(
        `You have unsaved changes - are you sure you want to leave the page?`,
        {
          title: "Unsaved changes",
          size: "sm",
          buttonSize: "sm",
          okVariant: "danger",
          okTitle: "Yes",
          cancelTitle: "No",
          headerBgVariant: "danger",
          headerTextVariant: "light",
          noCloseOnBackdrop: true,
          hideBackdrop: true,
          contentClass: "shadow",
        }
      )

      if (value) {
        next()
      }
    }
  },
  async mounted() {
    await this.$store.dispatch("cms/settings/fetchAll")

    this.email = this.userEmail
    if (this.user.name && !this.name) this.name = this.user.name
    if (this.user.email && !this.email) this.email = this.user.email
    if (this.user.phone && !this.phone) this.phone = this.user.phone.replace("(", "").replace(")", "").replace(" ", "")
    if (this.user.address && this.user.address.address1 && !this.address.address1) this.address = { ...this.user.address }

    if (this.submission.artistInfo && this.submission.artistInfo.address) {
      this.address = { ...this.submission.artistInfo.address }
      this.email = this.submission.artistInfo.email
      this.phone = this.submission.artistInfo.phone
      this.artistUrl = this.submission.artistInfo.artistUrl || ""
    }
    if (this.submission.artworks) this.artworks = [...this.submission.artworks]
    if (this.submission.email) this.artworks = this.submission.email
    if (this.submission.phone) this.artworks = this.submission.phone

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
    async AddArtwork(artwork) {
      const primaryImage = artwork.images[0]
      artwork.coverImageUrl = primaryImage ? primaryImage.imageUrl : ""
      artwork.artistName = ""
      artwork.url = ""
      if (artwork.id === undefined) {
        artwork.id = this.artworks.length + 1
      }
      this.artworks.push(artwork)
      this.selectedArtwork = undefined

      await this.$store.dispatch("cms/exhibitions/editSubmission", {
        exhibitionSlug: this.exhibition.slug,
        submission: { ...this.editedSubmission },
      })
    },
    async SaveArtwork(artwork) {
      this.deleteArtwork(artwork)
      await this.AddArtwork(artwork)
    },
    openEditModal(artwork) {
      this.selectedArtwork = { ...artwork, key: artwork.id }
      this.$bvModal.show("add-artwork")
    },
    openAddModal() {
      this.selectedArtwork = undefined
      this.$bvModal.show("add-artwork")
    },
    deleteArtwork(artwork) {
      this.artworks = this.artworks.filter((a) => {
        return a.id !== artwork.id
      })
    },
    UploadFile(event) {
      const attribute = event.target.id
      const file = event.target.files[0]
      const metadata = {
        contentType: "application/pdf",
      }

      const exhibitionFilePath = `exhibitions/${this.$route.params.exhibitionSlug}/`
      const submissionFilePath = `${exhibitionFilePath}submissions/${this.submission.id}`
      const targetFilePath = `${submissionFilePath}/${file.name}`
      const fireStorage = require("firebase/app").storage()
      const uploadTask = fireStorage.ref().child(targetFilePath).put(file, metadata)

      const fileBaseUrl = process.env.fileBaseUrl
      const fullPath = `${fileBaseUrl}/${targetFilePath}`

      this.fileUploadTasks.push({ promise: uploadTask, attribute, targetPath: fullPath })
    },
    async checkArtistInfo() {
      try {
        if (!this.address.isValid) throw new Error("Please provide a valid address")
        if (!this.email) throw new Error("Please provide a valid email address")
        if (!this.phone) throw new Error("Please provide a valid phone number")
        if (!this.artistStatement && !this.cvResume) throw new Error("Plesae provide an artist statement or a CV")

        await this.$store.dispatch("cms/exhibitions/editSubmission", {
          exhibitionSlug: this.exhibition.slug,
          submission: {
            ...this.editedSubmission,
            status: "Completed Artist Info",
            formStartIndex: 2,
          },
          fileUploadTasks: this.fileUploadTasks,
        })

        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    async checkArtworks() {
      try {
        if (this.artworks.length === 0) throw new Error("Please add at least one artwork before continuing")
        await this.$store.dispatch("cms/exhibitions/editSubmission", {
          exhibitionSlug: this.exhibition.slug,
          submission: {
            ...this.editedSubmission,
            status: "Added Artworks",
            formStartIndex: 2,
          },
        })
        return true
      } catch (error) {
        this.$snotify.error(error.message)
        return false
      }
    },
    async checkBilling() {
      try {
        if (document.getElementById("card-errors").textContent !== "")
          throw new Error("Please complete the required payment information.")

        await this.$store.dispatch("cms/exhibitions/editSubmission", {
          exhibitionSlug: this.exhibition.slug,
          submission: {
            ...this.editedSubmission,
            status: "Created PaymentIntent",
            formStartIndex: 2,
          },
        })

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
            address: this.stripeAddress,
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
                .dispatch("cms/exhibitions/editSubmission", {
                  exhibitionId: self.exhibition.id,
                  submission: {
                    ...self.editedSubmission,
                    stripeResult: result,
                    status: "Pending Review",
                    formStartIndex: 5,
                  },
                })
                .then((completedOrder) => {
                  self.$snotify.success("Success -- your submission has been received")
                  self.$router.push(`/submissions/success?submissionId=${self.submission.id}`)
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
  head() {
    return { title: "Artwork Submission - The Art House Gallery" }
  },
}
</script>

<style lang="scss" scoped></style>
