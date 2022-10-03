<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title">
              order {{ orderId }}
            </h3>
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img :key="editedOrder.thumbUrl" :src="editedOrder.thumbUrl" class="exhibition-img-profile" />
              </div>
              <div class="exhibition-title">
                <p class="mt-3 mt-lg-0">Event Dates: {{ eventDates[0] }} - {{ eventDates[1] }}</p>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0">{{ editedOrder.title }}</h3>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
                <b-btn variant="light" @click="onCancelEdit">Cancel</b-btn>

            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import InputControl from "@/components/UI/InputControl"
import CKEditor from "@/components/UI/CKEditor"
const moments = require("@/mixins/moments").default

export default {
  layout: "dashboard",
  name: "OrderForm",

  components: {
    InputControl,
    CKEditor,
  },

  props: {
    coverImageAction: { type: String, required: true },
    order: { type: Object, required: true },
    allArtworks: { type: Array, required: true },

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
