export const state = () => ({
  artists: [],
  artist: {},
  emails: [],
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
    await this.$axios.get(`/artists/${params.artist_slug}`).then((res) => {
      let artist = res.data
      commit("setArtist", artist)
    })
  },

  async fetchEmails({ commit, state }) {
    await this.$axios.get("/artists/emails").then((res) => {
      commit("setEmails", res.data)
    })
  },

  addArtist({ commit }, artist) {
    return this.$axios
      .post("/artists", artist)
      .then((res) => {
        commit("addArtist", { ...artist, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editArtist({ commit, state }, artist) {
    artist.behindTheScenes.images = artist.btsImages
    debugger
    return this.$axios.patch(`/artists/${artist.slug}`, artist).then((res) => {
      commit("setArtist", artist)
      return state.artist
    })
  },

  deleteArtist({ commit }, artist) {
    return this.$axios.delete(`/artists/${artist.slug}`).catch((err) => {
      console.log(err)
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

  setEmails(state, emails) {
    state.emails = emails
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
  artistNames(state) {
    return state.artists.map((artist) => {
      return { name: artist.name, value: artist.slug }
    })
  },
}
