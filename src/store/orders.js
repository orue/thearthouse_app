export const state = () => ({
  order: {},
})

export const actions = {
  async fetchOrder({ commit, state }, orderId) {
    if (state.user === {} || state.user === undefined) return Promise.reject("no state.user")

    try {
      const order = await this.$axios.get(`/orders/${orderId}`)
      commit("setOrder", order.data)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async order({ commit, state }, { artwork }) {
    try {
      const url = `/artists/${artwork.artist.slug}/artworks/${artwork.id}/order`
      const payload = { shippingMethod: "domesticShipping" }
      const orderResponse = await this.$axios.post(url, payload)
      const order = orderResponse.data
      commit("setOrder", order)
      return order
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async completeOrder({ commit }, { stripeResult, order }) {
    try {
      const artwork = order.artwork
      const url = `/artists/${artwork.artistSlug}/artworks/${artwork.id}/completeOrder`
      const payload = { order, stripeResult }
      const orderResponse = await this.$axios.post(url, payload)
      const completedOrder = orderResponse.data
      commit("setOrder", completedOrder)
      return completedOrder
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async fetchCompletedOrder({ commit, state }) {
    try {
      const order = require("./testCompletedOrder.json")
      commit("setOrder", order)
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setOrder(state, order) {
    state.order = order
  },
}

export const getters = {
  order(state) {
    return state.order
  },
}
