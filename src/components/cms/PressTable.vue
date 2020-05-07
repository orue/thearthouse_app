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
          >
            <template v-slot:cell(thumbUrl)="data">
              <b-link :href="`/cms/press/${data.item.id}/edit`">
                <b-img thumbnail fload rounded="0" :src="data.item.thumbUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(dateCreated)="data">
              {{ formatDate(data.item.dateCreated) }}
            </template>

            <template v-slot:cell(action)="data">
              <b-btn variant="light" class="mr-2" :to="`/cms/press/${data.item.id}/edit`">
                Edit
              </b-btn>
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
import { mapState } from "vuex"
import moment from "moment"

export default {
  data() {
    return {
      id: 0,
      sortBy: "dateCreated",
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "thumbUrl", label: "Title" },
        { key: "dateCreated", sortable: true },
        { key: "category", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      press: (state) => {
        return state.press.list
      },
    }),
    rows() {
      return this.press.length
    },
  },
  methods: {
    formatDate(date) {
      return moment(date).format("LL")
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
}
</style>
