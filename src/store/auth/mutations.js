export default {
  RESET_STORE: (state) => {
    Object.assign(state, { user: null })
  },

  setUSER(state, user) {
    state.user = user
  },
  setUserName(state, displayName) {
    state.user.name = displayName
  },
}
