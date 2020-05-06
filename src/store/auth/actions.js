import Cookies from "js-cookie"

export default {
  async nuxtServerInit({ dispatch }, ctx) {
    console.log("nuxtServerInit")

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
    console.log("onAuthStateChanged")
    if (!authUser) {
      commit("RESET_STORE")
    } else {
      authUser
        .getIdTokenResult(true)
        .then((idTokenResult) => {
          const token = idTokenResult.token
          Cookies.set("access_token", token)

          let claims = idTokenResult.claims
          const contentModerator = claims.contentModerator ? true : false
          let user = {
            uid: authUser.uid,
            name: authUser.displayName,
            email: authUser.email,
            avatar: authUser.avatar,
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

  async login({ dispatch }, user) {
    console.log("[STORE ACTIONS] - login")
    const tokenResult = await this.$fireAuth.currentUser.getIdTokenResult(true)
    const token = tokenResult.token
    console.log(`token = ${token}`)

    const claims = tokenResult.claims
    console.log("claims: ")
    console.log(claims)
    const userInfo = {
      name: user.displayName,
      email: user.email,
      avatar: user.photoURL,
      uid: user.uid,
      claims: claims,
    }
    dispatch("setUSER", { userInfo })
    Cookies.set("access_token", token)
    console.log("[STORE ACTIONS] - in login, response:", status)
  },

  setUSER({ commit }, user) {
    commit("setUSER", user)
  },
}
