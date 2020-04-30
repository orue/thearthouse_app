export default {
  isLoggedIn: (state) => {
    try {
      return state.authUser.id !== null
    } catch {
      return false
    }
  },
  isContentModerator: (state) => {
    return state.contentModerator
  },
}
