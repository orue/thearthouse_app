<template>
  <div ref="top">
    <BreadCrumbs :items="[{ text: 'Submissions', url: '' }]" />

    <section class="news-area ptb-60">
      <div class="container">
        <CKViewer :html-content="submissionsText" class="pb-5" />
        <div class="section-title">
          <h2><span class="dot" />Upcoming Exhibitions with Calls for Artists</h2>
        </div>
        <div class="row">
          <div v-for="item in upcomingExhibitions" :key="item.id" class="col-lg-4 col-md-4 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex"
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import EventCard from "~/components/frontEnd/event/EventCard"
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  components: { EventCard, BreadCrumbs, CKViewer },

  async fetch({ store, query }) {
    const filter = {}
    const { pageNum, pageSize } = query

    await store.dispatch("frontEnd/exhibitions/fetchExhibitions", filter)
  },
  data() {
    return {
      seoKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "submissions"
        }) || {},
    }
  },
  computed: {
    ...mapGetters("frontEnd/exhibitions", ["upcomingExhibitions"]),
    ...mapGetters("resources", ["submissionsText"]),
  },
  head() {
    return {
      title: "Submissions - The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>
