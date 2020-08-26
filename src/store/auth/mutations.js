export default {
  RESET_STORE: (state) => {
    Object.assign(state, { user: null })
  },

  setUSER(state, user) {
    state.user = user
  },

  deleteUser(state) {
    state.userDeleted = true
  },

  setUserName(state, displayName) {
    if (state.user) {
      state.user.name = displayName
    }
  },
}
