import Vue from "vue"

export const state = () => ({
  items: [],
  pressItem: {},
})

export const actions = {
  async fetchPress({ commit, state }) {
    await this.$axios
      .get(`/press`)
      .then((res) => {
        const pressItems = res.data.pressItems
        commit("setPressItems", pressItems)
        return state.items
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchPressItemById({ commit }, params) {
    await this.$axios.get(`/press/${params.pressItem_id}`).then((res) => {
      let pressItem = res.data
      commit("setPressItem", pressItem)
    })
  },

  async editPressItem({ commit, state }, { params, data }) {
    await this.$axios.put(`/press/${params.pressItem_id}`, data).then((res) => {
      let editedPressItem = res.data
      commit("setPressItem", editedPressItem)
    })
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPressItem(state, pressItem) {
    state.pressItem = pressItem
  },
}

export const getters = {
  getAllPressItems(state) {
    return state.items
  },
  getPressItemById(state) {
    return state.pressItem
  },
}
