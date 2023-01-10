function GetProviderId(authUser) {
  try {
    const providerData = authUser.providerData
    return providerData[0].providerId
  } catch (error) {
    return ""
  }
}

export default {
  onAuthStateChanged({ commit, dispatch }, { authUser }) {
    if (!authUser) {
      commit("RESET_STORE")
    } else {
      // console.log({ authUser })
      authUser
        .getIdTokenResult(true)
        .then((idTokenResult) => {
          const token = idTokenResult.token
          document.cookie = `__session=${token}; path=/; max-age=3600; Secure`

          let claims = idTokenResult.claims
          const contentModerator = claims.contentModerator ? true : false
          const providerId = GetProviderId(authUser)

          let user = {
            uid: authUser.uid,
            token: token,
            token_expires: idTokenResult.expirationTime,
            providerId: providerId,
            name: authUser.displayName,
            email: authUser.email,
            emailVerified: authUser.emailVerified,
            contentModerator: contentModerator,
            anonymous: authUser.isAnonymous,
          }
          dispatch("setUSER", user)
          this.dispatch("user/fetchUser", authUser.uid)
        })
        .catch((error) => {
          return Promise.reject(error)
        })
    }
  },

  async refreshToken({ commit, state }) {
    const currentUser = this.$fire.auth.currentUser
    if (currentUser) {
      const currentToken = await currentUser.getIdToken(true)

      if (state.user) {
        const storedToken = state.user.token
        if (currentToken !== storedToken) {
          commit("refreshToken", currentToken)
        } else {
          // console.log("refreshToken action - token is valid")
        }
      } else {
        console.log("refreshToken action - no state.user defined")
      }
    } else {
      console.log("refreshToken action - no fire.auth.currentUser defined")
    }
  },

  sendPasswordReset({ commit }, form) {
    const url = `${process.env.rootUrl}/login?email=${form.email}`
    const actionCodeSettings = {
      url,
      handleCodeInApp: false,
    }
    return this.$fire.auth.sendPasswordResetEmail(form.email, actionCodeSettings)
  },

  async signInAnonymously({ commit }) {
    try {
      const anonymousUser = (await this.$fire.auth.signInAnonymously()).user
      commit("setAnonymousUser", anonymousUser)
      await this.$axios.post(`/users/${anonymousUser.uid}`, { anonymousUser: true })

      await this.dispatch("user/fetchUser", anonymousUser.uid)
    } catch (error) {
      console.error({ error })
      return Promise.reject(error.message)
    }
  },

  async createUser({ dispatch }, form) {
    try {
      const userCredential = await this.$fire.auth.createUserWithEmailAndPassword(form.email, form.password)
      const user = userCredential.user
      const displayName = `${form.name}`

      await user.updateProfile({ displayName })
      await dispatch("verifyEmail")
      return { email: user.email, emailVerified: user.emailVerified, name: displayName }
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async verifyEmail() {
    const url = `${process.env.rootUrl}/login`
    var actionCodeSettings = {
      url,
      handleCodeInApp: false,
    }

    const user = this.$fire.auth.currentUser
    await user.sendEmailVerification(actionCodeSettings)
  },

  async updateEmail({ dispatch }, newEmail) {
    const user = this.$fire.auth.currentUser
    await user.updateEmail(newEmail)
    dispatch("updateEmail", newEmail)
  },

  async loginWithEmail({ dispatch }, form) {
    const fireUser = await this.$fire.auth.signInWithEmailAndPassword(form.email, form.password)
    const userId = fireUser.uid
    return fireUser
  },

  async loginWithCredentials({ commit }, provider) {
    await this.$fire.auth.signInWithPopup(provider)
  },

  async loginWithGoogle() {
    const providerClass = this.$fireModule.auth.GoogleAuthProvider
    var googleProvider = new providerClass()
    await this.dispatch("auth/loginWithCredentials", googleProvider)
  },

  async loginWithFacebook() {
    const providerClass = this.$fireModule.auth.FacebookAuthProvider
    var facebookProvider = new providerClass()
    await this.dispatch("auth/loginWithCredentials", facebookProvider)
  },

  deleteUser({ commit }) {
    const user = this.$fire.auth.currentUser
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
