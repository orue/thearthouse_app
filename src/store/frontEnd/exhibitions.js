import Vue from "vue"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
})

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    const params = {
      ...filter,
    }

    await this.$axios
      .get("/exhibitions", { params: params })
      .then((res) => {
        const exhibitions = res.data
        commit("setExhibitions", exhibitions)

        return state.exhibitions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchExhibitionBySlug({ commit }, slug) {
    await this.$axios
      .get(`/exhibitions/${slug}`)
      .then((res) => {
        const exhibition = res.data
        commit("setExhibition", exhibition)
        return state.exhibition
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setExhibitions(state, exhibitions) {
    state.exhibitions = exhibitions
  },

  setExhibition(state, exhibition) {
    state.exhibition = exhibition
  },
}

export const getters = {
  forSaleArtworks(state) {
    return state.exhibition.artworks.filter((a) => {
      return a.salesFlag === "For Sale"
    })
  },
  notForSaleArtworks(state) {
    return state.exhibition.artworks.filter((a) => {
      return a.salesFlag !== "For Sale"
    })
  },
}
