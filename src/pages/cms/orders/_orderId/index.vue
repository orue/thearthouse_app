<template>
  <OrderForm :order="order" @cancelEdit="onCancel" />
</template>

<script>
import { mapGetters } from "vuex"
import OrderForm from "@/components/cms/orders/OrderForm"

export default {
  name: "CMSOrderPage",
  layout: "dashboard",
  components: { OrderForm },

  async fetch({ store, params }) {
    await store.dispatch("cms/orders/fetchOrderById", { orderId: params.orderId })
  },

  computed: {
    ...mapGetters({
      order: "cms/orders/order",
    }),
    referrer() {
      if (this.$nuxt.context.from && this.$nuxt.context.from.fullPath) return this.$nuxt.context.from.fullPath
      else return "/cms/orders"
    },
  },
  methods: {
    onCancel() {
      this.$router.push(this.referrer)
    },
  },
  head() {
    return {
      title: "CMS Order - The Art House Gallery",
    }
  },
}
</script>
