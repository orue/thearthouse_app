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
            :sort-compare="customSortCompare"
          >
            <template v-slot:cell(cmsThumbUrl)="data">
              <b-link @click="$router.push(`/cms/artworks/${data.item.slug}/edit`)">
                <b-img thumbnail fload rounded="0" :src="data.item.cmsThumbUrl" />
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

            <template v-slot:cell(isPublished)="data">
              <span class="title">
                {{ data.item.isPublished ? "yes" : `no (missing data for ${data.item.missingFields})` }}
              </span>
            </template>

            <template v-slot:cell(action)="data" class="col-sm-3">
              <CMSRowButtons
                :record="data.item"
                :record-type="'artwork'"
                :record-identifier="data.item.title"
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
    filterByArtistSlug: {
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
      currentPage: this.pageNum || 1,
      sortDesc: false,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "cmsThumbUrl", label: "Title", sortable: true },
        { key: "artist.name", label: "Artist", sortable: true },
        { key: "isPublished", label: "Published", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    artistSlug() {
      if (this.filterByArtistSlug) {
        return this.filterByArtistSlug
      } else if (this.$route.query && this.$route.query.artist) {
        return this.$route.query.artist
      } else {
        return ""
      }
    },
    ...mapState({
      artworks: (state) => {
        return state.cms.artworks.artworks
      },
      pageNum: (state) => {
        return state.cms.artworks.pagination.pageNum
      },
      filteredArtworks() {
        if (this.artistSlug) {
          return this.artworks.filter((a) => {
            return a.artist.slug == this.artistSlug
          })
        } else {
          return this.artworks
        }
      },
    }),
    rows() {
      return this.filteredArtworks.length
    },
  },
  watch: {
    currentPage(newPage) {
      this.$store.commit("cms/artworks/setPageNum", this.currentPage)
    },
  },
  mounted() {
    this.currentPage = this.pageNum
    const referrer = this.$nuxt.context.from
    if (referrer !== undefined) {
      if (!referrer.fullPath.endsWith("edit")) {
        this.currentPage = 1
      }
    }
  },
  methods: {
    customSortCompare(a, b, key) {
      if (key === "cmsThumbUrl") {
        return a["title"].localeCompare(b["title"])
      } else {
        return false
      }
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
