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
              <template>
                <button class="btn btn-outline-primary px-4 py-1">
                  <i class="ti-eye text-primary mr-2"></i>
                  <a href="/">View</a>
                </button>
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
        { key: 'name', label: '', sortable: true },
        { key: 'action', lable: '', sortable: false }
      ],
      items: [
        {
          represented: false,
          gender: 'female',
          dateOfBirth: '1989-01-12',
          nationality: 'American',
          coverImageUrl:
            'http://icons.iconarchive.com/icons/jonathan-rey/simpsons/256/Maggie-Simpson-icon.png',
          email: 'maggie@simpsons.net',
          name: 'Maggie Simpson',
          artworksCount: 20,
          id: 'Blz93jEO9bJSPQrThFHo'
        }
      ]
    }
  },
  computed: {
    rows() {
      return this.items.length
    }
  }
}
</script>
