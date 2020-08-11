export const state = () => ({
  artists: {},
  artworks: {},
  press: {},
  settings: {},
})

export const actions = {
  async fetchAll({ commit, state }) {
    return this.$axios
      .get("/resources")
      .then((res) => {
        const resources = res.data
        commit("setAll", resources)
      })
      .catch((error) => Promise.reject(error))
  },

  async addFrontPageImage({ commit, state }, imageUrl) {
    try {
      debugger
      const fileName = imageUrl.split("/").pop()
      const cmsThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 120,
        width: 120,
        overwrite: true,
      })
      const cmsThumbUrl = cmsThumbResizeResponse.data.imageUrl
      commit("addImage", { imageUrl, fileName, cmsThumbUrl })

      return { cmsThumbUrl }
    } catch (err) {
      console.log("addFrontPageImage failed")
      console.log(err)
    }
  },
}

export const mutations = {
  setAll(state, resources) {
    state.press = resources.press
    state.artworks = resources.artworks
    state.artists = resources.artists
    state.settings = resources.settings
  },
  addImage(state, image) {
    state.settings.frontPageImages.push(image)
  },
}

export const getters = {
  pressCategories(state) {
    return state.press.categories || []
  },
  gender(state) {
    return state.artists.gender || []
  },
  classification(state) {
    return state.artworks.classification || []
  },
  medium(state) {
    return state.artworks.medium || []
  },
  salesFlagOptions(state) {
    return state.artworks.salesFlagOptions || []
  },
  buyNowOptions(state) {
    return state.artworks.buyNowOptions || []
  },
  shippingTypes(state) {
    return state.artworks.shippingTypes || []
  },
  artworkCategories(state) {
    const categoryKeys = Object.keys(state.artworks.categories)
    let categories = []
    categoryKeys.forEach((categoryKey) => {
      const subList = state.artworks.categories[categoryKey]
      categories = categories.concat(subList)
    })
    return categories
  },
  frontPageImageUrls(state) {
    return state.settings.frontPageImages.map((i) => i.imageUrl)
  },
}
