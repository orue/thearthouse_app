<template>
  <section class="app-sidebar">
    <nav id="sidebar" class="sidebar sidebar-offcanvas">
      <ul class="nav">
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms">
            <i class="ti-home menu-icon"></i>
            <span class="menu-title">Dashboard</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/artists/">
            <i class="ti-settings menu-icon"></i>
            <span class="menu-title">Artists</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/artworks/">
            <i class="ti-export menu-icon"></i>
            <span class="menu-title">Artworks</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/orders/">
            <i class="ti-bell menu-icon"></i>
            <span class="menu-title">Orders</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/auctions/">
            <i class="ti-bell menu-icon"></i>
            <span class="menu-title">Auctions</span>
          </nuxt-link>
        </li>

        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/exhibitions/">
            <i class="ti-eraser menu-icon"></i>
            <span class="menu-title">Exhibitions</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/press/">
            <i class="ti-eraser menu-icon"></i>
            <span class="menu-title">Press</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/settings/">
            <i class="ti-pencil-alt2 menu-icon"></i>
            <span class="menu-title">Settings</span>
          </nuxt-link>
        </li>
      </ul>
    </nav>
  </section>
</template>

<script>
export default {
  name: 'CmsSidebar'
}
</script>
