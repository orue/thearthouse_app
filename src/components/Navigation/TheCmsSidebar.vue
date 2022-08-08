<template>
  <section class="app-sidebar">
    <nav id="sidebar" class="sidebar sidebar-offcanvas">
      <ul class="nav">
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms">
            <i class="ti-home menu-icon text-primary" />
            <span class="menu-title">Dashboard</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/artists/">
            <i class="ti-user menu-icon text-primary" />
            <span class="menu-title">Artists</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/artworks/">
            <i class="ti-image menu-icon text-primary" />
            <span class="menu-title">Artworks</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/orders/">
            <i class="ti-shopping-cart menu-icon text-primary" />
            <span class="menu-title">Orders</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/auctions/">
            <i class="ti-hand-stop menu-icon text-primary" />
            <span class="menu-title">Auctions</span>
          </nuxt-link>
        </li>

        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/exhibitions/">
            <i class="ti-gallery menu-icon text-primary" />
            <span class="menu-title">Exhibitions</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/press/">
            <i class="ti-announcement menu-icon text-primary" />
            <span class="menu-title">Press</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/followers/">
            <i class="ti-announcement menu-icon text-primary" />
            <span class="menu-title">Followers</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/seo/">
            <i class="ti-target menu-icon text-primary" />
            <span class="menu-title">SEO</span>
          </nuxt-link>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="https://analytics.google.com/" target="_blank">
            <i class="ti-bar-chart menu-icon text-primary" />
            <span class="menu-title">Google Analytics</span>
          </a>
        </li>
        <li class="nav-item">
          <nuxt-link class="nav-link" to="/cms/settings/">
            <i class="ti-settings menu-icon text-primary" />
            <span class="menu-title">Settings</span>
          </nuxt-link>
        </li>
      </ul>
    </nav>
  </section>
</template>

<script>
export default {
  name: "CmsSidebar",
}
</script>
