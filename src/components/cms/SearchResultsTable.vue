<template>
  <div class="row">
    <div class="col-lg-12 grid-margin stretch-card">
      <div class="card">
        <div class="card-body">
          <b-table
            id="table-list"
            responsive
            striped
            hover
            :fields="fields"
            :items="searchResults"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
          >
            <template v-slot:cell(url)="data" class="col-sm-3">
              <nuxt-link :to="data.item.url"> {{ data.item.url }}</nuxt-link>
            </template>
          </b-table>
          <b-pagination
            v-model="currentPage"
            class="flat pagination-warning"
            :total-rows="rows"
            :per-page="perPage"
            aria-controls="table-list"
            align="right"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CMSRowButtons from "@/components/cms/CMSRowButtons"
import { mapState } from "vuex"

export default {
  data() {
    return {
      id: 0,
      sortBy: "title",
      perPage: 10,
      currentPage: this.pageNum || 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "resultType", label: "Category", sortable: true },
        { key: "searchTerm", label: "Field", sortable: true },
        { key: "searchData", label: "Value", sortable: true },
        { key: "url", sortable: true },
      ],
    }
  },
  computed: {
    ...mapState({
      pageNum: (state) => {
        return state.resources.pagination.pageNum
      },
      searchResults: (state) => {
        return state.resources.searchResults
      },
    }),
    rows() {
      return this.searchResults.length
    },
  },
  watch: {
    currentPage(newPage) {
      this.$store.commit("resources/setPageNum", this.currentPage)
    },
  },
  mounted() {
    this.currentPage = this.pageNum
  },
}
</script>

<style scoped>
a:link,
a:hover,
a:visited {
  text-decoration: none;
  color: #df8024;
}
.table td img {
  width: 80px;
  height: 80px;
  border-radius: 100%;
  object-fit: contain;
}
</style>
