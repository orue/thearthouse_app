<template>
  <div>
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
        <div class="row">
          <div class="col-md-8">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">Order Number</th>
                  <th scope="col">Date</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ order.id }}</td>
                  <td>{{ order.datePaid | formatDateTime }}</td>
                  <td>{{ order.totalPrice | formatCurrency }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <OrderDetail :order="order" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import OrderDetail from "@/components/frontEnd/OrderDetail.vue"
export default {
  name: "Receipt",
  components: { OrderDetail },
  computed: {
    ...mapGetters("orders", ["order"]),
    artwork() {
      return this.order.artwork || {}
    },
  },
  async mounted() {
    await this.$store.dispatch("orders/fetchCompletedOrder")
  },
  head() {
    return {
      title: "Order Receipt - The Art House Gallery",
    }
  },
}
</script>

<style lang="scss" scoped />
</template>
