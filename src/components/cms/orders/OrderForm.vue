<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="order.artwork.thumbUrl" class="cms-img-artwork" />
              </div>
              <div class="pl-1">
                <h6 class="mt-3 mt-lg-0">Order {{ order.id }}</h6>
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0 pt-2">{{ order.artwork.title }}</h3>
                </div>
                <div class="d-flex align-items-center">
                  <h4 class="mb-0 mr-2 text-muted mt-3 mt-lg-0 pub-year">{{ order.artwork.artistName }}</h4>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="false">
                <!-- Start General Info Tab -->
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />General Info</template>
                  <div class="form-group row">
                    <div class="col-sm-12">id: {{ order.id }}</div>
                    <div class="col-sm-12">userId: {{ order.userId }}</div>

                    <hr />
                    <div class="col-sm-12">artwork: {{ order.artwork.title }} by {{ order.artwork.artistName }}</div>
                    <div class="col-sm-12">image: {{ order.artwork.thumbUrl }}</div>

                    <hr />
                    <div class="col-sm-12">artworkPrice: {{ order.artworkPrice }}</div>
                    <div class="col-sm-12">shippingPrice: {{ order.shippingPrice }}</div>
                    <div class="col-sm-12">totalPrice: {{ order.totalPrice }}</div>
                    <hr />
                    <div class="col-sm-12">stripeUrl: {{ order.stripeUrl }}</div>
                  </div>
                </b-tab>
                <!-- End General Info Tab -->

                <!-- Start Shipping Tab -->
                <b-tab>
                  <template slot="title"> <i class="ti-menu-alt" /> Shipping Information </template>

                  <Address
                    :key="shippingAddress.key"
                    v-model="shippingAddress"
                    :initial-value="shippingAddress"
                    title="Shipping Address"
                    @AddressValid="SetShippingAddressValid"
                  />
                  <hr />
                  <h4 class="mb-3 text-primary">Tracking Info</h4>
                  <InputControl v-model="editedOrder.shipping.shippingMethod" title="Shipping Method" />
                  <InputControl v-model="editedOrder.shipping.carrier" title="Carrier" />
                  <InputControl v-model="editedOrder.shipping.trackingNumber" title="Tracking Number" />
                  <hr />
                  <h4 class="mb-3 text-primary">Shipping Notes</h4>
                  <CKEditor
                    v-model="editedOrder.shipping.notes"
                    :body="editedOrder.shipping.notes"
                    :image-folder="targetFolder"
                    title="Notes"
                    placeholder="Optional notes for this order"
                  />
                </b-tab>
                <!-- End Shipping Tab -->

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
      editedOrder: { ...this.order, emailSent: false },
      saving: false,
      shippingAddress: {},
      shippingAddressValid: true,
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
    this.editedOrder.shipping = this.editedOrder.shipping || {
      shippingMethod: "",
      carrier: "",
      trackingNumber: "",
      notes: "",
    }
  },
  mounted() {
    this.shippingAddress = {
      ...this.order.shippingAddress,
      key: 1,
    }
  },
  methods: {
    async onSave() {
      this.saving = true
      try {
        await this.$store.dispatch("cms/orders/patchOrder", {
          ...this.editedOrder,
          orderDate: moments.LocalToUTCTime(this.order.orderDate),
        })
        this.$snotify.success("Succesfully updated!")
      } catch (error) {
        this.$snotify.error(error.message, { timeout: 3000 })
      }
      this.saving = false
    },
    SetShippingAddressValid(newValue) {
      this.shippingAddressValid = newValue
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
