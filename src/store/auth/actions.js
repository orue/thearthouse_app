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
    const url = `${process.env.rootUrl}/login?email=${form.email}`
    const actionCodeSettings = {
      url,
      handleCodeInApp: false,
    }
    return this.$fireAuth.sendPasswordResetEmail(form.email, actionCodeSettings)
  },

  async createUser({ dispatch }, form) {
    try {
      const userCredential = await this.$fireAuth.createUserWithEmailAndPassword(form.email, form.password)
      const user = userCredential.user
      const displayName = `${form.fname} ${form.lname}`

      await user.updateProfile({ displayName })
      dispatch("setUserName", displayName)
      return true
    } catch (error) {
      console.log("createUser error: ")
      console.log(error)
      return false
    }
  },

  loginWithEmail({ commit }, form) {
    return this.$fireAuth.signInWithEmailAndPassword(form.email, form.password)
  },

  loginWithCredentials({ commit }, provider) {
    return this.$fireAuth.signInWithPopup(provider)
  },

  loginWithGoogle() {
    const firebase = this.$fireAuth.app.firebase_
    var googleProvider = new firebase.auth.GoogleAuthProvider()
    return this.dispatch("auth/loginWithCredentials", googleProvider)
  },

  loginWithFacebook() {
    const firebase = this.$fireAuth.app.firebase_
    var facebookProvider = new firebase.auth.FacebookAuthProvider()
    return this.dispatch("auth/loginWithCredentials", facebookProvider)
  },

  setUSER({ commit }, user) {
    commit("setUSER", user)

    // // todo: try returning a promise here to fix our refresh issue:
    // return new Promise((resolve, reject) => {
    //   commit("setUSER", user)
    // })
  },

  setUserName({ commit }, displayName) {
    commit("setUserName", displayName)
  },
}
