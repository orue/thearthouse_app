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
            :items="press"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            :sort-compare="customSortCompare"
          >
            <template v-slot:cell(thumbUrl)="data">
              <b-link @click="$router.push(`/cms/press/${data.item.slug}/edit`)">
                <b-img thumbnail float rounded="0" :src="data.item.thumbUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(eventDate)="data">
              {{ data.item.eventDate | formatDate }}
            </template>
            <template v-slot:cell(action)="data" class="col-sm-3">
              <CMSRowButtons
                :record="data.item"
                :record-type="'press item'"
                :record-identifier="data.item.title || ''"
                :edit-method="`/cms/press/${data.item.slug}/edit`"
                :delete-method="`cms/press/deletePressItem`"
                :fetch-method="'cms/press/fetchPress'"
              />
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
  components: { CMSRowButtons },
  data() {
    return {
      id: 0,
      sortBy: "eventDate",
      perPage: 10,
      currentPage: this.pageNum || 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "thumbUrl", label: "Title", sortable: true },
        { key: "eventDate", sortable: true },
        { key: "category", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      press: (state) => {
        return state.cms.press.items
      },
      pageNum: (state) => {
        return state.cms.press.pagination.pageNum
      },
    }),
    rows() {
      return this.press.length
    },
  },
  watch: {
    currentPage(newPage) {
      this.$store.commit("cms/press/setPageNum", this.currentPage)
    },
  },
  mounted() {
    this.currentPage = this.pageNum
  },
  methods: {
    customSortCompare(a, b, key) {
      if (key === "thumbUrl") {
        return a["title"].localeCompare(b["title"])
      } else {
        return false
      }
    },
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
