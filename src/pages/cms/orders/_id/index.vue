<template>
  <div>
    <h1>CMS - Individual Order</h1>
    <OrderForm :order=order />
  </div>
</template>

<script>
import mapGetters from "vuex"
import OrderForm from "@/components/cms/orders/OrderForm.vue"

export default {
  layout: "dashboard",
  components: {
    OrderForm
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("cms/dashboard/fetchOrderById", { orderId: params._id })
  },
  computed: {
    ...mapGetters("cms/dashboard", ["order"]),
  },
}
</script>
