<template>
  <section class="tables">
    <CMSTableHeader :title="'Artists'" :button-text="'Add Artist'" :button-to="'new'" />
    <CMSTableBody
      :fields="fields"
      :records="artists"
      :record-type="'artist'"
      :delete-method="'cms/artists/deleteArtist'"
      :fetch-method="'cms/artists/fetchArtists'"
    />
    <div />
  </section>
</template>

<script>
import CMSTableHeader from "@/components/cms/CMSTableHeader"
import CMSTableBody from "@/components/cms/CMSTableBody"
import { mapState } from "vuex"

export default {
  layout: "dashboard",

  components: {
    CMSTableHeader,
    CMSTableBody,
  },

  async fetch({ store }) {
    await store.dispatch("cms/artists/fetchArtists")
  },
  data() {
    return {
      fields: [
        { key: "coverImageUrl", label: "Name", sortable: true },
        { key: "nationality", sortable: false },
        { key: "yesNoRep", label: "Represented", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      artists: (state) => {
        state.cms.artists.artists.forEach((artist) => {
          artist.yesNoRep = artist.represented ? "Yes" : "No"
        })
        return state.cms.artists.artists
      },
    }),
    rows() {
      return 3
    },
  },
}
</script>
