<template>
  <EventForm
    :event="exhibition"
    :all-artworks="allArtworks"
    title="Edit Exhibition"
    event-type="exhibitions"
    cover-image-action="cms/exhibitions/createThumbnails"
    edit-action="cms/exhibitions/editExhibition"
    @cancelEdit="onCanceled"
  />
</template>

<script>
import { mapGetters } from "vuex"
import EventForm from "@/components/cms/events/EventForm"

export default {
  layout: "dashboard",
  components: { EventForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/exhibitions/fetchExhibitionBySlug", params.slug)
    await store.dispatch("cms/exhibitions/fetchAllArtworkData")
  },

  computed: {
    ...mapGetters({
      exhibition: "cms/exhibitions/getExhibition",
      allArtworks: "cms/exhibitions/getArtworkData",
    }),
  },
  methods: {
    onCanceled() {
      this.$router.push("/cms/exhibitions")
    },
  },
}
</script>
