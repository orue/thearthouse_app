<template>
  <div>
    <!--
      <b-btn v-show="showModal" class="btn btn-success rounded-0 text-white" @click="$bvModal.show('verify-email-modal')">
        <i class="fas fa-filter" />
        <span>verify email modal</span>
      </b-btn>
    -->

    <b-modal
      id="verify-email-modal"
      :visible="showModal"
      header-bg-variant="warning"
      header-text-variant="light"
      button-size="sm"
      hide-header
      ok-only
      no-close-on-esc
      no-close-on-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Verify Your Email Address"
      ok-title="Continue"
      ok-variant="primary"
      @hide="cancelVerify"
    >
      <b-form-group>
        Please check your email for a link to verify your account.
      </b-form-group>
      <hr />
      <p>
        Account verification is only required for purchasing items or placing bids in auctions.
      </p>
      <!-- <b-form-group>
        <b-link class="text-primary" @click="resendVerificationEmail">
          Click here to resend a verification email
        </b-link>
        (NOTE: any older emails will no longer be valid)
      </b-form-group> -->
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "VerifyEmailModal",
  props: {
    showModal: { type: Boolean, required: true },
  },
  computed: {
    ...mapGetters({ artistNameSlugs: "cms/artists/artistNameSlugs", artistSlugNames: "cms/artists/artistSlugNames" }),
  },
  methods: {
    cancelVerify() {
      this.$emit("cancelVerify")
    },
    resendVerificationEmail() {
      console.log("resent email")
      this.$store.dispatch("auth/verifyEmail").then(() => {
        this.$snotify.success("Please check your email for a link to verify your account.", {
          duration: 10000,
        })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.modal-backdrop.show {
  opacity: 0.7;
}
</style>
