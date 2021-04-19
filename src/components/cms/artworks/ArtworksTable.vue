<template>
  <div class="row">
    <div class="col-lg-12 grid-margin stretch-card">
      <div class="card">
        <div class="card-body">
          <b-table
            id="table-list"
            responsive
            fixed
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
            <template v-slot:cell(cmsTableThumbUrl)="data">
              <b-link @click="$router.push(`/cms/artists/${data.item.artist.slug}/artworks/${data.item.slug}/edit`)">
                <b-img float rounded="0" :src="data.item.cmsTableThumbUrl" />
                <span class="title pl-3">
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
                {{ data.item.isPublished ? "yes" : "no" }}
              </span>
            </template>

            <template v-slot:cell(isCompleted)="data">
              <span class="title">
                {{
                  data.item.isCompleted ? "yes" : data.item.missingFields ? `no (missing ${data.item.missingFields})` : "no"
                }}
              </span>
            </template>

            <template v-slot:cell(action)="data" class="col-sm-3">
              <CMSRowButtons
                :record="data.item"
                :record-type="'artwork'"
                :record-identifier="data.item.title || ''"
                :edit-method="`/cms/artists/${data.item.artist.slug}/artworks/${data.item.slug}/edit`"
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
    completed: {
      type: Boolean,
      required: false,
      default() {
        return undefined
      },
    },
    published: {
      type: Boolean,
      required: false,
      default() {
        return undefined
      },
    },
    filterByArtistSlug: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    filterByArtworkTitle: {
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
        { key: "cmsTableThumbUrl", label: "Title", sortable: true },
        { key: "artist.name", label: "Artist", sortable: true },
        { key: "isPublished", label: "Published", sortable: true },
        { key: "isCompleted", label: "Completed", sortable: true },
        { key: "dateModified", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    artistSlug() {
      return this.filterByArtistSlug || ""
    },
    artworkTitle() {
      return this.filterByArtworkTitle || ""
    },
    ...mapState({
      artworks: (state) => {
        return state.cms.artworks.artworks
      },
      pageNum: (state) => {
        return state.cms.artworks.pagination.pageNum
      },
      filteredArtworks() {
        let artworks = this.artworks
        if (this.artistSlug) artworks = artworks.filter((a) => a.artist.slug == this.artistSlug)
        if (this.artworkTitle)
          artworks = artworks.filter((a) => a.title.toLowerCase().includes(this.artworkTitle.toLowerCase()))
        if (this.completed !== undefined) artworks = artworks.filter((a) => a.isCompleted === this.completed)
        if (this.published !== undefined) artworks = artworks.filter((a) => a.isPublished === this.published)

        return artworks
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
    this.$store.commit("cms/artworks/setArtistSlug", this.artistSlug)
  },
  methods: {
    customSortCompare(a, b, key) {
      if (key === "cmsTableThumbUrl") {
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
  object-fit: contain;
  height: 80px;
  width: 80px;
  border-radius: 100%;
}
</style>
