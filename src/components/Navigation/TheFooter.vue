<template>
  <footer class="footer-area" variant="dark">
    <div class="container">
      <div class="row">
        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>The Art House Gallery</h3>
            <ul class="quick-links">
              <li>{{ galleryContactInfo.name }}</li>
              <li>{{ address1 }}</li>
              <li v-show="address2">{{ address2 }}</li>
              <li>
                <i class="far fa-envelope" />
                <a :href="'mailto:' + galleryContactInfo.email">Email Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Information</h3>

            <ul class="quick-links">
              <li><nuxt-link to="/login">Login</nuxt-link></li>
              <li><nuxt-link to="/policies/termsofuse">Terms</nuxt-link></li>
              <li><nuxt-link to="/policies/privacypolicy">Privacy Policy</nuxt-link></li>
              <li><nuxt-link to="/contact">Contact Us</nuxt-link></li>
            </ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Connect</h3>
          </div>
          <ul class="quick-links">
            <li>
              <a href="https://www.instagram.com/thearthousegallery" target="_blank">
                <i class="ti-instagram" />
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/thearthousegallery" target="_blank">
                <i class="ti-facebook" />
                <span>Facebook</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Join Mailing List</h3>
          </div>
          <ul class="quick-links">
            <li>
              <b-form @submit.prevent="subscribe">
                <b-input
                  id="footerEmail"
                  v-model="email"
                  type="email"
                  class="form-control"
                  placeholder="Enter your email address"
                  autocomplete="off"
                />
                <b-button variant="primary" type="submit">Subscribe</b-button>
              </b-form>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="copyright-area">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 col-md-6">
            <p>Copyright &copy; 2012 - {{ currentYear }} The Art House Gallery. All Rights Reserved</p>
          </div>
        </div>
      </div>
      <client-only>
        <vue-snotify />
      </client-only>
    </div>
    <client-only>
      <cookie-law
        theme="dark-lime"
        message="We use cookies on our website. Your are free to manage this via your browser settings at anytime. To learn more about how we use the cookies see our cookies policy."
        button-text="I Accept"
        button-link-text="Cookies Policy"
        button-link="/policies/cookiepolicy"
      />
    </client-only>
  </footer>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  data() {
    return { email: "" }
  },
  computed: {
    ...mapGetters("resources", ["galleryContactInfo"]),
    addresses() {
      return this.galleryContactInfo.address.split("\n")
    },
    address1() {
      return this.addresses[0]
    },
    address2() {
      if (this.addresses.length > 1) return this.addresses[1]
      else return ""
    },
    currentYear: function () {
      return new Date().getFullYear()
    },
  },
  methods: {
    subscribe() {
      this.$axios
        .post("/subscribe", { email: this.email })
        .then((result) => {
          this.$snotify.success("Success!", {
            timeout: 2000,
            showProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
          })
        })
        .catch((error) => {
          const response = error.response
          const status = response.status
          const message = response.data

          console.error(response)
          this.$snotify.error(message, {
            timeout: 2000,
            showProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
          })
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.single-footer-widget h3 {
  color: #ffffff;
}
.single-footer-widget .quick-links li {
  color: #ffffff;
}
.single-footer-widget .quick-links span {
  padding-left: 5px;
}

.single-footer-widget .quick-links li a {
  color: #ffffff;
  display: inline-block;
}

ul {
  padding: 0;
  margin: 0;
  list-style-type: none;
}
a {
  color: #ffffff;
  display: inline-block;
}

input {
  margin-bottom: 10px;
}
</style>
