// This is `@middleware/router-auth.js`

export default function ({ store, req, redirect, route }) {
  // console.log(store.$fireAuth)
  if (req) {
    console.log("fire-auth request")
  } else {
    console.log(store.state.auth.contentModerator)
  }
  // store.state.user != null && route.name == "login" ? redirect("/admin") : ""
  // store.state.user == null && isAdminRoute(route) ? redirect("/login") : ""
}

// function isAdminRoute(route) {
//   if (route.matched.some((record) => record.path == "/admin")) {
//     return true
//   }
// }
