<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">Artists</h4>
          </div>
          <div class="col-12 col-xl-7">
            <div class="d-flex align-items-center justify-content-between flex-wrap">
              <div class="border-right pr-4 mb-3 mb-xl-0"></div>
              <div class="mb-3 mb-xl-0">
                <button class="btn btn-warning rounded-0 text-white">Add Artist</button>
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
              <template v-slot:cell(action)="data">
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
        // { key: 'coverImageUrl', label: '', sortable: true },
        { key: 'name', label: 'Name', sortable: true },
        { key: 'totalArtworksCount', label: 'Works', sortable: true },
        {
          key: 'publishedArtworksCount',
          label: 'Published',
          sortable: true,
        },
        {
          key: 'forSaleArtworksCount',
          label: 'For Sale',
          sortable: true,
        },
        { key: 'action', lable: '', sortable: false },
      ],
      items: [
        {
          represented: 'Yes',
          gender: 'female',
          dateOfBirth: '1989-01-12',
          nationality: 'American',
          coverImageUrl:
            'http://icons.iconarchive.com/icons/jonathan-rey/simpsons/256/Maggie-Simpson-icon.png',
          email: 'maggie@simpsons.net',
          name: 'Rebecca George',
          totalArtworksCount: 141,
          publishedArtworksCount: 106,
          forSaleArtworksCount: 53,
          id: '1',
        },
        {
          represented: 'Yes',
          gender: 'male',
          dateOfBirth: '1989-01-12',
          nationality: 'American',
          coverImageUrl:
            'http://icons.iconarchive.com/icons/jonathan-rey/simpsons/256/Maggie-Simpson-icon.png',
          email: 'maggie@simpsons.net',
          name: 'Daniel Martin Sullivan',
          totalArtworksCount: 69,
          publishedArtworksCount: 68,
          forSaleArtworksCount: 52,
          id: '2',
        },
        {
          represented: 'No',
          gender: 'female',
          dateOfBirth: '1989-01-12',
          nationality: 'American',
          coverImageUrl:
            'http://icons.iconarchive.com/icons/jonathan-rey/simpsons/256/Maggie-Simpson-icon.png',
          email: 'maggie@simpsons.net',
          name: 'Sarah J. Berman',
          totalArtworksCount: 20,
          publishedArtworksCount: 20,
          forSaleArtworksCount: 13,
          id: '3',
        },
      ],
    }
  },
  computed: {
    rows() {
      return this.items.length
    },
  },
}
</script>
