<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            hello world
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const moments = require("@/mixins/moments").default

export default {
  name: "OrderForm",
  props: {
    order: { type: Object, required: true },
  },
  data() {
    return {
      editedOrder: { ...this.order },
      saving: false,
    }
  },
  computed: {
    dateFormat() {
      return moments.dateFormat
    },
  },
  created() {
    if (this.order.orderDate) this.orderDate = moments.ToDateTimeString(this.orderDate)
  },
  methods: {
    async onSave() {
      this.saving = true
      try {
        await this.$store.dispatch("store/cms/orders/patchOrder", {
          ...this.editedOrder,
          orderDate: moments.LocalToUTCTime(this.order.orderDate),
        })
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      }
      this.saving = false
    },
    onCancelEdit() {
      this.$emit("cancelEdit", this.editedOrder)
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 400px;
}

.exhibition-img-profile {
  width: 130px;
  height: 130px;
  object-fit: contain;
}
.exhibition-title {
  padding: 0 0 0 1rem;
}
</style>
