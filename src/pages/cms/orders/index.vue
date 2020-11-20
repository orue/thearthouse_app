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
                <b-link @click="$router.push(`/cms/orders/${data.item.id}`)">
                  <span class="title">
                    {{ data.item.id }}
                  </span>
                </b-link>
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
        { key: "dateCreated", sortable: true },
        { key: "status", sortable: true },
        { key: "action", label: "", sortable: false },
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
