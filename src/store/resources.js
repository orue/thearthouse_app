export const state = () => ({
  artists: {},
  artistOrder: [],
  artworks: {},
  press: {},
  settings: {},
  searchResults: [],
  searchString: "",
  pagination: { pageNum: 1 },
  selectedTile: {},
  redirects: {},
  admin: {},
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

  async addHomePageImage({ commit, state }, imageUrl) {
    try {
      const fileName = imageUrl.split("/").pop()
      const cmsThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 120,
        width: 120,
        overwrite: true,
      })
      const cmsThumbUrl = cmsThumbResizeResponse.data.imageUrl
      commit("addBannerImage", { imageUrl, fileName, cmsThumbUrl })

      return { cmsThumbUrl }
    } catch (err) {
      return Promise.reject(err)
    }
  },
  async selectHomePageTile({ commit, state }, tile) {
    commit("selectHomePageTile", tile)
  },

  async updateHomePageTileImage({ commit, state }, { fileName, imageUrl }) {
    try {
      const payload = { tile: state.selectedTile, imageUrl }
      await this.$axios.patch("resources/updateTileImage", payload)
    } catch (err) {
      return Promise.reject(err)
    }
  },

  async patchList({ state }, { pageName, listName, list }) {
    try {
      if (state[pageName][listName] === list) return false

      const url = `/resources/${pageName}/${listName}`
      await this.$axios.patch(url, list)
      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async fetchSearchResults({ commit }, keyword) {
    const sanitized = keyword.trim()
    const res = await this.$axios.get(`/dashboard/searchData/${sanitized}`, { sanitized })
    commit("setSearchResults", res.data)
    commit("setSearchString", sanitized)
  },
}

export const mutations = {
  setAll(state, resources) {
    state.admin = resources.admin
    state.press = resources.press
    state.artworks = resources.artworks
    state.artists = resources.artists
    state.settings = resources.settings
  },
  addBannerImage(state, image) {
    state.settings.homePage.bannerImages.push(image)
  },
  editText(state, { pageName, listName, oldText, newText }) {
    const list = state[pageName][listName]
    const item = list.find((i) => i.text === oldText)
    item.text = newText
  },
  setSearchResults(state, searchResults) {
    state.searchResults = searchResults
  },
  setSearchString(state, searchString) {
    state.searchString = searchString
  },
  selectHomePageTile(state, tile) {
    state.selectedTile = tile
  },
}

export const getters = {
  press(state) {
    return state.press
  },
  artworks(state) {
    return state.artworks
  },
  artists(state) {
    return state.artists
  },
  artistOrder(state) {
    return state.artists.artistOrder
  },
  pressCategories(state) {
    return state.press.categories.map((c) => c.text) || []
  },
  gender(state) {
    return state.artists.gender.map((g) => g.text) || []
  },
  classification(state) {
    return state.artworks.classification.map((c) => c.text) || []
  },
  medium(state) {
    return state.artworks.medium.map((m) => m.text) || []
  },
  salesFlagOptions(state) {
    return state.artworks.salesFlagOptions.map((o) => o.text) || []
  },
  buyNowOptions(state) {
    return state.artworks.buyNowOptions.map((o) => o.text) || []
  },
  shippingTypes(state) {
    return state.artworks.shippingTypes.map((t) => t.text) || []
  },
  artworkCategories(state) {
    return state.artworks.categories.map((c) => c.text)
  },
  homePageBannerImageUrls(state) {
    return state.settings.homePage.bannerImages.map((i) => i.imageUrl)
  },
  homePageTiles(state) {
    return state.settings.homePage.tiles
  },
  about(state) {
    return state.settings.about
  },
  submissionsText(state) {
    return state.settings.submissionsText
  },
  submissionAcceptedTemplate(state) {
    return state.settings.submissionAcceptedTemplate
  },
  submissionRejectedTemplate(state) {
    return state.settings.submissionRejectedTemplate
  },
  cookiePolicy(state) {
    return state.settings.cookiePolicy
  },
  termsOfUse(state) {
    return state.settings.termsOfUse
  },
  privacyPolicy(state) {
    return state.settings.privacyPolicy
  },
  returnPolicy(state) {
    return state.settings.returnPolicy
  },
  galleryContactInfo(state) {
    return state.settings.galleryContactInfo
  },
  seoKeywords(state) {
    return Object.keys(state.settings.seoData).map((id) => {
      return { hid: id, name: "keywords", content: state.settings.seoData[id] }
    })
  },
  disableSubmissionArtistChecks(state) {
    return state.admin.disableSubmissionArtistChecks
  },
}
