// This is `@middleware/router-auth.js`

export default function ({ store, req, redirect, route }) {
  const openRoutes = ["/", "/login"]
  if (!openRoutes.includes(route.path) && store.state.auth.user == null) {
    redirect(`/login?redirect=${route.path}`)
  }

  if (isCMSRoute(route)) {
    if (!store.state.auth.user.contentModerator) {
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
