<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">
              Press
            </h4>
          </div>
          <div class="col-12 col-xl-7">
            <div class="d-flex align-items-center justify-content-between flex-wrap">
              <div class="border-right pr-4 mb-3 mb-xl-0" />
              <div class="mb-3 mb-xl-0">
                <button class="btn btn-warning rounded-0 text-white">
                  Add Press Item
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
              :items="items"
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
            >
              <template v-slot:cell(title)="data">
                <b-link :href="data.item.id">
                  {{ data.item.title }}
                </b-link>
              </template>
              <template v-slot:cell(datePublished)="data">
                {{ data.item.datePublished | formatDate }}
              </template>

              <template v-slot:cell(action)="data">
                <button class="btn btn-success">
                  <b-link :href="data.item.id" class="text-light">
                    Edit
                  </b-link>
                </button>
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
    <div />
  </section>
</template>

<script>
import moment from "moment"

export default {
  layout: "dashboard",
  async asyncData({ $axios }) {
    let response = await $axios.get("/press")
    let items = response.data

    return {
      sortBy: "datePublished",
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "title", sortable: false },
        { key: "datePublished", sortable: true },
        { key: "author", sortable: true },
        { key: "category", sortable: true },
        { key: "action", sortable: false },
      ],
      items,
    }
  },
  computed: {
    rows() {
      return this.items.length
    },
  },
  methods: {
    // formatDate(date) {
    //   return moment(date).format('LL')
    // },
  },
}
</script>
