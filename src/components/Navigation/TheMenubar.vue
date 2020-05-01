<template>
  <div>
    <!-- Start Navbar Area -->
    <div :class="['navbar-area', { 'is-sticky': isSticky }]">
      <div class="comero-nav">
        <div class="container">
          <nav class="navbar navbar-expand-md navbar-light">
            <b-navbar-toggle target="navbarSupportedContent" />
            <nuxt-link class="navbar-brand" to="/">
              <img src alt="logo" />
            </nuxt-link>
            <b-collapse id="navbarSupportedContent" class="collapse navbar-collapse" is-nav>
              <ul class="navbar-nav">
                <li class="nav-item">
                  <nuxt-link to="/artists" class="nav-link">
                    Artists
                  </nuxt-link>
                </li>
                <li class="nav-item">
                  <nuxt-link to="/exhibitions" class="nav-link">
                    Exhibitions
                  </nuxt-link>
                </li>
                <li class="nav-item">
                  <nuxt-link to="/auctions" class="nav-link">
                    Auctions
                  </nuxt-link>
                </li>

                <li class="nav-item">
                  <nuxt-link to="/press" class="nav-link">
                    Press
                  </nuxt-link>
                </li>
                <li class="nav-item">
                  <nuxt-link to="/submissions" class="nav-link">
                    Submissions
                  </nuxt-link>
                </li>
                <li class="nav-item">
                  <nuxt-link to="/about" class="nav-link">
                    About
                  </nuxt-link>
                </li>
              </ul>

              <div class="others-option">
                <div v-show="!isLoggedIn" class="option-item">
                  <nuxt-link to="/login">
                    Login
                  </nuxt-link>
                </div>
                <div class="option-item">
                  <a href="#" @click.prevent="toggle">
                    Cart(0)
                    <i class="fa fa-shopping-cart" />
                  </a>
                </div>
              </div>
            </b-collapse>
          </nav>
        </div>
      </div>
    </div>
    <!-- End Navbar Area -->
  </div>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  data() {
    return {
      isSticky: false,
    }
  },
  mounted() {
    const that = this
    window.addEventListener("scroll", () => {
      let scrollPos = window.scrollY
      if (scrollPos >= 100) {
        that.isSticky = true
      } else {
        that.isSticky = false
      }
    })
  },
  computed: {
    ...mapGetters({
      isLoggedIn: "auth/isLoggedIn",
    }),
  },
  mounted() {
    const that = this
    window.addEventListener('scroll', () => {
      let scrollPos = window.scrollY
      if (scrollPos >= 100) {
        that.isSticky = true
      } else {
        that.isSticky = false
      }
    })
  },
}
</script>
