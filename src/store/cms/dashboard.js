export const state = () => ({
  metrics: {},
  orders: [],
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
      .get("/orders")
      .then((res) => {
        const orders = res.data
        commit("setOrders", orders)
        return state.orders
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setMetrics(state, metrics) {
    state.metrics = metrics
  },
  setOrders(state, orders) {
    state.orders = orders
  },
}

export const getters = {
  metrics(state) {
    return state.metrics
  },
  orders(state) {
    return state.orders
  },
}
