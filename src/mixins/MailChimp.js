export default {
  async subscribe(axios, email) {
    if (email) {
      return axios
        .post("/subscribe", { email })
        .then((result) => {
          return true
        })
        .catch((error) => {
          const response = error.response
          const status = response.status
          const message = response.data

          console.error(response)
          return Promise.reject(message)
        })
    } else {
      return Promise.reject("Please specify an email address.")
    }
  },
}
