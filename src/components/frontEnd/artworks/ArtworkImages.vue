<template>
  <client-only>
    <div class="col-lg-6 col-md-6">
      <div class="products-page-gallery">
        <div class="product-page-gallery-main">
          <vueper-slides :bullets="false">
            <vueper-slide v-for="img in artwork.images" :key="img.fileNme" :image="img.imageUrl" />
          </vueper-slides>
        </div>
      </div>
    </div>
  </client-only>
</template>
