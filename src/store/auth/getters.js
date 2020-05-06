export default {
  isLoggedIn: (state) => {
    try {
      return state.user !== null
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
    console.log("welcomeMessage")
    console.log(state)
    try {
      return "Welcome, " + state.user.name
    } catch {
      return "Login"
    }
  },
}
