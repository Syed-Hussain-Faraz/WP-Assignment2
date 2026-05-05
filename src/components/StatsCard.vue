<template>
  <div class="col-md-4 mb-3 d-flex justify-content-center">
    <div class="card text-center shadow-sm w-100">
      <div class="card-body">
        <h6 class="card-title fw-bold">{{ title }}</h6>
        <div v-if="Array.isArray(value)">
          <ul class="list-unstyled mb-0 fw-bold">
            <li v-for="(v, i) in value" :key="i">{{ v }}</li>
          </ul>
        </div>
        <h4 v-else class="card-text fw-bold">{{ value }}</h4>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: String,
    value: [String, Number, Array]
  }
}
</script>

<style scoped>
.card-title {
  color: #0d6efd; /* Bootstrap primary */
}
</style>
