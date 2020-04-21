<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">Press</h4>
          </div>
          <div class="col-12 col-xl-7">
            <div class="d-flex align-items-center justify-content-between flex-wrap">
              <div class="border-right pr-4 mb-3 mb-xl-0"></div>
              <div class="mb-3 mb-xl-0">
                <button class="btn btn-warning rounded-0 text-white">Add Press Item</button>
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
                <b-link :href="data.item.id">{{ data.item.title }}</b-link>
              </template>

              <template v-slot:cell(action)="data">
                <button class="btn btn-success btn-icon">
                  <b-link :href="data.item.id">
                    <i class="ti-file text-light"></i>
                  </b-link>
                </button>
                <b-btn v-b-modal.modalsm class="btn btn-danger btn-icon">
                  <i class="ti-trash text-light"></i>
                </b-btn>
                <!-- TODO: Fix Modal -->
                <b-modal id="modalsm" title="Delete" size="sm">
                  <p class="my-4">{{ data.item.title }}, will be deleted, click OK to comfirm</p>
                </b-modal>
              </template>
            </b-table>
            <b-pagination
              v-model="currentPage"
              class="flat pagination-warning"
              :total-rows="rows"
              :per-page="perPage"
              aria-controls="table-list"
              align="right"
            ></b-pagination>
          </div>
        </div>
      </div>
    </div>
    <div></div>
  </section>
</template>

<script>
export default {
  layout: 'dashboard',
  async asyncData({ $axios }) {
    let response = await $axios.get('/press')
    let items = response.data

    return {
      sortBy: 'datePublished',
      perPage: 3,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: 'title', sortable: false },
        { key: 'datePublished', sortable: true },
        { key: 'author', sortable: true },
        { key: 'category', sortable: true },
        { key: 'action', sortable: false },
      ],
      items,
    }
  },
  computed: {
    rows() {
      return this.items.length
    },
  },
}
</script>
