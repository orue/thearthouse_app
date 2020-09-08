function attachToken(request, token) {
  if (token) {
    request.headers.common["Authorization"] = token
  }
  return request
}

export default ({ $axios, store }) => {
  if (process.server) {
    return
  }

  $axios.interceptors.request.use((request) => {
    const user = store.state.auth.user
    if (user) {
      const now = new Date()
      const token_expires = user.token_expires
      if (now - token_expires <= 60000) {
        // token expires within a minute - get a new one
        return store.dispatch("auth/refreshToken").then(() => {
          return attachToken(request, user.token)
        })
      } else {
        return attachToken(request, user.token)
      }
    } else return request
  })
}
