<template>
  <div ref="top">
    <BreadCrumbs :items="[{ text: 'Exhibitions', url: '' }]" />
    <section class="news-area ptb-40">
      <div class="container">
        <!-- <div v-show="currentExhibitions.length > 0" class="section-title">
          <h2><span class="dot" />Current Exhibitions</h2>
        </div> -->
        <!-- <div class="row">
          <div v-for="item in currentExhibitions" :key="item.id" class="col-lg-4 col-md-4 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div> -->
        <!-- <div class="pt-5">
          <div v-show="upcomingExhibitions.length > 0" class="section-title">
            <h2><span class="dot" /> Upcoming Exhibitions</h2>
          </div>
        </div>
        <div class="row">
          <div v-for="item in upcomingExhibitions" :key="item.id" class="col-lg-4 col-md-4 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div> -->
        <div class="pt-5">
          <div v-show="allExhibitions.length > 0" class="section-title">
            <h2><span class="dot" /> Exhibitions</h2>
          </div>
        </div>
        <div class="row">
          <div v-for="item in allExhibitions" :key="item.id" class="col-lg-3 col-md-3 d-flex align-items-stretch">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div>
      </div>
    </section>
    <!-- <section class="subscribe-area ptb-60">
      <div class="container">
        <div class="paginationContainer justify-content-center">
          <h5>
            <a href="/exhibitions/archive">VIEW ARCHIVE LIST</a>
          </h5>
        </div>
      </div>
    </section> -->
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex"
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import EventCard from "~/components/frontEnd/event/EventCard"

export default {
  name: "Exhibitions",
  components: { EventCard, BreadCrumbs },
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
      // "currentExhibitions",
      // "pastExhibitions",
      // "upcomingExhibitions",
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
