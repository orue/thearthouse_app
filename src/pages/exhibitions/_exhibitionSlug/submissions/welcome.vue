<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Exhibitions</li>
          <li>{{ exhibition.title }}</li>
          <li>Submissions</li>
        </ul>
      </div>
    </div>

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

        <!-- right side -->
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
          </div>

          <!-- welcome message -->
          <div class="tabs-style">
            <p>
              Artwork submitted for this exhibition by artists not currently represented by The Art House Gallery will not be
              offered for sale. Artists are required to provide contact information and/or a link to allow individuals not
              representing the gallery to contact the artist with inquiries about their work.
            </p>

            <div v-show="submission.id">
              You have a partially-complete submission --
              <nuxt-link to="../submissions"> continue your submission </nuxt-link>
            </div>
            <div v-show="!submission.id">
              <nuxt-link to="../submissions"> submit your artworks </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import Email from "@/components/UI/Email.vue"
import Address from "@/components/UI/Address.vue"
import AddArtworkModal from "@/components/frontEnd/submissions/AddArtworkModal.vue"
import ExhibitionCard from "@/components/frontEnd/submissions/ExhibitionCard.vue"
import ArtworkCard from "@/components/frontEnd/submissions/ArtworkCard.vue"

export default {
  name: "ExhibitionSubmissions",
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
    }),
    loggedIn() {
      return this.user.id && this.user.anonymous !== true
    },
    allowedArtworks() {
      return this.exhibition.submissionAllowedArtworks || 0
    },
    price() {
      return this.exhibition.submissionFee || 0
    },
    submissionUrl() {
      return "submissions"
    },
  },
  watch: {
    user() {
      this.$store.dispatch("cms/exhibitions/fetchSubmissionByUserId", this.exhibition.slug)
    },
    submission() {
      if (this.submission.formStartIndex === 5) {
        this.$router.push(`/submissions/success?submissionId=${this.submission.id}`)
      }
    },
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
    const exhibition = store.state.frontEnd.exhibitions.exhibition
    if (exhibition && exhibition.published === false) {
      return redirect("/exhibitions")
    }

    const submission = await store.dispatch("cms/exhibitions/fetchSubmissionByUserId", params.exhibitionSlug)
    if (submission && submission.formStartIndex && submission.formStartIndex === 5) {
      return redirect(`/submissions/success?submissionId=${submission.id}`)
    }
  },
  head() {
    return {
      title: `Submissions - The Art House Gallery`,
    }
  },
}
</script>
