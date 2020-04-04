<template>
  <section class="tables">
    <div class="row">
      <div class="col-lg-12 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">Artists</h4>
            <b-table
              id="table-list"
              :items="items"
              responsive
              :per-page="perPage"
              :current-page="currentPage"
              :fields="fields"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
            >
              <template v-slot:cell(status)="data">
                <span v-html="data.value"></span>
              </template>
              <template v-slot:cell(action)="data">
                <span v-html="data.value"></span>
              </template>
            </b-table>
            <b-pagination
              v-model="currentPage"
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
  data: function() {
    return {
      sortBy: 'name',
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: 'name', sortable: true },
        { key: 'action', sortable: false }
      ],
      items: []
    }
  },
  computed: {
    rows() {
      return this.items.length
    }
  }
}
</script>
