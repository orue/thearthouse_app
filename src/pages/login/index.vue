<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Login</li>
        </ul>
      </div>
    </div>

    <section class="login-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Login</h2>
          </div>

          <b-form class="login-form" @submit.stop.prevent="login">
            <b-form-group label="Email">
              <input
                id="name"
                v-model="form.email"
                type="text"
                class="form-control"
                placeholder="Enter your email"
                autocomplete="email"
                name="name"
              />
              <div v-if="$v.form.email.$error">
                <span class="hasError">Please enter a valid email address</span>
              </div>
            </b-form-group>

            <b-form-group label="Password">
              <input
                id="password"
                v-model="form.password"
                type="password"
                class="form-control"
                placeholder="Enter your password"
                name="password"
                autocomplete="current-password"
              />
            </b-form-group>

            <b-button type="submit" class="btn btn-warning rounded-0 text-white">
              <span>Login</span>
            </b-button>

            <nuxt-link to="/" class="forgot-password">
              Sing In With Google
            </nuxt-link>
            <nuxt-link to="/" class="forgot-password">
              Sing Up
            </nuxt-link>
            <nuxt-link to="/" class="forgot-password">
              Need Help?
            </nuxt-link>
          </b-form>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import { required, email } from "vuelidate/lib/validators"

export default {
  data() {
    return {
      form: {
        email: null,
        password: null,
      },
    }
  },
  validations: {
    form: {
      email: { required, email },
      password: { required },
    },
  },
  methods: {
    login() {
      this.$v.form.$touch()
      if (this.$v.form.$anyError) {
        return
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

.hasError {
  color: red;
}
</style>
