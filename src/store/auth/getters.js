export default {
  isLoggedIn: (state) => {
    try {
      return state.user !== null && state.user.uid !== null && state.user.anonymous === false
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
      if (state.user && state.user.name) return "Welcome, " + state.user.name
      else if (state.user) return "Welcome"
      else return "Login"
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
