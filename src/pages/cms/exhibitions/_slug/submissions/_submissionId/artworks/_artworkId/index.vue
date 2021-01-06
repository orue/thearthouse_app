<template>
  <SubmissionArtworkForm
    v-if="artwork.id"
    :key="artwork.id"
    :title="'Review Artwork'"
    :artwork="artwork"
    :referrer="referrer"
    @cancelEdit="onCanceled"
  />
</template>

<script>
import { mapGetters } from "vuex"
import SubmissionArtworkForm from "@/components/cms/events/SubmissionArtworkForm"

export default {
  layout: "dashboard",
  components: { SubmissionArtworkForm },
  async middleware({ store, redirect, params }) {
    console.log({ params })
    await store.dispatch("cms/exhibitions/fetchSubmissionById", {
      exhibitionSlug: params.slug,
      submissionId: params.submissionId,
      artworkId: params.artworkId,
    })
  },
  computed: {
    ...mapGetters({ submissionArtwork: "cms/exhibitions/submissionArtwork" }),
    artwork() {
      return this.submissionArtwork || {}
    },
    submission() {
      return this.$store.state.cms.exhibitions.submission
    },
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) {
        return this.$nuxt.context.from.fullPath
      } else return "/cms/exhibitions"
    },
  },
  methods: {
    onCanceled(_) {
      this.$router.push(this.referrer)
    },
  },
}
</script>
