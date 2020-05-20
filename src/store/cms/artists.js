import Vue from "vue"

export const state = () => ({
  artists: [],
  artist: {},
})

export const actions = {
  async fetchArtists({ commit, state }) {
    await this.$axios
      .get("/artists")
      .then((res) => {
        const artists = res.data
        commit("setArtists", artists)
        return state.artists
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistById({ commit }, params) {
    await this.$axios.get(`/artists/${params.artist_id}`).then((res) => {
      let artist = res.data
      commit("setArtist", artist)
    })
  },

  addArtist({ commit }, artist) {
    return this.$axios
      .post(`/artists`, artist)
      .then((res) => {
        commit("addArtist", { ...artist, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editArtist({ commit, state }, editedArtist) {
    return this.$axios.patch(`/artist/${editedArtist.id}`, editedArtist).then((res) => {
      let editedArtist = res.data
      commit("setArtist", editedArtist)
      return state.artist
    })
  },
}

export const mutations = {
  setArtists(state, artists) {
    state.artists = artists
  },

  setArtist(state, artist) {
    state.artist = artist
  },

  addArtist(state, artist) {
    state.artists.push(artist)
  },
}

export const getters = {
  getAllArtists(state) {
    return state.artists
  },
  getArtistById(state) {
    return state.artist
  },
}
