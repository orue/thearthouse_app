export default ({ $axios, store }) => {
  if (process.server) {
    // console.log("interceptor - server side")
    return
  }

  $axios.interceptors.request.use((request) => {
    if (store.state.auth.user) {
      const token = store.state.auth.user.token
      if (token) {
        // console.log("setting auth token")
        request.headers.common["Authorization"] = token
      }
    }
    return request
  })
}
