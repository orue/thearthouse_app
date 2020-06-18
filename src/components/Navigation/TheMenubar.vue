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
                  <nuxt-link to="#" @click.prevent="toggle">
                    Cart(0)
                    <i class="fas fa-shopping-bag" />
                    </a>
                  </nuxt-link>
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
.comero-nav .navbar .navbar-nav a {
  font-family: "NTR";
  text-transform: none;
  font-size: 18px;
  font-weight: 400;
  font-style: normal;
  position: relative;
  color: #222222;
  text-decoration: none;
}
.comero-nav .navbar .navbar-nav a:hover {
  position: relative;
  color: #df8023;
  text-decoration: none;
}
.comero-nav .navbar .navbar-nav a::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: #df8023;
  visibility: hidden;
  transform: scaleX(0);
  transition: all 0.3s ease-in-out 0s;
}

.comero-nav .navbar .navbar-nav a:hover::before {
  visibility: visible;
  transform: scaleX(1);
}

// .comero-nav .others-option .option-item a {
//   color: #222222;
//   text-transform: none;
//   position: relative;
// }

.comero-nav .navbar .navbar-nav {
  margin-left: 0;
}
img {
  vertical-align: middle;
  border-style: none;
  height: 104px;
}
</style>
