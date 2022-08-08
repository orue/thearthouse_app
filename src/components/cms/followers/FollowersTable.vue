<template>
  <section class="tables">
    <div class="row">
      <div class="col-lg-12 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <b-table
              id="table-list"
              responsive
              striped
              fixed
              hover
              :fields="fields"
              :items="followers"
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
              :sort-compare="customSortCompare"
            >
              <template v-slot:cell(id)="data">
                <a :href="data.item.stripeUrl" target="_blank" class="text-primary">
                  {{ data.item.id }}
                </a>
              </template>
              <template v-slot:cell(dateCompleted)="data">
                {{ data.item.dateCompleted | formatDateTime }}
              </template>
              <template v-slot:cell(artistName)="data">
                <nuxt-link :to="`/cms/artists/${data.item.artwork.artistSlug}/edit`" class="text-primary">
                  {{ data.item.artwork.artistName }}
                </nuxt-link>
              </template>
              <template v-slot:cell(artwork)="data">
                <nuxt-link :to="data.item.artwork.url" class="text-primary">
                  <b-img float rounded="0" :src="data.item.artwork.thumbUrl" />

                  {{ data.item.artwork.title }}
                </nuxt-link>
              </template>
              <template v-slot:cell(action)="data">
                <button class="btn btn btn-success btn-icon btn-secondary">
                  <a target="_blank" :href="data.item.stripeUrl">
                    <i class="fas fa-eye" />
                  </a>
                </button>
              </template>
            </b-table>
            <b-pagination
              v-model="currentPage"
              :total-rows="rows"
              :per-page="perPage"
              aria-controls="table-list"
              align="right"
            />
          </div>
        </div>
      </div>
    </div>
    <div />
  </section>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "FollowersTable",
  layout: "dashboard",
  data: function () {
    return {
      sortBy: "name",
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "artistEmails", sortable: true },
        { key: "artworkEmails", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapGetters("cms/dashboard", ["followers"]),
    rows() {
      return this.followers.length
    },
    artistEmails() {
      return this.followers.artistEmails
    },
    artworkEmails() {
      return this.followers.artworkEmails
    },
  },
  methods: {
    customSortCompare(a, b, key) {
      if (key === "artwork") {
        return a.artwork["title"].localeCompare(b.artwork["title"])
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
i {
  color: #fff;
}
</style>
