// This is `@middleware/router-auth.js`

export default function ({ store, req, redirect, route }) {
  if (isCMSRoute(route)) {
    if (store.state.auth.user == null) {
      redirect(`/login?redirect=${route.path}`)
    } else if (!store.state.auth.user.contentModerator) {
      redirect("/")
    }
  }
}

function isCMSRoute(route) {
  if (route.path.includes("cms")) {
    return true
  } else {
    return false
  }
}
