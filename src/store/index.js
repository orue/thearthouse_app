import { getUserFromCookie, getUserFromSession } from "@/helpers"

export const actions = {
  async nuxtServerInit({ dispatch }, { req }) {
    console.log("nuxtServerInit")
    const user = getUserFromCookie(req)
    if (user) {
      console.log(user)
      await dispatch("auth/SET_AUTH_USER", { uid: user.uid, displayName: user.name, email: user.email })
    } else {
      const sessionUser = getUserFromSession(req)
      if (user) {
        console.log("user in session")
        console.log(sessionUser)
      } else {
        console.log("no user")
      }
    }
  },
}
