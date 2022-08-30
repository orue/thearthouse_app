export const state = () => ({
  items: [],
  pressItem: {},
  pagination: {
    pageNum: 1,
  },
})

export const actions = {
  async fetchPress({ commit, state }) {
    await this.$axios
      .get(`/press/all`)
      .then((res) => {
        const pressItems = res.data.pressItems
        commit("setPressItems", pressItems)
        return state.items
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchPressItemBySlug({ commit }, params) {
    await this.$axios.get(`/press/${params.slug}`).then((res) => {
      let pressItem = res.data
      commit("setPressItem", pressItem)
    })
  },

  async addPressItem({ commit }, pressItem) {
    const createdPressItem = {
      ...pressItem,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/press`, createdPressItem)
      .then((res) => {
        const newPressItem = { ...createdPressItem, id: res.data.id }
        commit("addPressItem", newPressItem)
        commit("setPressItem", newPressItem)
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  editPressItem({ commit, state }, editedPressItem) {
    return this.$axios.patch(`/press/${editedPressItem.id}`, editedPressItem).then((res) => {
      commit("setPressItem", { ...editedPressItem })
      return state.editedPressItem
    })
  },
  async deletePressItem({ commit }, deletedPressItem) {
    await this.$axios.$delete(`/press/${deletedPressItem.id}`)
    commit("removePressItem", deletedPressItem)
  },
  async addImage({ commit, state }, imageUrl) {
    const res = await this.$axios.$patch(`/press/${state.pressItem.id}/images`, { imageUrl })
    const image = res.image
    commit("addImage", image)
    return image
  },
  async createThumbnails({ commit, state }, { imageUrl }) {
    try {
      const thumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 90,
        width: 120,
        overwrite: true,
      })
      const thumbUrl = thumbResizeResponse.data.imageUrl

      const featureResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 600,
        width: 800,
        overwrite: true,
      })
      const featureImageUrl = featureResizeResponse.data.imageUrl

      const editPayload = { thumbUrl, featureImageUrl, imageUrl }
      await this.$axios.$patch(`/press/${state.pressItem.id}`, editPayload)
      commit("setImageUrls", editPayload)
      return editPayload
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPressItem(state, pressItem) {
    state.pressItem = pressItem
  },

  setImageUrls(state, payload) {
    state.pressItem.featureImageUrl = payload.featureImageUrl
    state.pressItem.thumbUrl = payload.thumbUrl
    state.pressItem.imageUrl = payload.imageUrl
  },

  addPressItem(state, pressItem) {
    state.items.push(pressItem)
  },

  removePressItem(state, pressItem) {
    state.items = state.items.filter((i) => i.id !== pressItem.id)
  },

  setPageNum(state, newPage) {
    state.pagination.pageNum = newPage
  },
  addImage(state, image) {
    if (state.pressItem.featureImages == undefined) {
      state.pressItem.featureImages = []
      if (state.pressItem.featureImageUrl) {
        // todo: make thumbnails if needed
        state.pressItem.featureImages.push({ imageUrl: state.pressItem.featureImageUrl })
      }
    }
    state.pressItem.featureImages.push(image)
  },
}

export const getters = {
  getAllPressItems(state) {
    return state.items
  },
  getPressItemBySlug(state) {
    return state.pressItem
  },
  getCurrentPage(state) {
    return state.pagination.pageNum
  },
  featureImages(state) {
    if (state.pressItem.featureImages) return state.pressItem.featureImages
    if (state.pressItem.featureImageUrl) return [{ imageUrl: state.pressItem.featureImageUrl }]
    return []
  },
  featureImageUrls(state, getters) {
    return getters.featureImages.map((fi) => fi.imageUrl)
  },
}
