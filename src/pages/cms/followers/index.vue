<template>
  <section class="tables">
    <b-tabs content-class="mt-3" :lazy="true">
      <b-tab active>
        <template slot="title"><i class="ti-user" />Artist Followers</template>
        <FollowersTable :followers="artistFollowers" item-type="Artist" />
      </b-tab>
      <b-tab>
        <template slot="title"><i class="ti-image" />Saved Artworks</template>
        <FollowersTable :followers="savedArtworks" item-type="Artwork" />
      </b-tab>
      <b-tab>
        <template slot="title"><i class="ti-gallery" />Saved Events</template>
        <FollowersTable :followers="savedEvents" item-type="Event" />
      </b-tab>
    </b-tabs>
    <div />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import FollowersTable from "@/components/cms/followers/FollowersTable"

export default {
  name: "CMSFollowers",
  components: { FollowersTable },
  layout: "dashboard",
  async middleware({ store }) {
    await store.dispatch("cms/dashboard/fetchFollowers")
  },
  computed: {
    ...mapGetters("cms/dashboard", ["followers", "artistFollowers", "savedArtworks", "savedEvents"]),
  },
}
</script>
