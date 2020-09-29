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
              <b-link @click="$router.push(`/cms/artists/${data.item.slug}/edit`)">
                <b-img thumbnail float rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.name }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(totalArtworksCount)="data">
              <b-link @click="$router.push(`/cms/artworks?artist=${data.item.slug}`)">
                <span class="title">
                  <b-badge pill variant="outline-warning">
                    {{ data.item.totalArtworksCount }}
                  </b-badge>
                  View all
                </span>
              </b-link>
            </template>
            <template v-slot:cell(publishedArtworksCount)="data">
              <b-link @click="$router.push(`/cms/artworks?artist=${data.item.slug}&published=true`)">
                <span class="title">
                  <b-badge pill variant="outline-warning">
                    {{ data.item.publishedArtworksCount }}
                  </b-badge>
                  View published
                </span>
              </b-link>
            </template>
            <template v-slot:cell(completedArtworksCount)="data">
              <b-link @click="$router.push(`/cms/artworks?artist=${data.item.slug}&completed=true`)">
                <span class="title">
                  <b-badge pill variant="outline-warning">
                    {{ data.item.completedArtworksCount }}
                  </b-badge>
                  View completed
                </span>
              </b-link>
            </template>

            <template v-slot:cell(action)="data" class="col-sm-3">
              <CMSRowButtons
                :record="data.item"
                :record-type="'artist'"
                :record-identifier="data.item.name || ''"
                :custom-message="'This will also delete all of the artworks associated with this artist.'"
                :edit-method="`/cms/artists/${data.item.slug}/edit`"
                :delete-method="'cms/artists/deleteArtist'"
                :fetch-method="'cms/artists/fetchArtists'"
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
import { mapState } from "vuex"
import CMSRowButtons from "@/components/cms/CMSRowButtons"

export default {
  components: { CMSRowButtons },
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
        { key: "totalArtworksCount", label: "Artworks", sortable: true },
        { key: "completedArtworksCount", label: "Completed", sortable: true },
        { key: "publishedArtworksCount", label: "Published", sortable: true },
        { key: "soldArtworksCount", label: "Sold", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      artists: (state) => {
        return state.cms.artists.artists
      },
    }),
    rows() {
      return this.artists.length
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
