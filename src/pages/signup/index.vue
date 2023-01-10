<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Sign Up', url: '' }]" />

    <section class="signup-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Create an Account</h2>
          </div>

          <form class="signup-form">
            <div class="form-group">
              <label>Name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                class="form-control"
                placeholder="Enter your name"
                name="name"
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
                autocomplete="on"
              />
            </div>
            <div class="row">
              <div class="custom-check col-md-auto pl-4 my-1 mx-0">
                <input id="mailchimp" v-model="mailingList" type="checkbox" class="custom-check-input" />
                <label for="mailchimp" class="custom-checl-label text-right pl-1">Join our mailing list</label>
              </div>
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
            <b-btn class="btn btn-warning rounded-0 text-white" @click="signUp"> Signup </b-btn>

            <nuxt-link to="/" class="return-store"> Return to Our Gallery </nuxt-link>
            <verify-email-modal :show-modal="showVerifyEmailModal" @cancelVerify="cancelVerify" />
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import VerifyEmailModal from "@/components/frontEnd/VerifyEmailModal"
import MailChimp from "@/mixins/MailChimp"
import Messages from "@/mixins/Messages"

export default {
  name: "SignUp",
  components: { BreadCrumbs, VerifyEmailModal },
  data() {
    return {
      form: {
        email: null,
        name: null,
        password: null,
      },
      agreeToTerms: false,
      mailingList: false,
      emailAddress: undefined,
      emailVerified: undefined,
    }
  },
  computed: {
    showVerifyEmailModal() {
      return this.emailVerified == false
    },
  },
  methods: {
    async signUp() {
      try {
        this.checkReview()
        this.subscribe()

        const user = await this.$store.dispatch("auth/createUser", this.form)

        this.emailAddress = user.email
        this.emailVerified = user.emailVerified
        // console.log("signup complete", {
        //   emailAddress: this.emailAddress,
        //   emailVerified: this.emailVerified,
        //   showVerifyEmailModal: this.showVerifyEmailModal,
        // })
        this.waitForVerified()
      } catch (error) {
        this.$snotify.error(error.message, { duration: 5000 })

        // todo: if the email is already in use, show a more specific error with a link to login
      }
    },
    checkReview() {
      if (!this.agreeToTerms) {
        throw new Error("Please agree to the Privacy Policy before continuing.")
      }
    },
    subscribe() {
      if (this.mailingList && this.agreeToTerms) {
        MailChimp.subscribe(this.$axios, this.form.email).catch((error) => {
          Messages.LogError(this.$axios, "mailchimp subscribe error", error, {
            email: this.form.email,
            name: this.form.name,
          })
        })
      }
    },
    waitForVerified() {
      const self = this
      setTimeout(function () {
        const user = self.$fireAuth.currentUser
        user.reload()
        if (user.emailVerified) {
          console.log("email verified")
          self.$router.push("/")
        } else {
          self.waitForVerified()
        }
      }, 2000)
    },
    cancelVerify() {
      this.$router.push("/")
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
