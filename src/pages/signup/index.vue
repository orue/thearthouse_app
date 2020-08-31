<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Signup
            </nuxt-link>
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

            <b-btn class="btn btn-warning rounded-0 text-white" @click="signUp">
              Signup
            </b-btn>

            <nuxt-link to="/" class="return-store">
              Return to Our Gallery
            </nuxt-link>
          </form>
        </div>
      </div>
    </section>
    <client-only>
      <vue-snotify />
    </client-only>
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
    }
  },
  methods: {
    async signUp() {
      try {
        await this.$store.dispatch("auth/createUser", this.form)
        this.$snotify.success("Please check your email for a link to verify your account.", {
          duration: 3000,
        })
      } catch (error) {
        console.error(error)
        this.$snotify.error("Something went wrong there. Try again.", { duration: 3000 })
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
