export default {
  async LogMessage(axios, message, payload, sendEmail) {
    await axios.post("/messages", { message, payload, sendEmail })
  },
  async LogError(axios, message, error, payload) {
    await axios.post("/messages/error", { message, error, payload })
  },
}
