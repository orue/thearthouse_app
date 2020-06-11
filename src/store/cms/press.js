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
    // thumbUrl gets updated as soon as it gets created, via createThumbnail action
    if (editedPressItem.thumbUrl) {
      delete editedPressItem.thumbUrl
    }
    return this.$axios.patch(`/press/${editedPressItem.id}`, editedPressItem).then((res) => {
      commit("setPressItem", editedPressItem)
      return state.pressItem
    })
  },
  deletePressItem({ commit }, deletePressItem) {
    return this.$axios.$delete(`/press/${deletePressItem.id}`)
  },
  async createThumbnail({ commit, state }, imageUrl) {
    const requestData = {
      imageUrl,
      height: 120,
      width: 120,
    }
    return this.$axios.post("/images/resize", requestData).then((res) => {
      const thumbUrl = res.data.imageUrl
      this.$axios
        .$patch(`/press/${state.pressItem.id}`, { thumbUrl })
        .then((res) => {
          console.log("editedPressItem.thumbUrl patched")
        })
        .catch((err) => {
          console.log("editedPressItem.thumbUrl failed")
          console.log(err)
        })

      commit("setThumbUrl", thumbUrl)
      return thumbUrl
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

  addPressItem(state, pressItem) {
    state.items.push(pressItem)
  },

  setThumbUrl(state, thumbUrl) {
    state.pressItem.thumbUrl = thumbUrl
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
