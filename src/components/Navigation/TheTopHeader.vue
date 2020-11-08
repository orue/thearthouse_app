<template>
  <!-- Start Top Header Area -->
  <div class="top-header">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-7 col-md-6">
          <ul class="top-header-nav">
            <li v-show="!isLoggedIn">
              <nuxt-link to="/login">
                Hello, Sign in
              </nuxt-link>
            </li>
            <li v-show="!isLoggedIn">
              <nuxt-link to="/signup">
                Create an Account
              </nuxt-link>
            </li>
            <li v-show="isLoggedIn">
              <nuxt-link to="/profile">
                {{ welcomeMessage }}
              </nuxt-link>
            </li>
            <li v-show="isLoggedIn" id="LogoutListItem">
              <a @click="logout">Logout</a>
            </li>
            <li>
              <nuxt-link to="/contact">
                Contact
              </nuxt-link>
            </li>
          </ul>
        </div>

        <div class="col-lg-5 col-md-6">
          <ul class="top-header-right-nav">
            <li v-show="isContentModerator">
              <nuxt-link to="/cms">
                CMS
              </nuxt-link>
            </li>
            <li class="nav-item dropdown">
              <template slot="button-content">
                <span
                  id="profileDropdown"
                  class="nav-link dropdown-toggle"
                  href="javascript:void(0);"
                  data-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div class="nav-profile-img">
                    <img src="https://via.placeholder.com/36X36" alt="image" />
                  </div>
                </span>
              </template>
              <div class="dropdown-menu" aria-labelledby="navbarDropdown">
                <a class="dropdown-item" href="#">Action</a>
                <a class="dropdown-item" href="#">Another action</a>
                <div class="dropdown-divider" />
                <a class="dropdown-item" href="#">Something else here</a>
              </div>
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
      welcomeMessage: "auth/welcomeMessage",
    }),
  },
  mounted() {},
  methods: {
    logout() {
      this.$fireAuth.signOut()
      document.cookie = "__session=; path=/;"
      window.location.replace("/")
    },
  },
}
</script>

<style scoped>
#LogoutListItem {
  cursor: pointer;
}
</style>
