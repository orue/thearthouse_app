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
          <li>Contact Us</li>
        </ul>
      </div>
    </div>

    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Contact Us</h2>
        </div>

        <div class="row">
          <div class="col-lg-5 col-md-12">
            <div class="contact-info">
              <h3>Contact Us</h3>
              <p>
                Thank you for your interest in The Art House Gallery. We are happy to answer any questions you may have about
                upcoming exhibitions, individual instruction through long-distance studio or professional support, or to
                purchase art work.
              </p>
            </div>
          </div>

          <div class="col-lg-7 col-md-12">
            <div class="contact-form">
              <form id="contactForm" @submit.prevent="sendMessage">
                <div class="row">
                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Name <span v-show="!$v.form.name.required">(required)*</span></label>
                      <input
                        id="name"
                        v-model="form.name"
                        type="text"
                        name="name"
                        class="form-control"
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label
                        >Email
                        <span v-show="!$v.form.email.required || !$v.form.email.emailValidator">(required)*</span></label
                      >
                      <input
                        id="email"
                        v-model="form.email"
                        type="email"
                        name="email"
                        class="form-control"
                        placeholder="Enter your Email Address"
                      />
                    </div>
                    <div v-if="$v.form.email.$error">
                      <span v-if="!$v.form.email.required" class="hasError">Email is required</span>
                      <span v-if="!$v.form.email.emailValidator" class="hasError">Email address is not valid</span>
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Phone Number</label>
                      <input
                        id="phone_number"
                        v-model="form.phoneNumber"
                        type="text"
                        name="phone_number"
                        class="form-control"
                        placeholder="Enter your Phone Number"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Your Message <span v-show="!$v.form.body.required">(required)*</span></label>
                      <textarea
                        id="message"
                        v-model="form.body"
                        name="message"
                        cols="30"
                        rows="8"
                        class="form-control"
                        placeholder="Enter your Message"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <b-btn
                      :disabled="$v.$invalid"
                      type="submit"
                      class="btn btn-warning rounded-0 text-white"
                      @submit.prevent="sendMessage"
                    >
                      <span>Send Message</span>
                    </b-btn>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import { required, email } from "vuelidate/lib/validators"
// const nodemailer = require("nodemailer")

export default {
  name: "Contact",
  data() {
    return {
      form: {
        name: "",
        email: "",
        phoneNumber: "",
        body: "",
      },
    }
  },
  validations: {
    form: {
      name: { required },
      email: { required, emailValidator: email },
      body: { required },
    },
  },
  computed: {
    isFormValid() {
      return !this.$v.$invalid
    },
  },
  mounted() {},
  methods: {
    async sendMessage() {
      try {
        await this.$store.dispatch("user/contactGallery", this.form)
        this.$snotify.success("Message Sent!")
      } catch (error) {
        console.error(error)
        this.$snotify.error("Error")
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
