<template>
  <b-navbar
    id="template-header"
    class="default-layout-navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row"
    toggleable="lg"
  >
    <div class="text-center navbar-brand-wrapper d-flex align-items-center justify-content-center">
      <router-link class="navbar-brand brand-logo mr-5" to="/">
        <img src="@/static/logo.png" alt="logo" />
      </router-link>
      <router-link class="navbar-brand brand-logo-mini" to="/">
        <img src="@/static/mini-logo.png" alt="logo" />
      </router-link>
    </div>
    <div class="navbar-menu-wrapper d-flex align-items-center ml-auto ml-lg-0">
      <button class="navbar-toggler navbar-toggler align-self-center d-lg-block" type="button" @click="toggleSidebar()">
        <span class="ti-layout-grid2" />
      </button>
      <div class="nav-search d-none d-lg-block">
        <form @submit.prevent="DoSearch()">
          <div class="input-group">
            <div id="navbar-search-icon" class="input-group-prepend hover-cursor">
              <span id="search" class="input-group-text">
                <i class="ti-search" />
              </span>
            </div>
            <input
              id="navbar-search-input"
              v-model="searchBarText"
              type="text"
              class="form-control"
              placeholder="Search now"
              aria-label="search"
              aria-describedby="search"
              @keyup.enter="DoSearch()"
            />
          </div>
        </form>
      </div>
      <b-navbar-nav class="navbar-nav-right ml-auto">
        <b-nav-item-dropdown right class="nav-profile">
          <template slot="button-content">
            <span
              id="profileDropdown"
              class="nav-link dropdown-toggle"
              href="javascript:void(0);"
              data-toggle="dropdown"
              aria-expanded="false"
            >
              <div class="nav-profile-img">
                {{ welcomeMessage }}
              </div>
            </span>
          </template>
          <b-dropdown-item class="preview-item">
            <i class="ti-settings text-primary" />
            Settings
          </b-dropdown-item>
          <b-dropdown-item class="preview-item" @click="logout()">
            <i class="ti-power-off text-primary" />
            Logout
          </b-dropdown-item>
        </b-nav-item-dropdown>
      </b-navbar-nav>
      <button class="navbar-toggler navbar-toggler-right align-self-center" type="button" @click="toggleMobileSidebar()">
        <span class="mdi mdi-menu" />
      </button>
    </div>
  </b-navbar>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "AppHeader",
  data() {
    return {
      searchBarText: "",
    }
  },
  computed: {
    ...mapGetters({
      isContentModerator: "auth/isContentModerator",
      welcomeMessage: "auth/welcomeMessage",
    }),
  },
  updated() {
    if (!this.isContentModerator) {
      window.location.replace("/")
    }
  },

  methods: {
    toggleSidebar: () => {
      document.querySelector("body").classList.toggle("sidebar-icon-only")
    },
    toggleMobileSidebar: () => {
      document.querySelector("#sidebar").classList.toggle("active")
    },
    logout() {
      this.$fire.auth.signOut()
      document.cookie = "__session=; path=/;"
      window.location.replace("/")
    },
    async DoSearch() {
      try {
        if (this.searchBarText.trim() === "") return
        await this.$store.dispatch("resources/fetchSearchResults", this.searchBarText)
        this.searchBarText = ""
        this.$router.push("/cms/searchResults")
      } catch (error) {
        this.$snotify.error(error.message)
      }
    },
  },
}
</script>
