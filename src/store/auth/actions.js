export default {
  onAuthStateChanged({ commit }, { authUser }) {
    if (!authUser) {
      commit("RESET_STORE")
    } else {
      authUser
        .getIdTokenResult(true)
        .then((idTokenResult) => {
          const token = idTokenResult.token
          document.cookie = `__session=${token}; path=/; max-age=86400; Secure`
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
          return Promise.reject(error)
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
      await user.sendEmailVerification()

      dispatch("setUserName", displayName)
      return true
    } catch (error) {
      return Promise.reject(error)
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

  deleteUser({ commit }) {
    const user = this.$fireAuth.currentUser
    user
      .delete()
      .then(function () {
        commit("deleteUser")
        return true
      })
      .catch(function (error) {
        return Promise.reject(error)
      })
  },

  setUSER({ commit }, user) {
    commit("setUSER", user)
  },

  setUserName({ commit }, displayName) {
    commit("setUserName", displayName)
  },
}
