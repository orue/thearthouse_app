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
              <b-link @click="$router.push(`/cms/artists/${data.item.id}/edit`)">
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
              <CMSRowButtons
                :record="data.item"
                :record-type="'artist'"
                :edit-method="`/cms/artists/${data.item.id}/edit`"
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
