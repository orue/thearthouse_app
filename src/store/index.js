import { getUserFromCookie, getUserFromSession } from "@/helpers"

export const actions = {
  async nuxtServerInit({ dispatch }, { req }) {
    await dispatch("resources/fetchAll")

    const user = getUserFromCookie(req)
    if (user) {
      const contentModerator = user.contentModerator ? true : false

      await dispatch("auth/setUSER", {
        name: user.name,
        email: user.email,
        uid: user.user_id,
        contentModerator: contentModerator,
      })
    }
  },
}
