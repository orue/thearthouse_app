import merge from "lodash.merge"
import assign from "lodash.assign"

export const state = () => ({
  list: [],
  pressItem: {},
  paginations: {
    count: 0,
    pageCount: 0,
    pageSize: 2,
    pagaNum: 1,
  },
})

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
    assign(state.pressItem, form)
  },
  setpressItems(state, form) {
    state.pressItem = form
  },
}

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
        let pressItem = res.data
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
    let pressItem = { title: params.title, body: params.body }

    return this.$axios.post(`/press/`, params)
  },
  update({ commit }, pressItem) {
    return this.$axios.patch(`/press/${pressItem.id}`, pressItem)
  },
  delete({ commit }, params) {
    return this.$axios.delete(`/press/${params.id}`)
  },
}
