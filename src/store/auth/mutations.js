export default {
  RESET_STORE: (state) => {
    Object.assign(state, { authUser: null, contentModerator: false, admin: false })
  },

  SET_AUTH_USER: (state, { authUser, claims }) => {
    state.authUser = {
      uid: authUser.uid,
      displayName: authUser.displayName,
      email: authUser.email,
    }
    state.contentModerator = claims.contentModerator ? true : false
    state.admin = claims.admin ? true : false
  },

  saveUID(state, uid) {
    console.log("[STORE MUTATIONS] - saveUID:", uid)
    state.uid = uid
  },
}
