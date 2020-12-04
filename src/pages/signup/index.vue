<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/"> Signup </nuxt-link>
          </li>
          <li>Create an Account</li>
        </ul>
      </div>
    </div>

    <section class="signup-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Create an Account</h2>
          </div>

          <form class="signup-form">
            <div class="form-group">
              <label>First Name</label>
              <input
                id="fname"
                v-model="form.fname"
                type="text"
                class="form-control"
                placeholder="Enter your name"
                name="fname"
              />
            </div>

            <div class="form-group">
              <label>Last Name</label>
              <input
                id="lname"
                v-model="form.lname"
                type="text"
                class="form-control"
                placeholder="Enter your name"
                name="lname"
              />
            </div>

            <div class="form-group">
              <label>Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-control"
                placeholder="Enter your name"
                name="name"
              />
            </div>
            div
            <div class="form-group">
              <label>Password</label>
              <input
                id="password"
                v-model="form.password"
                type="password"
                class="form-control"
                placeholder="Enter your password"
                name="password"
              />
            </div>
            <div class="row">
              <div class="custom-check col-md-auto pl-4 my-3 mx-0">
                <input id="agreement" v-model="agreeToTerms" type="checkbox" class="custom-check-input" />
                <label for="agreement" class="custom-checl-label text-right pl-1">I agree to The Art House Gallery's</label>
              </div>
              <div class="custom-check col-md- my-3 mx-0">
                <a href="/policies/privacypolicy" class="text-left text-primary">Privacy Policy</a>
              </div>
            </div>
            d
            <b-btn class="btn btn-warning rounded-0 text-white" @click="signUp"> Signup </b-btn>

            <nuxt-link to="/" class="return-store"> Return to Our Gallery </nuxt-link>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "SignUp",
  data() {
    return {
      form: {
        email: null,
        fname: null,
        lname: null,
        password: null,
      },
      agreeToTerms: false,
    }
  },
  methods: {
    async signUp() {
      try {
        this.checkReview()
        await this.$store.dispatch("auth/createUser", this.form)
        this.$snotify.success("Please check your email for a link to verify your account.", {
          duration: 3000,
        })
      } catch (error) {
        this.$snotify.error(error.message, { duration: 3000 })
      }
    },
    checkReview() {
      if (!this.agreeToTerms) {
        throw new Error("Please agree to the terms and conditions before continuing.")
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
</style>
