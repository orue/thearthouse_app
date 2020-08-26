export default {
  RESET_STORE: (state) => {
    Object.assign(state, { user: null })
  },

  setUSER(state, user) {
    state.user = user
  },

  setUserName(state, displayName) {
    if (state.user) {
      state.user.name = displayName
    }
  },
}
