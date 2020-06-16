<template>
  <div>
    <!-- Start Navbar Area -->
    <div :class="['navbar-area', { 'is-sticky': isSticky }]">
      <div class="comero-nav">
        <div class="container">
          <b-navbar class="shadow-none" variant="faded" type="light" toggleable="md">
            <nuxt-link class="navbar-brand" to="/">
              <img class="navbar-logo" src="@/static/weblogo.jpg" alt="logo" />
            </nuxt-link>

            <b-navbar-toggle target="navbarSupportedContent" />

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

                <!-- <nuxt-link class="navbar-brand" to="/">
                  <img class="navbar-logo" src="@/static/logo.png" alt="logo" />
                </nuxt-link> -->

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
                <div class="option-item">
                  <a href="#" @click.prevent="toggle">
                    Cart(0)
                    <i class="fa fa-shopping-cart" />
                  </a>
                </div>
              </div>
            </b-collapse>
          </b-navbar>
        </div>
      </div>
    </div>
    <!-- End Navbar Area -->
  </div>
</template>

<script>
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
}
</script>
<style lang="scss" scoped>
.comero-nav .navbar .navbar-nav {
  margin-left: 5px;
}
img {
  vertical-align: middle;
  border-style: none;
  height: 90px;
}
.navbar-expand-md .navbar-collapse {
  padding-right: 10px;
}
</style>
