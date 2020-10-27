<template>
  <EventForm
    :event="exhibition"
    :all-artworks="allArtworks"
    :title="'New Exhibition'"
    event-type="exhibitions"
    cover-image-action="cms/exhibitions/createThumbnails"
    edit-action="cms/exhibitions/editExhibition"
    :cancel-button="'cancelNew'"
    @cancelEdit="onCanceledEdit"
    @cancelNew="onCanceledNew"
  />
</template>

<script>
import { mapGetters } from "vuex"
import EventForm from "@/components/cms/events/EventForm"

export default {
  layout: "dashboard",

  components: { EventForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/exhibitions/addExhibition", { thumbUrl: "" })
    await store.dispatch("cms/exhibitions/fetchAllArtworkData")
  },

  computed: {
    ...mapGetters({
      exhibition: "cms/exhibitions/getExhibition",
      allArtworks: "cms/exhibitions/getArtworkData",
    }),
  },
  methods: {
    onCanceledEdit(editedExhibition) {
      this.$router.push("/cms/exhibitions")
    },
    async onCanceledNew(editedExhibition) {
      await this.$store.dispatch("cms/exhibitions/deleteExhibition", editedExhibition)
      this.$router.push("/cms/exhibitions")
    },
  },
}
</script>
