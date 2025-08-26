<template>
<div>
  <div v-if="!selectedUser.id" class="users-page">
    <div class="title">All Users</div>

    <div class="users-grid" style="margin-top:1rem">
      <div 
        v-for="user in users" 
        :key="user.id" 
        class="user-card"
        @click="selectUser(user)"
      >
        <img 
          :src="user.image_base64 || defaultImage" 
          alt="User" 
          class="user-image" 
        />
        <div class="user-info">
          <p class="user-name">{{ user.name }}</p>
          <p class="user-phone">{{ user.phone}}</p>
        </div>
      </div>
    </div>
  </div>
  <Expenses v-else :user="selectedUser"/> </div>
</template>

<script>
import sql from "../db";
import Expenses from "./ExpensesTable.vue";
export default {
  name: "UsersPage",
  components:{
    Expenses,
  },
  data() {
    return {
      users: [],
      defaultImage: "https://i.pravatar.cc/50",
      selectedUser:{}
    };
  },
  async created() {
    try {
      const result = await sql`SELECT id, name, phone, image_base64 FROM accountUser`;
      this.users = result;
      console.log(this.users,'user Data')
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  },
  methods:{
    selectUser(data){
      this.selectedUser=data
      console.log('selectedUser',data)
    }
  },
};
</script>

<style scoped>
.users-page {
  height: calc(100vh - 96px);
  border-radius: 1rem;
  padding: 1rem;
  max-height: calc(100vh - 128px);
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 20px;
  color: #1e1e66;
  position: relative;
}

.title::after {
  content: "";
  display: block;
  height: 2px;
  background-color: #1e1e66;
  margin-top: 15px; /* pushes border after margin */
}


.users-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 15px;
  overflow-y: auto;
  padding-right: 6px; /* avoid scroll bar overlapping */
  padding-top:1rem;
}

/* Card style */
.user-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  cursor: pointer;border:2px solid #1e1e66;
}

/* Hover effect */
.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.25);
}

.user-image {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ddd;
}

.user-info {
  margin-left: 12px;
}

.user-name {
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 4px;
}

.user-phone {
  font-size: 14px;
  color: #666;
}

</style>
