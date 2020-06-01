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
            :items="records"
            :per-page="perPage"
            :current-page="currentPage"
            :sort-by.sync="sortBy"
            :sort-desc.sync="sortDesc"
          >
            <template v-slot:cell(coverImageUrl)="data">
              <b-link :href="`/cms/${recordType}s/${data.item.id}/edit`">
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
              <button
                class="btn btn btn-success btn-icon btn-secondary"
                @click="$router.push(`/cms/${recordType}s/${data.item.id}/edit`)"
              >
                <i class="fas fa-edit" />
              </button>
              <button class="btn btn btn-danger btn-icon btn-secondary" @click="destroy(data.item.id)">
                <i class="fas fa-trash-alt" />
              </button>
              <client-only>
                <vue-snotify />
              </client-only>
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
export default {
  props: {
    recordType: { type: String, required: true },
    fields: { type: Object, required: true },
    records: { type: Object, required: true },
    deleteMethod: { type: String, required: true },
    fetchMethod: { type: String, required: true },
  },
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
    }
  },
  methods: {
    destroy(recordId) {
      this.$bvModal
        .msgBoxConfirm(`Are you sure you want to remove this ${this.recordType}?`, {
          title: "Delete Confirmation",
          size: "md",
          okVariant: "danger",
          okTitle: "YES",
          cancelTitle: "NO",
          noCloseOnBackdrop: true,
        })
        .then((value) => {
          if (value) {
            this.$store
              .dispatch(this.deleteMethod, { id: recordId })
              .then((_) =>
                this.$snotify.success("Succesfully deleted!", {
                  timeout: 2000,
                  showProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                })
              )
              .then(() => {
                this.$store.dispatch(this.fetchMethod)
              })
          }
        })
        .catch((err) => {
          console.log(err)
        })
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
