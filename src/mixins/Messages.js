export default {
  async LogMessage(axios, message, payload, sendEmail) {
    // if (process.env.env === "dev") {
    //   console.log("LogMessage", message)
    // }
    await axios.post("/messages", { message, payload, sendEmail })
  },
  async LogError(axios, message, error, payload) {
    console.error(message, error)
    await axios.post("/messages/error", { message, error, payload })
  },
}
