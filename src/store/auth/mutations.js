export default {
  RESET_STORE: (state) => {
    console.log("reset store")
    Object.assign(state, { user: null })
  },

  setUSER(state, user) {
    console.log("[STORE MUTATIONS] - setUSER:", user)
    state.user = user
  },
}
