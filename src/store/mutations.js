export default {
  RESET_STORE: (state) => {
    Object.assign(state, { authUser: null })
  },

  SET_AUTH_USER: (state, { authUser, claims }) => {
    state.authUser = {
      uid: authUser.uid,
      email: authUser.email,
      contentModerator: claims.contentModerator ? true : false,
      admin: claims.admin ? true : false,
    }
  },
}
