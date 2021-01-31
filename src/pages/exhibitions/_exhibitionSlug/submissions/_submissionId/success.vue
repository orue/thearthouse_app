<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Submissions', url: '' },
        { text: 'Confirmation', url: '' },
      ]"
    />
    <section class="contact-area ptb-60">
      <div class="container">
        <!-- <div class="section-title">
          <h2><span class="dot" />Your submission has been received and is pending approval.</h2>
        </div> -->
        <CKViewer :html-content="submissionReceiptHtml || ''" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer.vue"

export default {
  name: "Receipt",
  components: { BreadCrumbs, CKViewer },
  data() {
    return {
      exhibitionSlug: undefined,
      submissionId: undefined,
    }
  },
  computed: {
    ...mapGetters("cms/exhibitions", ["submissionReceiptHtml"]),
  },
  async middleware({ store, redirect, params, query }) {
    await store.dispatch("cms/exhibitions/fetchSubmissionReceiptHtml", {
      exhibitionSlug: params.exhibitionSlug,
      submissionId: params.submissionId,
    })
  },
  async mounted() {
    this.exhibitionSlug = this.$route.params.exhibitionSlug
    this.submissionId = this.$route.params.submissionId
  },
  head() {
    return {
      title: "Submissions Receipt - The Art House Gallery",
    }
  },
}
</script>
