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
              <b-link @click="$router.push(`/cms/artworks/${data.item.slug}/edit`)">
                <b-img thumbnail fload rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>

            <template v-slot:cell(artist.name)="data">
              <span class="title">
                <b-link :href="`/cms/artists/${data.item.artist.slug}/edit`">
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
              <CMSRowButtons
                :record="data.item"
                :record-type="'artwork'"
                :edit-method="`/cms/artworks/${data.item.slug}/edit`"
                :delete-method="`cms/artworks/deleteArtwork`"
                :fetch-method="'cms/artworks/fetchArtworks'"
                :referrer="referrer"
              />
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
import CMSRowButtons from "@/components/cms/CMSRowButtons"
import { mapState } from "vuex"

export default {
  components: { CMSRowButtons },
  props: {
    filterByArtistId: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    referrer: {
      type: String,
      required: false,
      default() {
        return "/cms/artworks"
      },
    },
  },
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
      artistSlug: null,
    }
  },
  computed: {
    ...mapState({
      artworks: (state) => {
        let artworks = state.cms.artworks.artworks
        return artworks
      },
      filteredArtworks() {
        if (this.artistSlug) {
          return this.artworks.filter((a) => {
            return a.artist.artistSlug == this.artistSlug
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
    if (this.filterByArtistId) {
      this.artistSlug = this.filterByArtistId
    } else if (this.$route.query && this.$route.query.artistSlug) {
      this.artistSlug = this.$route.query.artistSlug
    } else if (this.filterByArtistId) {
      this.artistSlug = this.filterByArtistId
    }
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
