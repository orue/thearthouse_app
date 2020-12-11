<template>
  <div ref="top">
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Submissions for Exhibitions</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" />Upcoming Exhibitions - Call for Artists</h2>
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
import EventCard from "~/components/frontEnd/event/EventCard"
import { mapState, mapGetters } from "vuex"
import moments from "@/mixins/moments"

export default {
  components: { EventCard },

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
  },
  head() {
    return {
      title: "Submissions - The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>
