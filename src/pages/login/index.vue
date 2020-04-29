<template>
  <section>
    <section id="firebaseui-auth-container" />
  </section>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {}
  },
  mounted() {
    const firebase = require("firebase")
    const firebaseui = require("firebaseui")
    require("firebaseui/dist/firebaseui.css")

    let ui = firebaseui.auth.AuthUI.getInstance()

    if (!ui) {
      ui = new firebaseui.auth.AuthUI(this.$fireAuth)
    }

    var uiConfig = {
      signInSuccessUrl: "/", // This redirect can be achived by route using callback.
      signInFlow: "popup",
      signInOptions: [
        // firebase.auth.FacebookAuthProvider.PROVIDER_ID,
        firebase.auth.GoogleAuthProvider.PROVIDER_ID,
        firebase.auth.EmailAuthProvider.PROVIDER_ID,
      ],
    }

    ui.start("#firebaseui-auth-container", uiConfig)
  },
}
</script>

<style></style>
