export default {
  async subscribe(axios) {
    axios
      .post("/subscribe", { email: this.email })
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
  },
}
