<template>
  <div class="card p-3">
    <h5>{{ isEdit ? 'Update Employee' : 'Add Employee' }}</h5>
    <form @submit.prevent="handleSubmit">
      <input v-model="employee.name" placeholder="Name" class="form-control mb-2"/>
      <input v-model="employee.designation" placeholder="Designation" class="form-control mb-2"/>
      <input v-model="employee.department" placeholder="Department" class="form-control mb-2"/>
      <input v-model="employee.salary" placeholder="Salary" type="number" class="form-control mb-2"/>
      <button class="btn btn-primary">{{ isEdit ? 'Update' : 'Add' }}</button>
    </form>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  props: ['selectedEmployee'],
  data() {
    return {
      employee: this.selectedEmployee || {},
      isEdit: !!this.selectedEmployee
    }
  },
    methods: {
    async handleSubmit() {
      if (this.isEdit) {
        await api.updateEmployee(this.employee.id, this.employee);
      } else {
        await api.addEmployee(this.employee);
      }
      this.$emit('refresh');
      this.employee = {}; // clear form after submit
    }
  }
}
</script>
