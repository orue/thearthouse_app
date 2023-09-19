import { getUserFromCookie } from "@/helpers"

export const actions = {
  async nuxtServerInit({ dispatch }, { req }) {
    await dispatch("resources/fetchAll")
    await dispatch("frontEnd/artists/fetchArtists")
    // user initialization
    const results = getUserFromCookie(req)
    if (results) {
      const { user, token } = results
      const contentModerator = user.contentModerator ? true : false

      await dispatch("auth/setUSER", {
        name: user.name,
        email: user.email,
        uid: user.user_id,
        token_expires: user.exp * 1000,
        contentModerator: contentModerator,
        token: token,
      })
    }
  },
}
