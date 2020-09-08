export default ({ $axios, store, dispatch }) => {
  if (process.server) {
    return
  }

  $axios.interceptors.request.use((request) => {
    if (store.state.auth.user) {
      const token = store.state.auth.user.token
      if (token) {
        request.headers.common["Authorization"] = token
      }
    }
    return request
  })

  $axios.interceptors.response.use(
    function (response) {
      // Do something with response data
      if (response.status === 403) {
        console.error("response 403")
        dispatch("auth/refreshToken")
      }
      return response
    },
    function (error) {
      // Do something with response error
      return Promise.reject(error)
    }
  )
}
