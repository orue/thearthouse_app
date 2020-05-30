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
            :items="artists"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
          >
            <template v-slot:cell(coverImageUrl)="data">
              <b-link :href="`/cms/artworks?artistId=${data.item.id}`">
                <b-img thumbnail fload rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.name }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(represented)="data">
              <span class="title">
                {{ data.item.represented }}
              </span>
            </template>

            <template v-slot:cell(action)="data">
              <b-btn variant="light" class="mr-2" :to="`/cms/artists/${data.item.id}/edit`">
                Edit
              </b-btn>
              <b-btn class="btn btn btn-danger btn-fw btn-secondary" @click="destroy(data.item.id)">
                <i class="ti-trash btn-icon-delete" />
                Delete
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

export default {
  data() {
    return {
      id: 0,
      sortBy: "name",
      perPage: 10,
      currentPage: 1,
      sortDesc: false,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "coverImageUrl", label: "Name", sortable: true },
        { key: "nationality", sortable: false },
        { key: "yesNoRep", label: "Represented", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      artists: (state) => {
        state.cms.artists.artists.forEach((artist) => {
          artist.yesNoRep = artist.represented ? "Yes" : "No"
        })
        return state.cms.artists.artists
      },
    }),
    rows() {
      return 3
    },
  },
  methods: {
    destroy(artistId) {
      this.$store
        .dispatch("cms/artists/deleteArtist", { id: artistId })
        .then(() => {
          this.$store.dispatch("cms/artists/fetchArtists")
        })
        .catch((err) => {
          console.log(err)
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
}
</style>
