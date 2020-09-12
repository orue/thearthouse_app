import jwtDecode from "jwt-decode"
var cookieparser = require("cookieparser")

export function getUserFromCookie(req) {
  if (process.server && process.static) return
  if (!req.headers.cookie) return

  if (req.headers.cookie) {
    const parsed = cookieparser.parse(req.headers.cookie)
    const accessTokenCookie = parsed.__session
    if (!accessTokenCookie) return

    const decodedToken = jwtDecode(accessTokenCookie)
    if (!decodedToken) return

    return { token: accessTokenCookie, user: decodedToken }
  }
}

export function getUserFromSession(req) {
  return req.session ? req.session.userId : null
}
