<template>
  <SubmissionArtworkForm
    v-if="artwork.id"
    :key="artwork.id"
    :title="'Review Artwork'"
    :artwork="artwork"
    :exhibition-slug="$route.params.slug"
    :submission-id="$route.params.submissionId"
    :referrer="referrer"
    @cancelEdit="onCanceled"
  />
</template>

<script>
import { mapGetters } from "vuex"
import SubmissionArtworkForm from "@/components/cms/events/SubmissionArtworkForm"

export default {
  name: "EditSubmissionArtwork",
  layout: "dashboard",
  components: { SubmissionArtworkForm },
  async middleware({ store, redirect, params }) {
    await store.dispatch("cms/exhibitions/fetchSubmissionArtworkById", {
      exhibitionSlug: params.slug,
      submissionId: params.submissionId,
      artworkId: params.artworkId,
    })
    await store.dispatch("cms/exhibitions/fetchSubmissionById", {
      exhibitionSlug: params.slug,
      submissionId: params.submissionId,
    })
    await store.dispatch("cms/exhibitions/fetchExhibitionBySlug", params.slug)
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
    exhibitionSlug() {
      return this.$route.params.slug
    },
  },
  methods: {
    onCanceled(_) {
      this.$router.push(this.referrer)
    },
  },
}
</script>
