export default function ({ store, req, redirect, route, isDev }) {
  if (isCMSRoute(route)) {
    if (!store.state.auth.user) {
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
