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
            :items="submissions"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
            :sort-compare="customSortCompare"
          >
            <template v-slot:cell(submissionId)="data">
              <b-link @click="$router.push(`submissions/${data.item.submissionId}/artworks/${data.item.id}`)">
                {{ data.item.submissionId }}
              </b-link>
            </template>
            <template v-slot:cell(coverImageUrl)="data">
              <b-link @click="$router.push(`submissions/${data.item.submissionId}/artworks/${data.item.id}`)">
                <b-img thumbnail float rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(artistName)="data" class="col-sm-3">
              {{ data.item.artistInfo.address.name }}
            </template>
            <template v-slot:cell(action)="data" class="col-sm-3">
              <div>
                <button class="btn btn btn-success btn-icon btn-secondary" @click="approve(data.item)">
                  <i class="fas fa-check" />
                </button>
                <button class="btn btn btn-danger btn-icon btn-secondary" @click="reject(data.item)">
                  <i class="fas fa-ban" />
                </button>
              </div>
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
  props: {
    submissions: { type: Array, required: true },
  },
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
        { key: "submissionId", sortable: false },
        { key: "artistName", sortable: false },
        { key: "coverImageUrl", label: "Title", sortable: true },
        { key: "reviewStatus", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      pageNum: (state) => {
        return state.cms.press.pagination.pageNum
      },
    }),
    rows() {
      return this.submissions.length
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
      if (key === "coverImageUrl") {
        return a["title"].localeCompare(b["title"])
      } else {
        return false
      }
    },
    async approve(item) {
      await this.$store.dispatch("cms/exhibitions/setSubmissionStatus", {
        submissionId: item.submissionId,
        artworkId: item.id,
        status: "approved",
      })
    },
    async reject(item) {
      await this.$store.dispatch("cms/exhibitions/setSubmissionStatus", {
        submissionId: item.submissionId,
        artworkId: item.id,
        status: "rejected",
      })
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
