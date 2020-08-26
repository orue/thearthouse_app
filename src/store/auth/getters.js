export default {
  isLoggedIn: (state) => {
    try {
      return state.user !== null && state.user.uid !== null
    } catch {
      return false
    }
  },
  isContentModerator: (state) => {
    try {
      return state.user.contentModerator
    } catch {
      return false
    }
  },
  welcomeMessage: (state) => {
    try {
      return "Welcome, " + state.user.name
    } catch {
      return "Login"
    }
  },
  email: (state) => {
    try {
      return state.user.email
    } catch {
      return ""
    }
  },
}
