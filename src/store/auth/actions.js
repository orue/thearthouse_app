export default {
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
            avatar: authUser.photoURL,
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

  checkVuexStore(ctx) {
    if (this.$fireAuth === null) {
      throw "this.$fireAuth cannot be accessed."
    }
    alert("Success. Nuxt-fire Objects can be accessed in store actions via this.$fire___")
    return
  },

  setUSER({ commit }, user) {
    commit("setUSER", user)
  },
}
