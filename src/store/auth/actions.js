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
    if (!authUser) {
      commit("RESET_STORE")
      return
    }
    authUser
      .getIdTokenResult(true)
      .then((idTokenResult) => {
        let claims = idTokenResult.claims
        commit("SET_AUTH_USER", { authUser, claims })
      })
      .catch((error) => {
        console.log(error)
        commit("SET_AUTH_USER"), { authUser }
      })
  },

  checkVuexStore(ctx) {
    if (this.$fireAuth === null) {
      throw "this.$fireAuth cannot be accessed."
    }
    alert("Success. Nuxt-fire Objects can be accessed in store actions via this.$fire___")
    return
  },

  async login({ dispatch, state }, user) {
    console.log("[STORE ACTIONS] - login")
    const token = await this.$fireAuth.currentUser.getIdToken(true)
    console.log(`token = ${token}`)
    const userInfo = {
      name: user.displayName,
      email: user.email,
      avatar: user.photoURL,
      uid: user.uid,
    }

    Cookies.set("access_token", token) // saving token in cookie for server rendering
    await dispatch("SET_AUTH_USER", userInfo)
    await dispatch("saveUID", userInfo.uid)
    console.log("[STORE ACTIONS] - in login, response:", status)
  },
}
