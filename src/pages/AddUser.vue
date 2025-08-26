<script setup>
import { ref } from "vue"
import { neon } from "@neondatabase/serverless"

const form = ref({
  name: "",
  phone: "",
  image: null,
  imagePreview: null
})

// ⚠️ Use your Neon connection string (safe only for testing!)
const sql = neon("postgresql://neondb_owner:npg_e7d9RJbOlpEj@ep-frosty-darkness-a8ab771i-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require")

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    form.value.image = file
    form.value.imagePreview = URL.createObjectURL(file)
  }
}

const handleSubmit = async () => {
  try {
    let imageBase64 = null

    if (form.value.image) {
      imageBase64 = await toBase64(form.value.image)
    }

    await sql`
      INSERT INTO accountuser (name, phone, image_base64)
      VALUES (${form.value.name}, ${form.value.phone}, ${imageBase64})
    `

    alert("User saved successfully!")
    form.value = { name: "", phone: "", image: null, imagePreview: null }
  } catch (err) {
    console.error("Error:", err)
    alert("Failed to save user")
  }
}

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (err) => reject(err)
  })
</script>

<template>
  <div class="add-user-page">
    <div class="form-card">
      <h2>Add New User</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name">Name</label>
          <input v-model="form.name" id="name" type="text" required />
        </div>

        <div class="form-group">
          <label for="phone">Phone Number</label>
          <input v-model="form.phone" id="phone" type="tel" required />
        </div>

        <div class="form-group image-upload">
          <label>Upload Image / Take Photo</label>
          <div class="upload-options">
            <input
              type="file"
              accept="image/*"
              @change="onFileChange"
            />
            <input
              type="file"
              accept="image/*"
              capture="environment"
              @change="onFileChange"
            />
          </div>
          <img v-if="form.imagePreview" :src="form.imagePreview" class="preview" />
        </div>

        <button type="submit" class="submit-btn">Save User</button>
      </form>
    </div>
  </div>
</template>
<style scoped>
.add-user-page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f5f7fa;
}

.form-card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  width: 400px;
  text-align: center;
}

h2 {
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 18px;
  text-align: left;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
  color: #444;
}

input[type="text"],
input[type="tel"],
input[type="file"] {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
}

.upload-options {
  display: flex;
  gap: 10px;
}

.preview {
  margin-top: 12px;
  max-width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.submit-btn:hover {
  background: #4338ca;
}
</style>