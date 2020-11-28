<template>
  <section class="contact-area ptb-60">
    <div class="container">
      <div class="section-title">
        <h2><span class="dot" /> {{ title }}</h2>
      </div>

      <div class="row">
        <div v-show="description" class="col-lg-5 col-md-12">
          <div class="contact-info">
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
          </div>
        </div>

        <div :class="formClass">
          <div class="contact-form">
            <form id="contactForm" @submit.prevent="sendMessage">
              <div class="row">
                <div class="col-lg-12 col-md-12">
                  <div class="form-group">
                    <label>Name <span v-show="!$v.form.name.required">(required)*</span></label>
                    <input
                      id="name"
                      v-model="form.name"
                      :disabled="messageSent"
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
                      <span v-show="!$v.form.emailFrom.required || !$v.form.emailFrom.emailValidator"
                        >(required)*</span
                      ></label
                    >
                    <input
                      id="email"
                      v-model="form.emailFrom"
                      :disabled="messageSent"
                      type="email"
                      name="email"
                      class="form-control"
                      placeholder="Enter your Email Address"
                    />
                  </div>
                  <div v-if="$v.form.emailFrom.$error">
                    <span v-if="!$v.form.emailFrom.required" class="hasError">Email is required</span>
                    <span v-if="!$v.form.emailFrom.emailValidator" class="hasError">Email address is not valid</span>
                  </div>
                </div>

                <div class="col-lg-12 col-md-12">
                  <div class="form-group">
                    <label>Phone Number</label>
                    <input
                      id="phone_number"
                      v-model="form.phoneNumber"
                      :disabled="messageSent"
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
                      :disabled="messageSent"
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
                    v-show="!messageSent"
                    :disabled="$v.$invalid"
                    type="submit"
                    class="btn btn-warning rounded-0 text-white"
                    @submit.prevent="sendMessage"
                  >
                    <span>Send Message</span>
                  </b-btn>
                  <b-btn v-show="messageSent" :disabled="true" type="submit" class="btn btn-success rounded-0 text-white">
                    <span>Message Sent!</span>
                  </b-btn>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { required, email } from "vuelidate/lib/validators"

export default {
  name: "Contact",
  props: {
    title: { type: String, required: true },
    artistId: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    description: { type: String, required: true },
  },
  data() {
    return {
      form: {
        name: "",
        emailFrom: "",
        phoneNumber: "",
        body: "",
      },
      messageSent: false,
    }
  },
  validations: {
    form: {
      name: { required },
      emailFrom: { required, emailValidator: email },
      body: { required },
    },
  },
  computed: {
    isFormValid() {
      return !this.$v.$invalid
    },
    formClass() {
      return this.description ? "col-lg-7 col-md-12" : "col-lg-12 col-md-12"
    },
    sourcePage() {
      try {
        return this.$nuxt.context.route.fullPath
      } catch (error) {
        return "n/a"
      }
    },
  },
  methods: {
    async sendMessage() {
      try {
        await this.$store.dispatch("user/contactGallery", {
          form: this.form,
          artistId: this.artistId,
          sourcePage: this.sourcePage,
        })
        this.$snotify.success("Message Sent!")
        this.messageSent = true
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
