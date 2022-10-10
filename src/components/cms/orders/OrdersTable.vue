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
              :items="orders"
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
              :sort-compare="customSortCompare"
            >
              <template v-slot:cell(id)="data">
                {{ data.item.id }}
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

              <template v-slot:cell(shippingEmailSent)="data">
                <span class="title">
                  {{ data.item.shippingEmailSent ? "yes" : "no" }}
                </span>
              </template>

              <template v-slot:cell(trackingNumber)="data">
                {{ data.item.trackingNumber }}
              </template>

              <template v-slot:cell(action)="data">
                <button class="btn btn btn-success btn-icon btn-secondary">
                  <nuxt-link :to="data.item.orderUrl">
                    <i class="fas fa-eye" />
                  </nuxt-link>
                </button>
                <button class="btn btn btn-blue">
                  <a target="_blank" :href="data.item.stripeUrl">
                    <b-img src="@/static/stripe_logo.png" alt="s" />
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
  name: "OrdersTable",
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
        { key: "artwork", sortable: true },
        { key: "artistName", label: "Artist", sortable: true },
        { key: "id", label: "Order Id", sortable: true },
        { key: "dateCompleted", sortable: true },
        { key: "trackingNumber", sortable: true },
        { key: "shippingEmailSent", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapGetters("cms/orders", ["orders"]),
    rows() {
      return this.orders.length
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
  height: 42px;
  width: 42px;
  border-radius: 100%;
}
i {
  color: #fff;
}
</style>
