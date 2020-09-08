export default {
  RESET_STORE: (state) => {
    Object.assign(state, {
      user: { uid: null, token: null, name: null, email: null, emailVerified: false, contentModerator: false },
    })
  },

  setUSER(state, user) {
    state.user = user
  },

  updateEmail(state, email) {
    state.user.email = email
  },

  deleteUser(state) {
    state.userDeleted = true
  },
  refreshToken(state, token) {
    state.user.token = token
    document.cookie = `__session=${token}; path=/; max-age=3600;` // todo: should also be Secure;
  },
}
