import { getUserFromCookie, getUserFromSession } from "@/helpers"

export const actions = {
  async nuxtServerInit({ dispatch }, { req }) {
    console.log("nuxtServerInit")

    const user = getUserFromCookie(req)
    if (user) {
      console.log("cookie for user:")
      console.log(user)
      await dispatch("auth/setUSER", {
        name: user.name,
        email: user.email,
        avatar: user.picture,
        uid: user.user_id,
      })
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
