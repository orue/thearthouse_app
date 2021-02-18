export default {
  async LogMessage(axios, message, payload, sendEmail) {
    console.info("LogMessage", message)
    await axios.post("/messages", { message, payload, sendEmail })
  },
  async LogError(axios, message, error, payload) {
    console.error(message, error)
    await axios.post("/messages/error", { message, error, payload })
  },
}
