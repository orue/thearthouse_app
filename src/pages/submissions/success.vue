<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Submissions', url: '' }]" />
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" />Your submission has been received and is pending approval.</h2>
        </div>
        <div class="row">
          <div class="col-md-12 text-center">
            <h4>Thank you</h4>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

import BreadCrumbs from "@/components/UI/BreadCrumbs"

export default {
  name: "Receipt",
  components: { BreadCrumbs },
  data() {
    return {
      submissionId: undefined,
    }
  },
  async middleware({ store, redirect, params, query }) {
    await store.dispatch("frontEnd/exhibitions/fetchSubmissionById", {
      exhibitionSlug: params.exhibitionSlug,
      submissionId: params.submissionId,
      artworkId: 1,
    })
  },
  async mounted() {
    this.submissionId = this.$route.query.submissionId
  },

  head() {
    return {
      title: "Submissions Receipt - The Art House Gallery",
    }
  },
}
</script>
