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

  addPressItem({ commit }, pressItem) {
    const createdPressItem = {
      ...pressItem,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/press`, createdPressItem)
      .then((res) => {
        commit("addPressItem", { ...createdPressItem, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editPressItem({ commit, state }, editedPressItem) {
    return this.$axios.patch(`/press/${editedPressItem.id}`, editedPressItem).then((res) => {
      let editedPressItem = res.data
      commit("setPressItem", editedPressItem)
      return state.pressItem
    })
  },
  // TODO: delete press item
  deletePressItem({ commit }, deletePressItem) {
    return this.$axios.$delete(`/press/${deletePressItem.id}`)
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPressItem(state, pressItem) {
    state.pressItem = pressItem
  },

  addPressItemt(state, pressItem) {
    state.items.push(pressItem)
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
