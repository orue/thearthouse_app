<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Checkout', url: '' },
        { text: 'Success', url: '' },
      ]"
    />

    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Order details</li>
        </ul>
      </div>
    </div>
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" />Your order has been received</h2>
        </div>
        <OrdersTable :orders="[order]" />
        <OrderDetail :order="order" />
        <div class="row">
          <div class="col-md-12 text-center">
            <h4>Thank you</h4>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import OrderDetail from "@/components/frontEnd/orders/OrderDetail.vue"
import OrdersTable from "@/components/frontEnd/orders/OrdersTable.vue"

export default {
  name: "Receipt",
  components: { OrderDetail, OrdersTable, BreadCrumbs },
  computed: {
    ...mapGetters("orders", ["order"]),
  },
  async middleware({ store, redirect, params, query }) {
    const orderId = query.orderId
    await store.dispatch("orders/fetchOrder", orderId)
  },
  async mounted() {
    if (this.order.id === undefined) {
      const itemsInCart = this.$store.getters["user/itemsInCart"]
      if (itemsInCart > 0) {
        this.$router.push("/checkout")
      }
      this.$router.push("/")
    }
  },
  head() {
    return {
      title: "Order Receipt - The Art House Gallery",
    }
  },
}
</script>
