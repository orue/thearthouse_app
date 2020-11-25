<template>
  <div>
    <!-- Start Navbar Area -->
    <!-- <div :class="['navbar-area', { 'is-sticky': isSticky }]"> -->
    <div :class="'navbar-area'">
      <div class="comero-nav">
        <div class="container">
          <b-navbar class="shadow-none" variant="faded" type="light" toggleable="md">
            <nuxt-link class="navbar-brand" to="/">
              <img class="navbar-logo" src="@/static/weblogo.jpg" alt="logo" />
            </nuxt-link>

            <b-navbar-toggle target="navbarSupportedContent" />

            <b-collapse id="navbarSupportedContent" class="collapse navbar-collapse" is-nav>
              <ul class="navbar-nav">
                <!-- <li class="nav-item">
                  <nuxt-link to="/artists" class="nav-link">
                    Artists
                  </nuxt-link>
                </li> -->

                <li class="nav-item p-relative">
                  <nuxt-link to="/artists" class="nav-link">Artists <i class="fas fa-chevron-down" /></nuxt-link>
                  <ul class="dropdown-menu">
                    <li v-for="artist in artists" :key="artist.name" class="nav-item">
                      <nuxt-link :to="artist.url" class="nav-link">{{ artist.name }}</nuxt-link>
                    </li>
                  </ul>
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
                <!-- <li class="nav-item">
                  <nuxt-link to="/press" class="nav-link">
                    Press
                  </nuxt-link>
                </li> -->
                <li class="nav-item p-relative">
                  <nuxt-link to="/press" class="nav-link">Press <i class="fas fa-chevron-down" /></nuxt-link>
                  <ul class="dropdown-menu">
                    <li class="nav-item">
                      <nuxt-link to="/press/archive" class="nav-link">Press Archive</nuxt-link>
                    </li>
                  </ul>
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

              <div v-show="itemsInCart > 0" class="others-option">
                <div class="option-item">
                  <nuxt-link to="/checkout" @click.prevent="toggle">
                    Cart(<span class="text-primary">{{ itemsInCart }}</span
                    >) <i class="fas fa-shopping-bag" />
                  </nuxt-link>
                </div>
                <!-- <div class="option-item">
                  <nuxt-link to="/checkout" @click.prevent="toggle">
                    <i class="fas" style="font-size: 20px;">&#xf07a;</i>
                    <span id="lblCartCount" class="badge badge-warning"> {{ itemsInCart }} </span>
                  </nuxt-link>
                </div> -->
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
import { mapGetters } from "vuex"

export default {
  data() {
    return {
      isSticky: false,
      artists: [
        { name: "Sarah Berman", url: "/artists/sarah-berman" },
        { name: "Stasi Bobo-Ligon", url: "/artists/stasi-bobo-ligon" },
        { name: "Rebecca George", url: "/artists/rebecca-george" },
        { name: "Ken Hogrefe", url: "/artists/ken-hogrefe" },
        { name: "Daniel Martin Sullivan", url: "/artists/daniel-martin-sullivan" },
        { name: "Steven Tritt", url: "/artists/steven-tritt" },
      ],
    }
  },
  computed: { ...mapGetters("user", ["itemsInCart"]), ...mapGetters("auth", ["isLoggedIn"]) },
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
.comero-nav .navbar .navbar-nav .others-option a {
  font-family: "NTR";
  text-transform: uppercase;
  font-size: 16px;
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

.comero-nav .others-option .option-item a {
  text-transform: none;
}

.comero-nav .navbar .navbar-nav {
  margin-left: 0;
}
img {
  vertical-align: middle;
  border-style: none;
  height: 104px;
}

.badge {
  padding-left: 9px;
  padding-right: 9px;
  -webkit-border-radius: 9px;
  -moz-border-radius: 9px;
  border-radius: 9px;
}

.label-warning[href],
.badge-warning[href] {
  background-color: #df8023;
}
#lblCartCount {
  font-size: 12px;
  background: #df8023;
  color: #fff;
  padding: 0 5px;
  vertical-align: top;
  margin-left: -10px;
}
</style>
