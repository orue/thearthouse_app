<template>
  <!-- Start Top Header Area -->
  <div class="top-header">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-7 col-md-6">
          <ul class="top-header-nav">
            <!-- <li>
              <nuxt-link to="/login">Login</nuxt-link>
            </li>
            <li>
              <nuxt-link to="/signup">Signup</nuxt-link>
            </li>
            <li>
              <nuxt-link to="/contact">Contact</nuxt-link>
            </li>-->
          </ul>
        </div>

        <div class="col-lg-5 col-md-6">
          <ul v-if="!loggedIn" class="top-header-right-nav">
            <li>
              <nuxt-link to="/login">
                Login
              </nuxt-link>
            </li>
            <li>
              <nuxt-link to="/signup">
                Signup
              </nuxt-link>
            </li>
          </ul>
          <ul v-else class="top-header-right-nav">
            <li>
              <nuxt-link to="/profile">
                {{ welcomeMessage }}
              </nuxt-link>
            </li>
            <li>
              <nuxt-link to="/logout">
                Logout
              </nuxt-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <!-- End Top Header Area -->
</template>

<script>
export default {
  computed: {
    welcomeMessage() {
      if (this.$fireAuth.currentUser) {
        return "Welcome, " + this.$fireAuth.currentUser.displayName
      } else {
        return "Login"
      }
    },
    loggedIn() {
      return this.$fireAuth.currentUser ? true : false
    },
  },
  methods: {
    logout() {
      this.$fireAuth.signOut()
    },
  },
}
</script>
