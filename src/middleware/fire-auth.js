// This is `@middleware/router-auth.js`
const getUserFromCookie = require("@/helpers").getUserFromCookie

export default function (context) {
  if (isCMSRoute(context.route)) {
    if (process.server) {
      if (context.req.headers) {
        if (context.req.headers.cookie) {
          const user = getUserFromCookie(context.req)
          if (user) {
            console.log("found user")
            if (user.contentModerator === true) {
              console.log("user is contentModerator")
            } else {
              console.log("user is not contentModerator")
              context.redirect("/login")
            }
          } else console.log("no user")
        } else console.log("no context.req.headers.cookie")
      } else console.log("no context.req.headers")
    } else {
      if (context.store.state.auth.user == null) {
        context.redirect("/login")
      } else if (!context.store.state.auth.user.contentModerator) {
        context.redirect("/")
      }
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
