<template>
  <div class="container mt-4">
    <HeaderBar />

    <EmployeeForm 
      :selectedEmployee="selectedEmployee" 
      @refresh="fetchEmployees" 
    />

    <div class="row my-3 justify-content-center text-center">
      <StatsCard title="Total Employees" :value="employees.length" />
      <StatsCard title="Total Payroll" :value="totalPayroll" />
      <StatsCard title="Departments" :value="departmentsWithCounts" />
    </div>

    <EmployeeTable 
      :employees="employees" 
      @edit="editEmployee" 
      @refresh="fetchEmployees" 
    />
  </div>
</template>

<script>
import HeaderBar from './components/HeaderBar.vue'
import EmployeeForm from './components/EmployeeForm.vue'
import EmployeeTable from './components/EmployeeTable.vue'
import StatsCard from './components/StatsCard.vue'
import api from './services/api'

export default {
  components: { HeaderBar, EmployeeForm, EmployeeTable, StatsCard },
  data() {
    return {
      employees: [],
      selectedEmployee: null
    }
  },
  computed: {
    totalPayroll() {
      return this.employees.reduce((sum, e) => sum + Number(e.salary), 0);
    },
    departmentsWithCounts() {
      const counts = {};
      this.employees.forEach(e => {
        counts[e.department] = (counts[e.department] || 0) + 1;
      });
      return Object.entries(counts).map(([dept, count]) => `${dept}: ${count}`);
    }
  },
  methods: {
    async fetchEmployees() {
      const res = await api.getEmployees();
      this.employees = res.data;
      this.selectedEmployee = null;
    },
    editEmployee(emp) {
      this.selectedEmployee = emp;
    }
  },
  mounted() {
    this.fetchEmployees();
  }
}
</script>

<style>
body {
  background-color: #f0f4f8; /* soft gray-blue */
}
</style>
