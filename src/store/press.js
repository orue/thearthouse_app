import merge from "lodash.merge"
import assign from "lodash.assign"

export const state = () => ({
  list: [],
  pressItem: {},
})

export const getters = {
  getAll() {
    return state.list
  },
}

export const actions = {
  async getAll({ commit }) {
    await this.$axios.get(`/press/`).then((res) => {
      if (res.status === 200) {
        commit("set", res.data)
      }
    })
  },
  async show({ commit }, params) {
    await this.$axios.get(`/press/${params.pressItem_id}`).then((res) => {
      if (res.status === 200) {
        commit("mergePressItems", res.data)
      }
    })
  },
  async set({ commit }, pressItems) {
    await commit("set", pressItems)
  },
  async form({ commit }, form) {
    await commit("mergePressItems", form)
  },
  async add({ commit }, pressItem) {
    await commit("add", pressItem)
  },
  create({ commit }, params) {
    console.log(params)
    console.log(params.title)
    let pressItem = { title: params.title, body: params.body }

    return this.$axios.post(`/press/`, params)
  },
  update({ commit }, pressItem) {
    console.log(pressItem)
    console.log(pressItem.title)
    return this.$axios.patch(`/press/${pressItem.id}`, pressItem)
  },
  delete({ commit }, params) {
    return this.$axios.delete(`/press/${params.id}`)
  },
}

export const mutations = {
  set(state, pressItem) {
    state.list = pressItem
  },
  add(state, value) {
    merge(state.list, value)
  },
  remove(state, { pressItem }) {
    state.list.filter((n) => pressItem.id !== n.id)
  },

  mergePressItems(state, form) {
    console.log("mergePressItems")
    console.log(state)
    assign(state.pressItem, form)
    console.log(state.pressItem)
  },
  setpressItems(state, form) {
    state.pressItem = form
  },
}
