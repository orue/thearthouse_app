<template v-slot:cell(action)="data" class="col-sm-3">
  <div>
    <button class="btn btn btn-success btn-icon btn-secondary" @click="edit">
      <i class="fas fa-edit" />
    </button>
    <button class="btn btn btn-danger btn-icon btn-secondary" @click="destroy()">
      <i class="fas fa-trash-alt" />
    </button>
    <client-only>
      <vue-snotify />
    </client-only>
  </div>
</template>

<script>
export default {
  name: "CMSRowButtons",
  props: {
    record: { type: Object, required: true },
    recordType: { type: String, required: true },
    recordIdentifier: { type: String, required: true },
    customMessage: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    editMethod: { type: String, required: true },
    deleteMethod: { type: String, required: true },
    fetchMethod: { type: String, required: true },
    referrer: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  methods: {
    destroy() {
      this.$bvModal
        .msgBoxConfirm(
          `Are you sure you want to remove ${this.recordType} "${this.recordIdentifier}"? \n ${this.customMessage}`,
          {
            title: "Delete Confirmation",
            size: "md",
            buttonSize: "sm",
            okVariant: "danger",
            okTitle: "YES",
            cancelTitle: "NO",
            headerBgVariant: "danger",
            headerTextVariant: "light",
            noCloseOnBackdrop: true,
            hideBackdrop: true,
            contentClass: "shadow",
          }
        )
        .then((value) => {
          if (value) {
            this.$store
              .dispatch(this.deleteMethod, this.record)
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
          console.error(err)
        })
    },
    edit() {
      this.$router.push(`${this.editMethod}?referrer=${this.referrer}`)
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
