// This is `@middleware/router-auth.js`

export default function ({ store, req, redirect, route }) {
  // console.log(store.$fireAuth)
  if (req) {
    console.log("fire-auth request")
  }
  console.log(store.state.auth)
  // store.state.user != null && route.name == "login" ? redirect("/admin") : ""
  // store.state.user == null && isAdminRoute(route) ? redirect("/login") : ""
}

function isCMSRoute(route) {
  if (route.matched.some((record) => record.path == "/cms")) {
    return true
  }
}
