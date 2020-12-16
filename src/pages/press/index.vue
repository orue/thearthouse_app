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
          <li>Press</li>
        </ul>
      </div>
    </div>
    <section class="news-area ptb-60">
      <div class="container">
        <div class="row">
          <div v-for="item in publishedPress" :key="item.id" class="col-lg-6 col-md-6 d-flex align-items-stretc">
            <PressCard :item="item" />
          </div>
        </div>
      </div>
    </section>
    <div v-if="pagination.pageCount && pagination.pageCount > 1">
      <client-only>
        <paginate
          v-model="currentPage"
          :page-count="pagination.pageCount"
          :click-handler="fetchPress"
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
            <a href="/press/archive">VIEW ARCHIVE LIST</a>
          </h5>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import PressCard from "~/components/frontEnd/press/PressCard"
import { mapState } from "vuex"
import moments from "@/mixins/moments"

export default {
  name: "Press",
  components: { PressCard },

  async fetch({ store, query }) {
    const filter = {}
    const { pageNum, pageSize } = query

    if (pageNum && pageSize) {
      filter.pageNum = parseInt(pageNum, 10)
      filter.pageSize = parseInt(pageSize, 10)
      store.commit("frontEnd/press/setPage", filter.pageNum)
    } else {
      filter.pageNum = store.state.frontEnd.press.pagination.pageNum
      filter.pageSize = store.state.frontEnd.press.pagination.pageSize
    }
    await store.dispatch("frontEnd/press/fetchPress", filter)
  },
  data() {
    return {
      seoKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "press"
        }) || {},
    }
  },
  computed: {
    ...mapState({
      publishedPress: (state) => {
        return state.frontEnd.press.items.map((i) => {
          return { ...i, eventDates: moments.formatDate(i.eventDate), url: `/press/${i.slug}` }
        })
      },

      pagination: (state) => state.frontEnd.press.pagination,
    }),
    currentPage: {
      get() {
        let pageNum = this.$store.state.frontEnd.press.pagination.pageNum
        return pageNum
      },
      set(value) {
        this.$store.commit("frontEnd/press/setPage", value)
      },
    },
  },
  methods: {
    setPaginationParams() {
      const { pageSize, pageNum } = this.pagination
      this.$router.push({ query: { pageNum, pageSize } })
    },
    fetchPress() {
      const filter = {}
      filter.pageSize = this.pagination.pageSize
      filter.pageNum = this.pagination.pageNum
      this.$refs.top.scrollIntoView()
      this.$store.dispatch("frontEnd/press/fetchPress", filter).then((_) => this.setPaginationParams())
    },
  },
  head() {
    return {
      title: "Press - The Art House Gallery",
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
.circle-loader {
  width: 120px;
  height: 120px;
  border-radius: 100%;
  position: relative;
  margin: 0 auto;
}
</style>
