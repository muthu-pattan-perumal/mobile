<template>
  <div class="expenses-card">
    <h2 class="title">Expenses for {{ user.name }}</h2>

    <!-- Add Entry -->
    <div class="add-entry">
      <input
        v-model="newType"
        placeholder="Expense Type"
        class="input"
      />
      <input
        v-model.number="newAmount"
        type="number"
        placeholder="Amount"
        class="input"
      />
      <button @click="addEntry" class="btn">Add Entry</button>
       <button @click="sendSMS">Send SMS</button>
    </div>

    <!-- Expenses Table -->
    <table class="expenses-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Edit</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="entry in entries" :key="entry.id">
          <td>{{ entry.date }}</td>
          <td>{{ entry.time }}</td>
          <td>
            <input
              v-if="editId === entry.id"
              v-model="entry.type"
              class="input"
            />
            <span v-else>{{ entry.type }}</span>
          </td>
          <td>
            <input
              v-if="editId === entry.id"
              v-model.number="entry.amount"
              type="number"
              class="input"
            />
            <span v-else>{{ entry.amount }}</span>
          </td>
          <td>
            <button v-if="editId === entry.id" @click="saveEdit(entry)">Save</button>
            <button v-else @click="editId = entry.id">Edit</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import sql from "../db"; 
const props = defineProps({
  user: { type: Object, required: true }
});

const entries = ref([]);
const newType = ref("");
const newAmount = ref(null);
const editId = ref(null);

// Load entries from Neon
const loadEntries = async () => {
  const result = await sql`
    SELECT id, date, time, type, amount 
    FROM expenses 
    WHERE user_id = ${props.user.id}
    ORDER BY id DESC
  `;
  entries.value = result.map(r => ({
    id: r.id,
    date: r.date,
    time: r.time,
    type: r.type,
    amount: r.amount
  }));
};

// Add new expense
const addEntry = async () => {
  if (!newType.value || !newAmount.value) return;

  const now = new Date();
  const date = now.toISOString().slice(0, 10); // YYYY-MM-DD
  const time = now.toTimeString().slice(0, 5); // HH:mm
  const result = await sql`
    INSERT INTO expenses (user_id, date, time, type, amount)
    VALUES (${props.user.id}, ${date}, ${time}, ${newType.value}, ${newAmount.value})
    RETURNING id
  `;

  entries.value.unshift({
    id: result[0].id,
    date,
    time,
    type: newType.value,
    amount: newAmount.value
  });

  newType.value = "";
  newAmount.value = null;
};
const sendSMS=() =>{
      // This uses the cordova-sms-plugin
      if (window.SMS) {
        window.SMS.sendSMS(
          "9597707876", 
          "Hello from my Vue app!",
          () => alert("SMS sent successfully"),
          (err) => alert("Failed: " + err)
        );
      } else {
        alert("SMS plugin not available");
      }
    };
// Save edit
const saveEdit = async (entry) => {
  await sql`
    UPDATE expenses 
    SET type = ${entry.type}, amount = ${entry.amount}
    WHERE id = ${entry.id}
  `;
  editId.value = null;
};

onMounted(loadEntries);
</script>

<style scoped>
.expenses-card {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 12px;
  background: #fff;
}
.title {
  font-size: 20px;
  margin-bottom: 15px;
  color: #1e1e66;
  border-bottom: 2px solid #1e1e66;
  padding-bottom: 5px;
}
.add-entry {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}
.input {
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.btn {
  padding: 6px 12px;
  background: #1e1e66;
  color: white;
  border-radius: 6px;
}
.expenses-table {
  width: 100%;
  border-collapse: collapse;
}
.expenses-table th,
.expenses-table td {
  border: 1px solid #ccc;
  padding: 8px;
}
</style>
