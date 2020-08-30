<template>
  <!-- Start Category Boxes Area -->
  <section class="category-boxes-area pt-60">
    <div class="container">
      <b-card-group deck>
        <b-card
          overlay
          img-src="../../assets/images/home1.jpg"
          alt="image"
          height="278px"
          img-alt="exhibitions"
          text-variant="white"
          title="CURRENT EXHIBITIONS"
        />
        <b-card
          overlay
          img-src="../../assets/images/home2.jpg"
          alt="image"
          height="278px"
          img-alt="exhibitions"
          text-variant="white"
          title="ARTISTS"
        />
        <b-card
          overlay
          img-src="../../assets/images/home3.jpg"
          alt="image"
          height="278px"
          img-alt="exhibitions"
          text-variant="white"
          title="RECENT PRESS"
        />
        <b-card
          overlay
          img-src="../../assets/images/home3.jpg"
          alt="image"
          height="278px"
          img-alt="exhibitions"
          text-variant="white"
          title="AUCTIONS"
        />
      </b-card-group>
    </div>
  </section>
  <!-- End Category Boxes Area -->
</template>

<style lang="scss" scoped>
.container {
  padding: 35px 0 55px 0;
}
.card .card-title {
  color: var(--primary);
  background: #222;
  margin-bottom: 1.2rem;
  text-transform: capitalize;
  font-size: 0.875rem;
  font-weight: 500;
  padding-top: 7px;
  padding-right: 20px;
  padding-bottom: 7px;
  padding-left: 20px;
  position: absolute;
  left: 0;
  top: 120px;
}
</style>
