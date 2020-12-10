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
          <li>Exhibitions</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div v-show="currentExhibitions.length > 0" class="section-title">
          <h2><span class="dot" />Current Exhibitions</h2>
        </div>
        <div class="row">
          <div v-for="item in currentExhibitions" :key="item.id" class="col-lg-4 col-md-4 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div>
        <div class="pt-5">
          <div v-show="upcomingExhibitions.length > 0" class="section-title">
            <h2><span class="dot" /> Upcoming Exhibitions</h2>
          </div>
        </div>
        <div class="row">
          <div v-for="item in upcomingExhibitions" :key="item.id" class="col-lg-4 col-md-4 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div>
        <div class="pt-5">
          <div v-show="pastExhibitions.length > 0" class="section-title">
            <h2><span class="dot" /> Past Exhibitions</h2>
          </div>
        </div>
        <div class="row">
          <div v-for="item in pastExhibitions" :key="item.id" class="col-lg-3 col-md-3 d-flex align-items-stretch">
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
  name: "Exhibitions",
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
          return kw.hid === "exhibitions"
        }) || {},
    }
  },

  computed: {
    ...mapGetters("frontEnd/exhibitions", [
      "allExhibitions",
      "currentExhibitions",
      "pastExhibitions",
      "upcomingExhibitions",
    ]),
  },
  head() {
    return {
      title: "Exhibitions - The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>
<style lang="scss" scoped>
h5 > a {
  font-family: "NTR";
  text-transform: none;
  font-size: 18px;
  font-weight: 400;
  font-style: normal;
  position: relative;
  color: #222222;
  text-decoration: none;
}

h5 > a:hover {
  position: relative;
  color: #df8023;
  text-decoration: none;
}

h5 > a::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: #df8023;
  visibility: hidden;
  transform: scaleX(0);
  transition: all 0.3s ease-in-out 0s;
}

h5 > a:hover::before {
  visibility: visible;
  transform: scaleX(1);
}
</style>
