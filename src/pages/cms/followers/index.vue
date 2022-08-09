<template>
  <section class="tables">
    <b-tabs content-class="mt-3" :lazy="true">
      <b-tab active>
        <template slot="title"><i class="ti-eye" />Artist Followers</template>
        <CMSTableHeader title="Artist Followers" button-text="" button-to="" />
        <FollowersTable :followers="artistFollowers" name-field="Artist" />
      </b-tab>
      <b-tab>
        <template slot="title"><i class="ti-eye" />Saved Artworks</template>
        <CMSTableHeader title="Saved Artworks" button-text="" button-to="" />
        <FollowersTable :followers="savedArtworks" name-field="Artwork" />
      </b-tab>
    </b-tabs>
    <div />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import FollowersTable from "@/components/cms/followers/FollowersTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"

export default {
  name: "CMSFollowers",
  components: { FollowersTable, CMSTableHeader },
  layout: "dashboard",
  async middleware({ store }) {
    await store.dispatch("cms/dashboard/fetchFollowers")
  },
  computed: {
    ...mapGetters("cms/dashboard", ["followers", "artistFollowers", "savedArtworks"]),
    rows() {
      return 3
    },
  },
}
</script>
