<template>
  <section class="tables">
    <div class="row">
      <div class="col-md-12 grid-margin">
        <div class="row">
          <div class="col-12 col-xl-5 mb-4 mb-xl-0">
            <h4 class="font-weight-bold">
              Press
            </h4>
          </div>
          <div class="col-12 col-xl-7">
            <div class="d-flex align-items-center justify-content-between flex-wrap">
              <div class="border-right pr-4 mb-3 mb-xl-0" />
              <div class="mb-3 mb-xl-0">
                <b-btn class="btn btn-warning rounded-0 text-white" :to="'/cms/press/new'">
                  Add Press Item
                </b-btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
              :items="press"
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
            >
              <template v-slot:cell(thumbUrl)="data">
                <b-link :href="`/cms/press/${data.item.id}/edit`">
                  <b-img thumbnail fluid left rounded="0" class="press-thumbnail" :src="data.item.thumbUrl" />
                  <span>
                    {{ data.item.title }}
                  </span>
                </b-link>
              </template>
              <template v-slot:cell(datePublished)="data">
                {{ data.item.datePublished | formatDate }}
              </template>

              <template v-slot:cell(action)="data">
                <b-btn variant="success" class="mr-2" :to="`/cms/press/${data.item.id}/edit`">
                  Edit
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
    <div />
  </section>
</template>

<script>
import { mapState } from "vuex"

export default {
  layout: "dashboard",

  async fetch({ store }) {
    await store.dispatch("press/getAll")
  },
  data() {
    return {
      id: 0,
      sortBy: "dateCreated",
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "thumbUrl", label: " " },
        { key: "dateCreated", sortable: true },
        { key: "category", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      press: (state) => {
        return state.press.list
      },
    }),
    rows() {
      return this.press.length
    },
  },
}
</script>

<style scoped>
.press-thumbnail {
  height: 150px;
  width: 150px;
}
</style>
