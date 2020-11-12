export default {
  RESET_STORE: (state) => {
    Object.assign(state, {
      user: {
        uid: null,
        token: null,
        token_expires: null,
        name: null,
        email: null,
        emailVerified: false,
        contentModerator: false,
        anonymous: null,
      },
    })
  },

  setUSER(state, user) {
    state.user = user
    state.user.token_expires = new Date(user.token_expires)
  },

  setAnonymousUser(state, anonymousUser) {
    const filteredUser = {
      uid: anonymousUser.uid,
      token: "",
      token_expires: null,
      name: null,
      email: null,
      emailVerified: null,
      contentModerator: false,
      anonymous: true,
    }
    state.user = filteredUser
  },

  updateEmail(state, email) {
    state.user.email = email
  },

  deleteUser(state) {
    state.userDeleted = true
  },
  refreshToken(state, token) {
    state.user.token = token
    document.cookie = `__session=${token}; path=/; max-age=3600; Secure`
  },
}
