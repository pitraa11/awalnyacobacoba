<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="title">Welcome Back 👋</h1>
      <p class="subtitle">Masuk ke akunmu untuk melanjutkan</p>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <input v-model="email" type="email" placeholder="Email" required />
        </div>
        <div class="input-group">
          <input
            v-model="password"
            type="password"
            placeholder="Password"
            required
          />
        </div>
        <button type="submit" class="btn-login">Masuk</button>
      </form>

      <p v-if="message" class="msg">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { api } from "../services/api";

const email = ref("");
const password = ref("");
const message = ref("");

const handleLogin = async () => {
  try {
    const res = await api.post("/auth/login", {
      email: email.value,
      password: password.value,
    });
    message.value = res.data.message;
  } catch (err) {
    message.value =
      err.response?.data?.message || "Terjadi kesalahan server 😥";
  }
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap");

* {
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

.login-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.3);
  padding: 40px;
  width: 350px;
  text-align: center;
  color: #fff;
}

.title {
  margin-bottom: 10px;
  font-size: 1.8rem;
  font-weight: 600;
}

.subtitle {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 25px;
}

.input-group {
  margin-bottom: 15px;
}

input {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  outline: none;
  font-size: 0.95rem;
  background: rgba(255, 255, 255, 0.9);
  color: #333;
}

.btn-login {
  width: 100%;
  background: #2575fc;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s ease;
}

.btn-login:hover {
  background: #1a5be7;
}

.msg {
  margin-top: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #ffeb3b;
}
</style>
