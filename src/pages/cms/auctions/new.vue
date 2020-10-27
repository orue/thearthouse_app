<template>
  <EventForm
    :event="auction"
    :all-artworks="allArtworks"
    :title="'New Auction'"
    event-type="auctions"
    cover-image-action="cms/auctions/createThumbnails"
    edit-action="cms/auctions/editAuction"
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
    await store.dispatch("cms/auctions/addAuction", { thumbUrl: "" })
    await store.dispatch("cms/auctions/fetchAllArtworkData")
  },

  computed: {
    ...mapGetters({
      auction: "cms/auctions/getAuction",
      allArtworks: "cms/auctions/getArtworkData",
    }),
  },
  methods: {
    onCanceledEdit(editedAuction) {
      this.$router.push("/cms/auctions")
    },
    async onCanceledNew(editedAuction) {
      await this.$store.dispatch("cms/auctions/deleteAuction", editedAuction)
      this.$router.push("/cms/auctions")
    },
  },
}
</script>
