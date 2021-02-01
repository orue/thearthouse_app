<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Checkout', url: '' },
        { text: 'Success', url: '' },
      ]"
    />
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" />Your order has been received</h2>
        </div>
        <CKViewer :html-content="order.emailBody || ''" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer.vue"

export default {
  name: "Receipt",
  components: { BreadCrumbs, CKViewer },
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
