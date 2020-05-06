<template>
  <section>
    <section id="firebaseui-auth-container" />
  </section>
</template>

<script>
import { mapActions } from "vuex"

export default {
  name: "Login",
  data() {
    return {}
  },
  mounted() {
    this.loadUI(this)
  },
  methods: {
    ...mapActions("auth", ["login"]),
    loadUI() {
      const firebase = require("firebase")
      const firebaseui = require("firebaseui")
      require("firebaseui/dist/firebaseui.css")

      let ui = firebaseui.auth.AuthUI.getInstance()
      if (!ui) {
        ui = new firebaseui.auth.AuthUI(this.$fireAuth)
      }
      let vm = this
      const uiConfig = {
        signInFlow: "popup",
        signInOptions: [
          // firebase.auth.FacebookAuthProvider.PROVIDER_ID,
          firebase.auth.GoogleAuthProvider.PROVIDER_ID,
          firebase.auth.EmailAuthProvider.PROVIDER_ID,
        ],
        callbacks: {
          signInSuccess: function (firebaseUser, credential, redirectUrl) {
            console.log(firebaseUser)
            vm.login(firebaseUser)
              .then(() => {
                // window.location.replace("/")
                return true
              })
              .catch((err) => {
                console.log(err)
                return false
              })
          },
        },
      }

      ui.start("#firebaseui-auth-container", uiConfig)
    },
  },
}
</script>

<style></style>
