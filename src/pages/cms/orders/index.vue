<template>
  <section class="tables">
    <div class="row">
      <div class="col-lg-12 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">
              Orders
            </h4>
            <b-table
              id="table-list"
              :items="orders"
              responsive
              :per-page="perPage"
              :current-page="currentPage"
              :fields="fields"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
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
                  {{ data.item.artwork.title }}
                </nuxt-link>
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
        { key: "id", label: "id", sortable: true },
        { key: "artwork", sortable: true },
        { key: "artistName", sortable: true },
        { key: "dateCompleted", sortable: true },
      ],
    }
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("cms/dashboard/fetchOrders")
  },
  computed: {
    ...mapGetters("cms/dashboard", ["orders"]),
    rows() {
      return this.orders.length
    },
  },
}
</script>
