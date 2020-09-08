import { getUserFromCookie, getUserFromSession } from "@/helpers"

export const actions = {
  async nuxtServerInit({ dispatch }, { req }) {
    await dispatch("resources/fetchAll")

    // user initialization
    const results = getUserFromCookie(req)
    if (results) {
      const { user, token } = results
      const contentModerator = user.contentModerator ? true : false

      await dispatch("auth/setUSER", {
        name: user.name,
        email: user.email,
        uid: user.user_id,
        contentModerator: contentModerator,
        token: token,
      })
    }

    // monitor token expiration
    const auth = require("firebase/app").auth()
    auth.onIdTokenChanged(function (user) {
      console.log("onIdTokenChanged")
      dispatch("auth/refreshToken")
    })
  },
}
