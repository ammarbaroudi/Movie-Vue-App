<template>
  <header class="navbar">
    <div class="container navbar-content">
      <RouterLink class="brand" to="/">Movie App</RouterLink>

      <nav class="nav-links">
        <RouterLink to="/">Home</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid rgba(148, 163, 184, 0.15);
  background: rgba(2, 6, 23, 0.82);
  backdrop-filter: blur(12px);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 72px;
}

.brand {
  color: #f8fafc;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-links a {
  color: #cbd5e1;
  font-weight: 600;
}

.nav-links a.router-link-exact-active {
  color: #f97316;
}
</style>
