export default {
  isLoggedIn: (state) => {
    try {
      return state.user !== null
    } catch {
      return false
    }
  },
  isContentModerator: (state) => {
    return state.contentModerator
  },
  welcomeMessage: (state) => {
    console.log("welcomeMessage")
    console.log(state)
    try {
      if (state.user.user) {
        console.log(state.user.user)
        return "Welcome, " + state.user.user.name
      }
      return "Welcome, " + state.user.name
    } catch {
      return "Login"
    }
  },
}
