<template>
  <table class="table table-striped">
    <thead>
      <tr>
        <th>ID</th><th>Name</th><th>Designation</th><th>Department</th><th>Salary</th><th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="emp in employees" :key="emp.id">
        <td>{{ emp.id }}</td>
        <td>{{ emp.name }}</td>
        <td>{{ emp.designation }}</td>
        <td>{{ emp.department }}</td>
        <td>{{ emp.salary }}</td>
        <td>
          <button class="btn btn-sm btn-warning" @click="$emit('edit', emp)">Edit</button>
          <button class="btn btn-sm btn-danger" @click="deleteEmp(emp.id)">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import api from '../services/api';

export default {
  props: ['employees'],
  methods: {
    async deleteEmp(id) {
      await api.deleteEmployee(id);
      this.$emit('refresh');
    }
  }
}
</script>
