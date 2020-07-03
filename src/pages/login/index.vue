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
            <h2><span class="dot" /> Welcome back!</h2>
          </div>

          <b-form class="login-form" @submit.stop.prevent="login">
            <b-form-group label="Email">
              <input
                id="email"
                v-model="form.email"
                type="text"
                class="form-control"
                placeholder="Enter your email"
                autocomplete="email"
                name="name"
                @blur="$v.form.email.$touch()"
              />
              <div v-if="$v.form.email.$error">
                <span v-if="!$v.form.email.required" class="hasError">Email is required</span>
                <span v-if="!$v.form.email.emailValidator" class="hasError">Email address is not valid</span>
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
                @blur="$v.form.password.$touch()"
              />
              <div v-if="$v.form.password.$error">
                <span class="hasError">Password is required</span>
              </div>
            </b-form-group>

            <div class="my-2 d-flex justify-content-between align-items-center">
              <b-link class="auth-link text-info" @click="forgotPassword">
                Forgot password?
              </b-link>
            </div>
            <b-button
              :disabled="$v.form.$invalid"
              type="submit"
              class="btn btn-warning rounded-0 text-white"
              @click="loginWithEmail"
            >
              <span>Login</span>
            </b-button>
            <!-- <div class="my-3">
              <a class="btn btn-block btn-gradient-primary btn-lg font-weight-medium auth-form-btn" href="#">LOGIN</a>
            </div> -->
            <br />
            <div class="mb-2 d-flex">
              <button type="button" class="btn btn-google auth-form-btn flex-grow mr-1" @click="loginWithGoogle">
                <i class="ti-google mr-2" />Google
              </button>
              <button type="button" class="btn btn-facebook auth-form-btn flex-grow ml-1">
                <i class="ti-facebook mr-2" />Facebook
              </button>
            </div>
            <div class="text-center mt-4 font-weight-light">
              Don't have an account?

              <nuxt-link to="/" class="forgot-password">
                Create
              </nuxt-link>
            </div>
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
      email: { required, emailValidator: email },
      password: { required },
    },
  },
  created() {
    if (this.$route.query.email) {
      this.form.email = this.$route.query.email
    }
  },
  methods: {
    login() {
      this.$v.form.$touch()
      if (this.$v.form.$anyError) {
        return
      }
    },
    loginWithGoogle() {
      this.$store.dispatch("auth/loginWithGoogle")
    },
    loginWithFacebook() {
      this.$store.dispatch("auth/loginWithFacebook")
    },
    loginWithEmail() {
      this.$store.dispatch("auth/loginWithEmail", this.form)
    },
    forgotPassword() {
      this.$store
        .dispatch("auth/sendPasswordReset", this.form)
        .then((result) => {
          //todo: snotify reset email has been sent
        })
        .catch((err) => {
          //todo: snotify err -- reset email was not sent
        })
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
  display: block;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #dc3545;
}
</style>
