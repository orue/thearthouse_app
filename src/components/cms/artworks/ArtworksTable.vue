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

            <template v-slot:cell(action)="data">
              <b-btn class="btn btn-success btn-icon-text" :to="`/cms/artworks/${data.item.id}/edit`">
                <i class="ti-file btn-icon-append" />
                Edit
              </b-btn>
              <b-btn class="btn btn btn-danger btn-fw btn-secondary" @click="destroy">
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
    destroy() {
      this.$store
        .dispatch("cms/artworks/deleteArtwork", { id: this.id })
        .then(() => this.$store.dispatch("cms/artworks/get"))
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
