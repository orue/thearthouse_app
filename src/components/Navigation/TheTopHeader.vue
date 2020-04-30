<template>
  <!-- Start Top Header Area -->
  <div class="top-header">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-7 col-md-6">
          <ul class="top-header-nav">
            <li v-show="isContentModerator">
              <nuxt-link to="/cms">
                CMS
              </nuxt-link>
            </li>
            <!--<li>
              <nuxt-link to="/contact">Contact</nuxt-link>
            </li>-->
          </ul>
        </div>

        <div class="col-lg-5 col-md-6">
          <ul class="top-header-right-nav">
            <li v-show="!isLoggedIn">
              <nuxt-link to="/login">
                Login
              </nuxt-link>
            </li>
            <li v-show="!isLoggedIn">
              <nuxt-link to="/signup">
                Signup
              </nuxt-link>
            </li>
            <li v-show="isLoggedIn">
              <nuxt-link to="/profile">
                {{ welcomeMessage }}
              </nuxt-link>
            </li>
            <li v-show="isLoggedIn">
              <a @click="logout">Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <!-- End Top Header Area -->
</template>

<script>
import { mapGetters } from "vuex"

export default {
  computed: {
    ...mapGetters({
      isLoggedIn: "auth/isLoggedIn",
      isContentModerator: "auth/isContentModerator",
    }),
    // isLoggedIn() {
    //   return this.$fireAuth.currentUser ? true : false
    // },
    welcomeMessage() {
      if (this.$fireAuth.currentUser) {
        return "Welcome, " + this.$fireAuth.currentUser.displayName
      } else {
        return "Login"
      }
    },
  },
  mounted() {},
  methods: {
    logout() {
      this.$fireAuth.signOut()
      window.location.replace("/")
    },
  },
}
</script>
