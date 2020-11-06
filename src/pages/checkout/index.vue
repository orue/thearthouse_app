<template>
  <div>
    <!-- Start Page Title Area -->
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li><nuxt-link to="/">Home</nuxt-link></li>
          <li>Your Order</li>
        </ul>
      </div>
    </div>
    <!-- Start Checkout Area -->
    <section class="checkout-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-ms-12">
            <div class="user-actions">
              <i class="fas fa-sign-in-alt" />
              <span>Returning customer? <nuxt-link to="/login">Click here to login</nuxt-link></span>
            </div>
          </div>
        </div>

        <form>
          <div class="row">
            <div class="col-lg-6 col-md-12">
              <div class="billing-details">
                <h3 class="title">Billing Details</h3>

                <div class="row">
                  <div class="col-lg-12 col-md-6">
                    <div class="form-group">
                      <label>Full Name <span class="required">*</span></label>
                      <input id="fullName" type="text" class="form-control" />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-6">
                    <div class="form-group">
                      <label>Address <span class="required">*</span></label>
                      <input id="address" type="text" class="form-control" />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-6">
                    <div class="form-group">
                      <label>Town / City <span class="required">*</span></label>
                      <input id="city" type="text" class="form-control" />
                    </div>
                  </div>

                  <div class="col-lg-6 col-md-6">
                    <div class="form-group">
                      <label>Email Address <span class="required">*</span></label>
                      <input id="email" type="email" class="form-control" />
                    </div>
                  </div>

                  <div class="col-lg-6 col-md-6">
                    <div class="form-group">
                      <label>Phone <span class="required">*</span></label>
                      <input id="phone" type="text" class="form-control" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-6 col-md-12">
              <div class="order-details">
                <h3 class="title">Your Order</h3>
                <div class="order-table table-responsive">
                  <table class="table table-bordered">
                    <thead>
                      <tr>
                        <th scope="col">Product Name</th>
                        <th scope="col">Total</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr v-for="(cart, i) in cart" :key="i">
                        <td class="product-name">
                          <a href="#">{{ cart.name }}</a>
                        </td>

                        <td class="product-total">
                          <span class="subtotal-amount">${{ cart.price * cart.quantity }}</span>
                        </td>
                      </tr>

                      <tr>
                        <td class="order-subtotal">
                          <span>Cart Subtotal</span>
                        </td>

                        <td class="order-subtotal-price">
                          <span class="order-subtotal-amount">${{ cartTotal }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="order-shipping">
                          <span>Shipping</span>
                        </td>

                        <td class="shipping-price">
                          <span>$10.00</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="total-price">
                          <span>Order Total</span>
                        </td>

                        <td class="product-subtotal">
                          <span class="subtotal-amount">${{ parseFloat(cartTotal + 10).toFixed(2) }}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
    <div>Reservation: {{ order.id }}</div>
    <div>Artwork: {{ order.artworkUrl }}</div>
    <div>User: {{ order.userId }}</div>
    <!-- <Timer :deadline="order.dateExpired" /> -->
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer"
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"

export default {
  name: "Checkout",
  components: { Timer },
  data() {
    return {
      currentTime: null,
      deadline: null,
      speed: 1000,
      secondsToComplete: 300,
      expired: null,
    }
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      order: (state) => {
        return state.user && state.user.order && state.user.order.id ? state.user.order : {}
      },
      user: (state) => {
        return state.user ? state.user.user : {}
      },
    }),
    expirationDate() {
      return moments.ToDateTimeMoment(this.order.dateExpired, "YYYY-MM-DDTHH:mm:ss.sssZ")
    },
  },
  mounted() {
    if (IsEmptyObject(this.order)) {
      // order won't be populated on page refresh or direct link
      this.$store.dispatch("user/fetchCart")
    }
  },
}
</script>

<style lang="scss" scoped></style>
