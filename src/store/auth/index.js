import actions from "./actions"
import getters from "./getters"
import mutations from "./mutations"

const defaultState = {
  authUser: null,
  contentModerator: false,
  admin: false,
}

// if in browser, use pre-fetched state injected by SSR
const inBrowser = typeof window !== "undefined"
const state = inBrowser && window.__INITIAL_STATE__ ? window.__INITIAL_STATE__.page : defaultState

export default { namespaced: true, state, actions, getters, mutations }
