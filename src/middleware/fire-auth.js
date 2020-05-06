// This is `@middleware/router-auth.js`

export default function ({ store, req, redirect, route }) {
  if (req) {
    console.log("fire-auth request")
  }
  if (isCMSRoute(route)) {
    console.log("cms route: " + route.path)
    if (store.state.auth.user == null) {
      console.log(store.state)
      console.log("no user")
      redirect("/login")
    } else if (!store.state.auth.user.contentModerator) {
      console.log("user is not contentModerator")
      redirect("/login")
    }
  } else {
    console.log("unprotected route: " + route.path)
  }
}

function isCMSRoute(route) {
  if (route.path.includes("cms")) {
    return true
  } else {
    return false
  }
}
