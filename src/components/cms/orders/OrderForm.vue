<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <h2 class="card-title">Order Details - {{ order.id }}</h2>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="true">
                <!-- Info Tab -->
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />General Info</template>
                  <div class="form-group row">
                    <div class="col-sm-6">id: {{ order.id }}</div>
                    <div class="col-sm-6">userId: {{ order.userId }}</div>

                    <hr />
                    <div class="col-sm-6">artwork: {{ order.artwork.title }} by {{ order.artwork.artistName }}</div>
                    <div class="col-sm-6">image: {{ order.artwork.thumbUrl }}</div>

                    <hr />
                    <div class="col-sm-6">artworkPrice: {{ order.artworkPrice }}</div>
                    <div class="col-sm-6">shippingPrice: {{ order.shippingPrice }}</div>
                    <div class="col-sm-6">totalPrice: {{ order.totalPrice }}</div>
                    <hr />
                    <div class="col-sm-6">stripeUrl: {{ order.stripeUrl }}</div>
                  </div>
                </b-tab>
                <!-- End Info Tab -->

                <b-tab>
                  <template slot="title"> <i class="ti-menu-alt" /> Shipping Information </template>

                  <InputControl :v-model="editedOrder.shippingMethod" title="Shipping Method" />
                  <Address :v-model="editedOrder.shippingAddress" />
                  <InputControl :v-model="editedOrder.trackingCarrier" title="Carrier" />
                  <InputControl :v-model="editedOrder.trackingNumber" title="Tracking Number" />
                  <hr />
                  Notes:
                  <CKEditor
                    v-model="editedOrder.notes"
                    :body="editedOrder.notes"
                    :image-folder="targetFolder"
                    title="Notes"
                  />
                </b-tab>
                <hr />
                <b-btn variant="success" :disabled="saving" class="mr-2" type="submit">
                  Save
                </b-btn>
                <b-btn variant="light" @click="onCancelEdit">
                  Cancel
                </b-btn>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const moments = require("@/mixins/moments").default
import InputControl from "@/components/UI/InputControl"
import CKEditor from "@/components/UI/CKEditor"
import Address from "@/components/UI/Address"

export default {
  name: "OrderForm",
  components: {
    InputControl,
    CKEditor,
    Address,
  },
  props: {
    order: { type: Object, required: true },
  },
  data() {
    return {
      editedOrder: { ...this.order },
      saving: false,
      shippingAddress: {
        ...this.order.shippingAddress,
        key: 1,
      },
    }
  },
  computed: {
    dateFormat() {
      return moments.dateFormat
    },
    targetFolder() {
      return `artists/${this.order.id}`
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
