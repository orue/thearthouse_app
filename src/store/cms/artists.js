import Vue from "vue"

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

  editArtist({ commit, state }, editedArtist) {
    return this.$axios.patch(`/artists/${editedArtist.id}`, editedArtist).then((res) => {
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
    if (!state.artists) {
    }
    return state.artists.map((artist) => {
      return { name: artist.name, value: artist.id }
    })
  },
}
