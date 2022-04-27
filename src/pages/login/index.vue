<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Login', url: '' }]" />

    <section class="login-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Welcome back!</h2>
          </div>

          <b-form class="login-form">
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
                @keyup.enter="loginWithEmail()"
              />
              <div v-if="$v.form.password.$error">
                <span class="hasError">Password is required</span>
              </div>
            </b-form-group>

            <div class="my-2 d-flex justify-content-between align-items-center">
              <b-link class="forgot-password" @click="forgotPassword">
                Lost your password?
              </b-link>
            </div>
            <b-button
              :disabled="$v.form.$invalid"
              class="btn btn-warning rounded-0 text-white"
              @click.prevent="loginWithEmail"
            >
              <span>Login</span>
            </b-button>
            <br />
            <div class="mb-2 d-flex">
              <button type="button" class="btn btn-google auth-form-btn flex-grow mr-1" @click="loginWithGoogle">
                <i class="ti-google mr-2" />Google
              </button>
              <button type="button" class="btn btn-facebook auth-form-btn flex-grow ml-1" @click="loginWithFacebook">
                <i class="ti-facebook mr-2" />Facebook
              </button>
            </div>
            <div class="text-center mt-4 font-weight-light">
              Need an account?
              <nuxt-link to="/signup" class="forgot-password">
                Sign up now!
              </nuxt-link>
            </div>
          </b-form>
        </div>
      </div>
      <verify-email-modal :show-modal="showVerifyEmailModal" />
    </section>
  </div>
</template>
<script>
import { required, email } from "vuelidate/lib/validators"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import VerifyEmailModal from "@/components/frontEnd/VerifyEmailModal"

export default {
  name: "Login",
  components: { BreadCrumbs, VerifyEmailModal },
  data() {
    return {
      form: {
        email: null,
        password: null,
      },
      redirectUrl: "",
      emailVerified: undefined,
    }
  },
  validations: {
    form: {
      email: { required, emailValidator: email },
      password: { required },
    },
  },

  computed: {
    isFormValid() {
      return !this.$v.$invalid
    },
    referrer() {
      if (this.$route.query.redirect) {
        return this.$route.query.redirect
      } else if (
        this.$nuxt.context.from &&
        this.$nuxt.context.from.fullPath &&
        this.$nuxt.context.from.fullPath !== "/login"
      ) {
        return this.$nuxt.context.from.fullPath
      } else {
        return "/"
      }
    },
    showVerifyEmailModal() {
      return this.emailVerified == false
    },
  },
  mounted() {
    this.$fireAuth.signOut()
    document.cookie = "__session=; path=/;"
  },
  methods: {
    waitForVerified() {
      const self = this
      setTimeout(function () {
        const user = self.$fireAuth.currentUser
        user.reload()
        if (user.emailVerified) {
          self.redirectAfterLogin()
        } else {
          self.waitForVerified()
        }
      }, 2000)
    },
    redirectAfterLogin() {
      const self = this
      setTimeout(function () {
        if (!document.cookie.toString().includes("__session")) {
          self.redirectAfterLogin()
        } else {
          if (self.referrer === "/") {
            // console.log("bypassing redirectAfterLogin")
          } else {
            // console.log(`pushing to ${self.referrer}`)
            self.$router.push(self.referrer)
          }
        }
      }, 1000)

      this.$router.push(this.referrer)
    },
    loginWithEmail() {
      this.$v.form.$touch()

      if (this.isFormValid) {
        this.$store
          .dispatch("auth/loginWithEmail", this.form)
          .then((firebaseUser) => {
            this.emailVerified = firebaseUser.emailVerified
            if (this.emailVerified == false) {
              this.waitForVerified()
            } else {
              this.redirectAfterLogin()
            }
          })
          .catch((error) => {
            this.$snotify.error("Wrong email or password", { duration: 3000 })
          })
      }
    },

    loginWithCredential(actionName) {
      this.$store
        .dispatch(actionName)
        .then(() => this.redirectAfterLogin())
        .catch((error) => {
          this.$snotify.error("Something went wrong there. Try again.", { duration: 3000 })
        })
    },

    loginWithGoogle() {
      this.loginWithCredential("auth/loginWithGoogle")
    },

    loginWithFacebook() {
      this.loginWithCredential("auth/loginWithFacebook")
    },

    forgotPassword() {
      if (this.form.email) {
        // console.log(this.$v.form.email.$invalid)
        this.$store
          .dispatch("auth/sendPasswordReset", this.form)
          .then((result) => {
            this.$snotify.success("Email sent!  Please check your email for a link to reset your password.", {
              duration: 3000,
            })
          })
          .catch((err) => {
            this.$snotify.error("Something went wrong there. Try again.", { duration: 3000 })
          })
      } else {
        this.$snotify.error("Please enter a valid email")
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

.btn-warning.disabled,
.btn-warning:disabled {
  color: #212529;
  background-color: #a3a4a5;
  border-color: #a3a4a5;
}

.hasError {
  display: block;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #dc3545;
}
</style>
