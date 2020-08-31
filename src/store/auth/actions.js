export default {
  onAuthStateChanged({ commit, dispatch }, { authUser }) {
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
            emailVerified: authUser.emailVerified,
            contentModerator: contentModerator,
          }
          commit("setUSER", user)
          this.dispatch("user/fetchUser", authUser.uid)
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
      await dispatch("verifyEmail")

      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async verifyEmail() {
    const url = `${process.env.rootUrl}/profile?emailVerified=true`
    var actionCodeSettings = {
      url,
      handleCodeInApp: false,
    }

    const user = this.$fireAuth.currentUser
    await user.sendEmailVerification(actionCodeSettings)
  },

  async updateEmail({ dispatch }, newEmail) {
    const user = this.$fireAuth.currentUser
    await user.updateEmail(newEmail)
    dispatch("updateEmail", newEmail)
  },

  async loginWithEmail({ dispatch }, form) {
    const fireUser = await this.$fireAuth.signInWithEmailAndPassword(form.email, form.password)
    const userId = fireUser.uid
    return fireUser
  },

  async loginWithCredentials({ commit }, provider) {
    await this.$fireAuth.signInWithPopup(provider)
  },

  async loginWithGoogle() {
    const firebase = this.$fireAuth.app.firebase_
    var googleProvider = new firebase.auth.GoogleAuthProvider()
    await this.dispatch("auth/loginWithCredentials", googleProvider)
  },

  async loginWithFacebook() {
    const firebase = this.$fireAuth.app.firebase_
    var facebookProvider = new firebase.auth.FacebookAuthProvider()
    await this.dispatch("auth/loginWithCredentials", facebookProvider)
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
}
