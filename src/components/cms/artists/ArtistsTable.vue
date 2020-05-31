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

            <template v-slot:cell(action)="data" class="col-sm-3">
              <button
                class="btn btn btn-success btn-icon btn-secondary"
                @click="$router.push(`/cms/artists/${data.item.id}/edit`)"
              >
                <i class="fas fa-edit" />
              </button>
              <button class="btn btn btn-danger btn-icon btn-secondary" @click="destroy(data.item.id)">
                <i class="fas fa-trash-alt" />
              </button>
              <client-only>
                <vue-snotify />
              </client-only>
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
      this.$bvModal
        .msgBoxConfirm("Are you sure you want to remove this artist?", {
          title: "Delete Confirmation",
          size: "md",
          okVariant: "danger",
          okTitle: "YES",
          cancelTitle: "NO",
          noCloseOnBackdrop: true,
        })
        .then((value) => {
          if (value) {
            this.$store
              .dispatch("cms/artists/deleteArtist", { id: artistId })
              .then((_) =>
                this.$snotify.success("Succesfully deleted!", {
                  timeout: 2000,
                  showProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                })
              )
              .then(() => {
                this.$store.dispatch("cms/artists/fetchArtists")
              })
          }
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
