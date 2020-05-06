export default {
  RESET_STORE: (state) => {
    console.log("reset store")
    Object.assign(state, { user: null, contentModerator: false, admin: false })
  },

  setUSER(state, user) {
    console.log("[STORE MUTATIONS] - setUSER:", user)
    state.user = user
  },
}
