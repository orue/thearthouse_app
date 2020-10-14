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
          <li>Auctions</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div class="row">
          <div v-for="auction in allAuctions" :key="auction.id" class="col-lg-6 col-md-6">
            <EventCard :event="auction" :event-type="auction" />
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

    await store.dispatch("frontEnd/auctions/fetchAuctions", filter)
  },

  computed: {
    ...mapGetters("frontEnd/auctions", ["currentAuctions", "pastAuctions", "upcomingAuctions", "allAuctions"]),
  },
  head: {
    title: "Auctions - The Art House Gallery",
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
