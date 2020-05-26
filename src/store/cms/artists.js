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
    await this.$axios.get(`/artists/${params.artist_id}`).then((res) => {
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
    console.log(artist)
    return this.$axios
      .post("/artists", artist)
      .then((res) => {
        commit("addArtist", { ...artist, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editArtist({ commit, state }, artist) {
    return this.$axios.patch(`/artists/${artist.id}`, artist).then((res) => {
      commit("setArtist", artist)
      return state.artist
    })
  },

  deleteArtist({ commit }, artist) {
    console.log("deleteArtist")
    return this.$axios
      .delete(`/artists/${artist.id}`)
      .then((res) => {
        console.log(res.status)
      })
      .catch((err) => {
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
      return { name: artist.name, value: artist.id }
    })
  },
}
