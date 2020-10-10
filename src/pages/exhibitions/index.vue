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
        <div class="row">
          <div v-for="item in publishedExhibitions" :key="item.id" class="col-lg-4 col-md-4">
            <EventCard :item="item" />
          </div>
        </div>
        <hr />
        <div class="row">
          <div v-for="item in publishedExhibitions" :key="item.id" class="col-lg-4 col-md-4">
            <EventCard :item="item" />
          </div>
        </div>
        <hr />
        <div class="row">
          <div v-for="item in publishedExhibitions" :key="item.id" class="col-lg-2 col-md-2">
            <EventCard :item="item" />
          </div>
        </div>
      </div>
    </section>
    <section class="subscribe-area ptb-60">
      <div class="container">
        <div class="paginationContainer justify-content-center">
          <h5>
            <a href="/exhibitions/archive">VIEW ARCHIVE LIST</a>
          </h5>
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

  computed: {
    ...mapState({
      publishedExhibitions: (state) => {
        return state.frontEnd.exhibitions.exhibitions.map((e) => {
          return {
            ...e,
            eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
            url: `/exhibitions/${e.slug}`,
          }
        })
      },
    }),
    ...mapGetters("frontEnd/exhibitions", ["currentExhibitions", "pastExhibitions", "upcom"]),
  },
  head: {
    title: "Exhibitions - The Art House Gallery",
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
