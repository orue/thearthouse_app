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
          <div v-for="item in publishedPress" :key="item.id" class="col-lg-6 col-md-6">
            <PressCard :item="item" />
          </div>
        </div>
      </div>
    </section>
    <div v-if="pagination.pageCount && pagination.pageCount > 1">
      <client-only placeholder="Loading...">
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
          VIEW ARCHIVE LIST
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import PressCard from "~/components/press/PressCard"
import { mapState } from "vuex"

export default {
  components: { PressCard },

  async fetch({ store, query }) {
    const filter = {}
    const { pageNum, pageSize } = query

    if (pageNum && pageSize) {
      filter.pageNum = parseInt(pageNum, 10)
      filter.pageSize = parseInt(pageSize, 10)
      store.commit("press/setPage", filter.pageNum)
    } else {
      filter.pageNum = store.state.press.pagination.pageNum
      filter.pageSize = store.state.press.pagination.pageSize
    }
    await store.dispatch("press/fetchPress", filter)
  },

  computed: {
    ...mapState({
      publishedPress: (state) => state.press.items,
      pagination: (state) => state.press.pagination,
    }),
    currentPage: {
      get() {
        let pageNum = this.$store.state.press.pagination.pageNum
        return pageNum
      },
      set(value) {
        this.$store.commit("press/setPage", value)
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

      this.$store.dispatch("press/fetchPress", filter).then((_) => this.setPaginationParams())
    },
  },
  head: {
    title: "Press - The Art House Gallery",
  },
}
</script>
