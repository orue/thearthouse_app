export default ({ store, app: { $axios } }) => {
  console.log("axios plugin")
  $axios.setToken(store.auth.token)
}
