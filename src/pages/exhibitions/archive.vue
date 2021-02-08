<template>
  <div ref="top">
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: 'Archive', url: '' },
      ]"
    />
    <section class="news-area ptb-60">
      <div class="container">
        <div class="row">
          <div v-for="item in publishedExhibitions" :key="item.id" class="col-lg-6 col-md-6">
            <EventCard :event="item" event-type="exhibition" />
          </div>
        </div>
      </div>
    </section>
    <div v-if="pagination.pageCount && pagination.pageCount > 1">
      <client-only placeholder="Loading...">
        <paginate
          v-model="currentPage"
          :page-count="pagination.pageCount"
          :click-handler="fetchExhibitions"
          :prev-text="'Prev'"
          :next-text="'Next'"
          :container-class="'paginationContainer justify-content-center'"
        />
      </client-only>
    </div>
    <section class="subscribe-area ptb-60">
      <div class="container">
        <div class="paginationContainer justify-content-center">
          <h5>
            <a href="/exhibitions">VIEW CURRENT LIST</a>
          </h5>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import moments from "@/mixins/moments"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import EventCard from "~/components/frontEnd/event/EventCard"

export default {
  components: { EventCard, BreadCrumbs },

  async middleware({ store, query }) {
    const filter = {}
    const { pageNum, pageSize } = query

    if (pageNum && pageSize) {
      filter.pageNum = parseInt(pageNum, 10)
      filter.pageSize = parseInt(pageSize, 10)
      store.commit("frontEnd/exhibitions/setPage", filter.pageNum)
    } else {
      filter.pageNum = store.state.frontEnd.exhibitions.pagination.pageNum
      filter.pageSize = store.state.frontEnd.exhibitions.pagination.pageSize
    }
    filter.archive = true
    await store.dispatch("frontEnd/exhibitions/fetchExhibitions", filter)
  },

  computed: {
    ...mapState({
      publishedExhibitions: (state) =>
        state.frontEnd.exhibitions.exhibitions.map((i) => {
          return {
            ...i,
            eventStartDate: moments.formatDate(i.eventStartDate),
            eventEndDate: moments.formatDate(i.eventEndDate),
            url: `/exhibitions/${i.slug}`,
          }
        }),
      pagination: (state) => state.frontEnd.exhibitions.pagination,
    }),
    currentPage: {
      get() {
        let pageNum = this.$store.state.frontEnd.exhibitions.pagination.pageNum
        return pageNum
      },
      set(value) {
        this.$store.commit("frontEnd/exhibitions/setPage", value)
      },
    },
  },
  methods: {
    setPaginationParams() {
      const { pageSize, pageNum } = this.pagination
      this.$router.push({ query: { pageNum, pageSize } })
    },
    fetchExhibitions() {
      const filter = { archive: true }
      filter.pageSize = this.pagination.pageSize
      filter.pageNum = this.pagination.pageNum
      this.$refs.top.scrollIntoView()
      this.$store.dispatch("frontEnd/exhibitions/fetchExhibitions", filter).then((_) => this.setPaginationParams())
    },
  },
  head: {
    title: "Exhibition Archive - The Art House Gallery",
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
