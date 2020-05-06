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
    try {
      return "Welcome, " + state.user.name
    } catch {
      return "Login"
    }
  },
  avatar: (state) => {
    try {
      return state.user.avatar
    } catch {
      return "https://via.placeholder.com/36X36"
    }
  },
}
