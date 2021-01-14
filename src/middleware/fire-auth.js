export default function ({ store, req, redirect, route, isDev }) {
  if (isDev) {
    if (req && req.headers) {
      const host = req.headers.host
      if (host) {
        if (host.startsWith("localhost")) {
          return
        }
      }
    }
  }

  if (isCMSRoute(route)) {
    if (!store.state.auth.user) {
      redirect(`/login?redirect=${route.path}`)
    } else if (!store.state.auth.user.contentModerator) {
      redirect("/")
    }
  }

  if (route.path.includes("profile") && !store.state.auth.user) {
    redirect(`/login?redirect=${route.path}`)
  }
}

function isCMSRoute(route) {
  if (route.path.includes("cms")) {
    return true
  } else {
    return false
  }
}
