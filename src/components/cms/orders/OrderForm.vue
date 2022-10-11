<template>
  <section class="forms">
    <div class="row">
      <div class="col-10 grid-margin">
        <div class="card">
          <div class="card-body">
            <div class="card-title">Order {{ order.id }}</div>

            <div class="d-lg-flex justify-content-start">
              <div class="mt-3 mt-lg-0">
                <b-img thumbnail rounded="0" :src="order.artwork.thumbUrl" class="cms-img-artwork" />
              </div>
              <div class="pl-1">
                <div class="d-flex align-items-center">
                  <h3 class="mb-0 mr-2 text-muted mt-3 mt-lg-0 pt-2">
                    ORDERED: {{ order.artwork.title }} by {{ order.artwork.artistName }}
                  </h3>
                </div>
              </div>
            </div>
            <hr />
            <b-form @submit.prevent="onSave">
              <b-tabs content-class="mt-3" :lazy="false">
                <!-- Start General Info Tab -->
                <b-tab active>
                  <template slot="title"> <i class="ti-eye" />Overview</template>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <h6>General Info</h6>
                    </div>

                    <div class="col-sm-6">
                      <InputControl v-model="order.id" title="Order Id" :disabled="true" />
                      <InputControl
                        :value="`${order.artwork.title} by ${order.artwork.artistName}`"
                        title="Artwork"
                        :disabled="true"
                      />

                      <hr />
                      artist url:
                      <a class="text-primary" :href="`/cms/artists/${order.artwork.artistSlug}/edit`">
                        {{ `/cms/artists/${order.artwork.artistSlug}/edit` }}
                      </a>
                      <hr />
                      artwork url:
                      <a class="text-primary" :href="`/cms${order.artwork.url}/edit`">
                        {{ `/cms${order.artwork.url}/edit` }}
                      </a>
                      <hr />
                    </div>
                  </div>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <h6>Pricing</h6>
                    </div>
                    <div class="col-sm-6">
                      <InputControl :value="order.artworkPrice.toString()" title="Artwork Price" :disabled="true" />
                      <InputControl :value="order.shippingPrice.toString()" title="Shipping Price" :disabled="true" />
                      <InputControl :value="order.totalPrice.toString()" title="Total Price" :disabled="true" />

                      <hr />
                      stripeUrl: <a class="text-primary" target="_blank" :href="order.stripeUrl">{{ order.stripeUrl }} </a>
                    </div>
                  </div>
                </b-tab>
                <!-- End General Info Tab -->

                <!-- Start User Info Tab -->
                <b-tab>
                  <template slot="title"> <i class="ti-face-smile" />User Info</template>
                  <div class="form-group row">
                    <div class="col-sm-3">
                      <h6>User Contact Info</h6>
                    </div>

                    <div class="col-sm-6">
                      <InputControl v-model="order.userId" title="User Id" :disabled="true" />
                      <InputControl v-model="editedUser.name" title="Name" :disabled="true" />
                      <InputControl v-model="editedUser.email" title="Email" :disabled="true" />
                      <InputControl v-model="editedUser.phone" title="Phone" :disabled="true" />
                    </div>
                  </div>
                </b-tab>
                <!-- End User Info Tab -->

                <!-- Start Shipping Tab -->
                <b-tab>
                  <template slot="title"> <i class="ti-package" /> Shipping Information </template>
                  <client-only>
                    <Address
                      :key="shippingAddress.key"
                      v-model="shippingAddress"
                      :initial-value="shippingAddress"
                      title="Shipping Address"
                      @AddressValid="SetShippingAddressValid"
                    />
                  </client-only>
                  <hr />
                  <h4 class="mb-3 text-primary">Tracking Info</h4>
                  <InputControl v-model="shipping.shippingMethod" title="Shipping Method" />
                  <InputControl v-model="shipping.carrier" title="Carrier" />
                  <InputControl v-model="shipping.trackingNumber" title="Tracking Number" />
                  <hr />
                  <h4 class="mb-3 text-primary">Shipping Notes (not included in email)</h4>
                  <CKEditor
                    v-model="shipping.notes"
                    :body="shipping.notes"
                    :image-folder="targetFolder"
                    title="Notes"
                    placeholder="Optional notes for this order"
                  />
                  <b-btn variant="primary mt-4" :disabled="!enableSendEmail" @click="sendEmail">
                    {{ sendEmailMessage }}
                  </b-btn>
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
  layout: "dashboard",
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
      editedUser: { ...(this.order || {}).user },
      saving: false,
      shipping: {},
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
    enableSendEmail() {
      const orderShipping = this.order.shipping || {}
      return orderShipping.trackingNumber > "" && orderShipping.carrier > "" && this.shipping.dateEmailed == undefined
    },
    sendEmailMessage() {
      if (this.shipping.dateEmailed) {
        const dateEmailed = moments.ToDateTimeString(this.shipping.dateEmailed)
        return `email sent ${dateEmailed}`
      } else return "Send Email"
    },
  },
  created() {
    if (this.order.orderDate) this.orderDate = moments.ToDateTimeString(this.orderDate)
    this.shipping = { ...this.order.shipping } || {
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
          shipping: { ...this.shipping },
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
    async sendEmail() {
      try {
        await this.$store.dispatch("cms/orders/sendOrderStatusEmail", this.order.id)
        this.$snotify.success("Email Sent")
      } catch (error) {
        this.$snotify.error(error.response.data)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 200px;
  height: 200px;
}
</style>
