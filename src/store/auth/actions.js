export default {
  async nuxtServerInit({ dispatch }, ctx) {
    if (this.$fireAuth === null) {
      throw "nuxtServerInit Example not working - this.$fireAuth cannot be accessed."
    }

    if (ctx.$fireAuth === null) {
      throw "nuxtServerInit Example not working - ctx.$fireAuth cannot be accessed."
    }

    if (ctx.app.$fireAuth === null) {
      throw "nuxtServerInit Example not working - ctx.$fireAuth cannot be accessed."
    }

    // INFO -> Nuxt-fire Objects can be accessed in nuxtServerInit action via this.$fire___, ctx.$fire___ and ctx.app.$fire___'
    /** Get the VERIFIED authUser from the server */

    if (ctx.res && ctx.res.locals && ctx.res.locals.user) {
      const { allClaims: claims, ...authUser } = ctx.res.locals.user

      console.log("Auth User verified on server-side. User: ", authUser, "Claims:", claims)

      await dispatch("onAuthStateChanged", {
        authUser,
        claims,
      })
    }
  },

  onAuthStateChanged({ commit }, { authUser }) {
    if (!authUser) {
      commit("RESET_STORE")
    } else {
      authUser
        .getIdTokenResult(true)
        .then((idTokenResult) => {
          const token = idTokenResult.token
          document.cookie = `access_token=${token};path=/;max-age=86400`
          let claims = idTokenResult.claims
          const contentModerator = claims.contentModerator ? true : false
          let user = {
            uid: authUser.uid,
            token: token,
            name: authUser.displayName,
            email: authUser.email,
            contentModerator: contentModerator,
          }
          commit("setUSER", user)
        })
        .catch((error) => {
          console.log(error)
          commit("setUSER"), { authUser }
        })
    }
  },

  sendPasswordReset({ commit }, form) {
    const firebase = require("firebase")
    const auth = firebase.auth()
    auth
      .sendPasswordResetEmail(form.email)
      .then((result) => {
        console.log("sendPasswordReset success")
        console.log(result)
        return true
      })
      .catch((error) => {
        console.log("sendPasswordReset error: ")
        console.log(error)
        return false
      })
  },

  async createUser({ dispatch }, form) {
    try {
      const firebase = require("firebase")
      const auth = firebase.auth()
      const userCredential = await auth.createUserWithEmailAndPassword(form.email, form.password)
      console.log("createUser success")

      const user = userCredential.user
      const displayName = `${form.fname} ${form.lname}`
      const updateProfileResult = await user.updateProfile({ displayName })

      dispatch("setUserName", displayName)
      return true
    } catch (error) {
      console.log("createUser error: ")
      console.log(error)
      return false
    }
  },

  loginWithEmail({ commit }, form) {
    const firebase = require("firebase")
    const auth = firebase.auth()

    const actionCodeSettings = {
      url: "https://www.example.com/afterPasswordReset",
      handleCodeInApp: false,
    }

    auth
      .signInWithEmailAndPassword(form.email, form.password)
      .then((result) => {
        console.log("loginWithEmail success")
        console.log(result)
        return true
      })
      .catch((error) => {
        console.log("loginWithEmail error: ")
        console.log(error)
        return false
      })
  },

  loginWithCredentials({ commit }, provider) {
    const firebase = require("firebase")
    const auth = firebase.auth()
    auth
      .signInWithPopup(provider)
      .then(function (result) {
        console.log("loginWithCredentials success")
        console.log(result)
        return true
      })
      .catch(function (error) {
        console.log("loginWithCredentials error: ")
        console.log(error)
        return false
      })
  },

  loginWithGoogle() {
    const firebase = require("firebase")
    var googleProvider = new firebase.auth.GoogleAuthProvider()
    return this.dispatch("auth/loginWithCredentials", googleProvider)
  },

  loginWithFacebook() {
    const firebase = require("firebase")
    var facebookProvider = new firebase.auth.FacebookAuthProvider()
    return this.loginWithCredentials(facebookProvider)
  },

  setUSER({ commit }, user) {
    commit("setUSER", user)
  },
  setUserName({ commit }, displayName) {
    commit("setUserName", displayName)
  },
}
