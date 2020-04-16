<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">Artworks</h4>
          </div>
          <div class="col-12 col-xl-7">
            <div
              class="d-flex align-items-center justify-content-between flex-wrap"
            >
              <div class="border-right pr-4 mb-3 mb-xl-0"></div>
              <div class="mb-3 mb-xl-0">
                <button class="btn btn-warning rounded-0 text-white">
                  Add works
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
              :fields="fields"
              :items="items"
              responsive
              striped
              hover
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
            >
              <template v-slot:cell(action)="data">
                <button class="btn btn-outline-primary px-4 py-1">
                  <i class="ti-write text-primary mr-2"></i>
                  <a href="/">Edit</a>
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
  data: function () {
    return {
      sortBy: 'name',
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: 'title', label: 'Title', sortable: true },
        { key: 'artist', label: 'Artist', sortable: true },
        { key: 'price', sortable: false },
        { key: 'availability', sortable: false },
        { key: 'priceDisplay', lable: 'Display', sortable: false },
        { key: 'listingOptions', sortable: false },
        { key: 'isPublished', lable: 'Published', sortable: false },
        { key: 'action', lable: ' ', sortable: false },
      ],
      items: [
        {
          id: 'kJ6GWOU9aLpBJ8viIpj1',
          isPublished: 'Yes',
          price: '$123.45',
          title: 'To Go Beyond',
          artist: 'Rebecca George',
          depth: '1',
          height: '24',
          description: 'some new work of art',
          width: '12',
          classification: 'testing',
          medium: ['oil on canvas'],
          series: 'N/A',
          isFramed: true,
          location: 'Chicago, IL',
          certificateOfAuthenticity: true,
          condition: 'new',
          isSignedByArtist: true,
          availability: 'For Sale',
          priceDisplay: 'Exact Price',
          listingOptions: 'Buy now',
          images: [
            {
              url:
                'https://storage.cloud.google.com/arthouse-cms-content/artists/f7PO4ydvoJjQtj90NsFy/artworks/kJ6GWOU9aLpBJ8viIpj1/20190221_194646.jpg',
              artistId: 'f7PO4ydvoJjQtj90NsFy',
              artworkId: 'kJ6GWOU9aLpBJ8viIpj1',
              imageSequence: 2,
            },
            {
              imageSequence: 1,
              url:
                'https://storage.cloud.google.com/arthouse-cms-content/artists/f7PO4ydvoJjQtj90NsFy/artworks/kJ6GWOU9aLpBJ8viIpj1/drawing2.jpg',
              artistId: 'f7PO4ydvoJjQtj90NsFy',
              artworkId: 'kJ6GWOU9aLpBJ8viIpj1',
            },
          ],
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
