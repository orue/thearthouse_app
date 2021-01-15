export const state = () => ({
  metrics: {},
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
  async fetchOrderById({ commit, state }, { orderId }) {
    await this.$axios
      .get(`/orders/${orderId}`)
      .then((res) => {
        const order = res.data
        commit("setOrder", order)
        return state.order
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
      .filter((order) => {
        return order.dateCompleted !== undefined
      })
      .sort((a, b) => {
        return a.dateCompleted <= b.dateCompleted ? 1 : -1
      })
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
    return state.orders
  },
  order(state) {
    return state.order
  },
}
