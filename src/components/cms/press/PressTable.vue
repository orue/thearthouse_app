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
            :items="press"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
          >
            <template v-slot:cell(thumbUrl)="data">
              <b-link :href="`/cms/press/${data.item.id}/edit`">
                <b-img thumbnail fload rounded="0" :src="data.item.thumbUrl" />
                <span class="title">
                  {{ data.item.title }}
                </span>
              </b-link>
            </template>
            <template v-slot:cell(dateCreated)="data">
              {{ data.item.dateCreated | formatDate }}
            </template>

            <template v-slot:cell(action)="data">
              <b-btn class="btn btn-success btn-icon-text" :to="`/cms/press/${data.item.id}/edit`">
                <i class="ti-file btn-icon-append" />
                Edit
              </b-btn>
              <b-btn class="btn btn btn-danger btn-fw btn-secondary" @click="destroy(data.item.id)">
                <i class="ti-trash btn-icon-delete" />
                Delete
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
</template>

<script>
import { mapState } from "vuex"

export default {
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
        { key: "thumbUrl", label: "Title" },
        { key: "dateCreated", sortable: true },
        { key: "category", sortable: true },
        { key: "action", sortable: false },
      ],
    }
  },
  computed: {
    ...mapState({
      press: (state) => {
        return state.cms.press.items
      },
    }),
    rows() {
      return this.press.length
    },
  },
  methods: {
    destroy(pressItemId) {
      this.$store
        .dispatch("cms/press/deletePressItem", { id: pressItemId })
        .then(() => {
          this.$store.dispatch("cms/press/fetchPress")
        })
        .catch((err) => {
          console.log(err)
        })
    },
  },
}
</script>

<style scoped>
.table td img {
  width: 80px;
  height: 80px;
  border-radius: 100%;
}
</style>
