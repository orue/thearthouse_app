export default {
  isLoggedIn: (state) => {
    try {
      return state.authUser !== null
    } catch {
      return false
    }
  },
  isContentModerator: (state) => {
    return state.contentModerator
  },
  welcomeMessage: (state) => {
    try {
      return "Welcome, " + state.authUser.displayName
    } catch {
      return "Login"
    }
  },
}
