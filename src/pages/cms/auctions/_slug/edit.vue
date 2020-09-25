<template>
  <EventForm
    :event="auction"
    :all-artworks="allArtworks"
    event-type="auctions"
    cover-image-action="cms/auctions/createThumbnails"
    edit-action="cms/auctions/editAuction"
    title="Edit Auction"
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
    await store.dispatch("cms/auctions/fetchAuctionById", params.slug)
    await store.dispatch("cms/auctions/fetchAllArtworkData")
  },

  computed: {
    ...mapGetters({
      auction: "cms/auctions/getAuction",
      allArtworks: "cms/auctions/getArtworkData",
    }),
  },
  methods: {
    onCanceled() {
      this.$router.push("/cms/auctions")
    },
  },
}
</script>
