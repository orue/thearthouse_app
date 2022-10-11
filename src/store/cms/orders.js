export const state = () => ({
  metrics: {},
  followers: [],
  orders: [],
  order: {},
})

export const actions = {
  async fetchMetrics({ commit, state }) {
    await this.$axios
      .get("/dashboard/metrics")
      .then((res) => {
        const artists = res.data
        commit("setMetrics", artists)
        return state.metrics
      })
      .catch((error) => Promise.reject(error))
  },
  async fetchOrders({ commit, state }) {
    await this.$axios
      .get("/cms/orders")
      .then((res) => {
        const orders = res.data
        commit("setOrders", orders)
        return state.orders
      })
      .catch((error) => Promise.reject(error))
  },
  async fetchFollowers({ commit, state }) {
    await this.$axios
      .get("/dashboard/followers")
      .then((res) => {
        const followers = res.data
        commit("setFollowers", followers)
        return state.followers
      })
      .catch((error) => Promise.reject(error))
  },
  async fetchOrderById({ commit, state }, { orderId }) {
    await this.$axios
      .get(`/cms/orders/${orderId}`)
      .then((res) => {
        const order = res.data
        commit("setOrder", order)
        return state.order
      })
      .catch((error) => Promise.reject(error))
  },
  async patchOrder({ commit, state }, order) {
    return this.$axios.patch(`/cms/orders/${order.id}`, order).then((res) => {
      commit("setOrder", { ...order })
      return state.order
    })
  },
  async sendOrderStatusEmail({ commit, state }, orderId) {
    await this.$axios.post(`/cms/orders/${orderId}/sendEmail`)
  },
}

export const mutations = {
  setMetrics(state, metrics) {
    state.metrics = metrics
  },
  setOrders(state, orders) {
    state.orders = orders
      .filter((order) => {
        return order.dateCompleted !== undefined
      })
      .sort((a, b) => {
        return a.dateCompleted <= b.dateCompleted ? 1 : -1
      })
  },
  setFollowers(state, followers) {
    state.followers = followers
  },
  setOrder(state, order) {
    state.order = order
  },
}

export const getters = {
  metrics(state) {
    return state.metrics
  },
  orders(state) {
    return state.orders.map((o) => {
      return { ...o, emailSent: o.dateEmailed !== undefined ? "yes" : "no" }
    })
  },
  followers(state) {
    return state.followers
  },
  artistFollowers(state) {
    return state.followers.artistFollowers
  },
  savedArtworks(state) {
    return state.followers.savedArtworks
  },
  order(state) {
    return state.order
  },
}
