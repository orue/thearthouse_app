<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: exhibition.title, url: exhibition.url },
        { text: 'Submissions', url: '' },
      ]"
    />

    <section class="contact-area ptb-60">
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
          <!-- welcome message -->
          <div class="col-md-8">
            <CKViewer :html-content="submissionsText" />
          </div>
          <!-- right side -->
          <div class="col-md-4 mt-4">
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
        </div>
        <div class="row">
          <div class="col-md-12 mt-3">
            <div v-show="submission.id">
              <span class="text-primary mr-2">You have a partially-complete submission </span>
              <nuxt-link to="../submissions" class="btn btn-primary"> continue your submission </nuxt-link>
              <a href="#" class="btn btn-danger" @click="DeleteSubmission"> delete your submission </a>
            </div>
            <div v-show="!submission.id">
              <nuxt-link to="../submissions" class="btn btn-primary"> Submit your artworks </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex"
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  name: "ExhibitionSubmissions",
  components: { CKViewer, BreadCrumbs },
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
    ...mapGetters("resources", ["submissionsText"]),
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
    if (submission && submission.formStartIndex && submission.formStartIndex === 5) {
      return redirect(`/submissions/success?submissionId=${submission.id}`)
    }
  },
  methods: {
    async DeleteSubmission() {
      await this.$store.dispatch("cms/exhibitions/deleteSubmission", {
        exhibitionSlug: this.exhibition.slug,
        submissionId: this.submission.id,
      })
    },
  },
  head() {
    return {
      title: `Submissions - The Art House Gallery`,
    }
  },
}
</script>
