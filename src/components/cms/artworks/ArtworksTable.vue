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
            :items="filteredArtworks"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
          >
            <template v-slot:cell(coverImageUrl)="data">
              <b-link :href="`/cms/artworks/${data.item.id}/edit`">
                <b-img thumbnail fload rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>

            <template v-slot:cell(artist.name)="data">
              <span class="title">
                <b-link :href="`/cms/artists/${data.item.artist.id}/edit`">
                  <span class="title">
                    {{ data.item.artist.name }}
                  </span>
                </b-link>
              </span>
            </template>

            <template v-slot:cell(publishDate)="data">
              <span class="title">
                {{ data.item.publishDate | formatDate }}
              </span>
            </template>

            <template v-slot:cell(action)="data" class="col-sm-3">
              <button
                class="btn btn btn-success btn-icon btn-secondary"
                @click="$router.push(`/cms/artworks/${data.item.id}/edit`)"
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
      sortBy: "title",
      perPage: 10,
      currentPage: 1,
      sortDesc: false,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "coverImageUrl", label: "Title" },
        { key: "artist.name", label: "Artist", sortable: true },
        { key: "publishDate", sortable: true },
        { key: "action", sortable: false },
      ],
      artistId: "",
    }
  },
  computed: {
    ...mapState({
      artworks: (state) => {
        let artworks = state.cms.artworks.artworks
        return artworks
      },
      filteredArtworks() {
        if (this.artistId !== undefined) {
          return this.artworks.filter((a) => {
            return a.artist.id == this.artistId
          })
        } else {
          return this.artworks
        }
      },
    }),
    rows() {
      return 3
    },
  },
  created() {
    if (this.$route.query) {
      this.artistId = this.$route.query.artistId
    }
  },
  methods: {
    destroy(artworkId) {
      this.$bvModal
        .msgBoxConfirm("Are you sure you want to remove this artwork?", {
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
              .dispatch("cms/artworks/deleteArtwork", { id: artworkId })
              .then((_) =>
                this.$snotify.success("Succesfully deleted!", {
                  timeout: 2000,
                  showProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                })
              )
              .then(() => {
                this.$store.dispatch("cms/artworks/fetchArtworks")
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

.table td img {
  width: 80px;
  height: 80px;
  border-radius: 100%;
}
</style>
