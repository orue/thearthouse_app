<template>
  <div>
    <h1>CMS - Individual Order</h1>
    {{ order }}
  </div>
</template>

<script>
import mapGetters from "vuex"

export default {
  layout: "dashboard",
  async middleware({ store, redirect, params }) {
    await store.dispatch("cms/dashboard/fetchOrderById", { orderId: params._id })
  },
  computed: {
    ...mapGetters("cms/dashboard", ["order"]),
  },
}
</script>
