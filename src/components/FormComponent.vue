<script setup>
  import { ref, reactive, computed, watch } from 'vue';
  import { AgGridVue } from "ag-grid-vue3";  // AG GRID VUE
  import "ag-grid-community/styles/ag-grid.css"; 
  import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
  ModuleRegistry.registerModules([AllCommunityModule]); // AG MODULES
  import "ag-grid-community/styles/ag-theme-alpine.css"; 
  import 'ag-grid-community/styles/ag-theme-quartz.css';
  import { Users, CirclePlus, UserRoundPlus, Lock, Phone } from 'lucide-vue-next'; // LUCIDA FONT AWESOME
  
  // Default Detas
  const isEditing = ref(false);
  const editIndex = ref(null);
  
  // Searching query
  const searchQuery = ref('');
  const filteredRows = ref([]);

  const user = reactive({
    name: '',
    surname: '',
    othername: '',
    email: '',
    username: '',
    password: '',
    phone: '',
    employdate: '2026-01-06',
   category: 'Choose one',
  });
  
  //TABLE ROWS
  const rowData = ref([
   { firstname: 'Samuel', 
   surname: 'olamilekan', 
   othername: 'joshua', 
   email: 'samuel@gmail.com', 
   username: 'samuelphu', 
   phone: '+234 803 992 1970', 
   employdate: '01/01/2026',
   category: 'Nurse Maralia Analyst' },
  ]);
  
  // TABLE COLS
  const colData = ref([
    { headerName: '#' },
    { headerName: 'First Name', },
    { headerName: 'Surname' },
    { headerName: 'Othername' },
    { headerName: 'Email' },
    { headerName: 'Username' },
    { headerName: 'Phone' },
    { headerName: 'Employ Date' },
    { headerName: 'Category' },
  ])
  
  // Searching Watchsz
  watch([searchQuery, rowData], ([newQuery, newRows]) => {
    const query = newQuery.toLowerCase().trim();
    if (!query) {
      filteredRows.value = [...newRows];
    } else {
      filteredRows.value = newRows.filter(row => 
        row.firstname.toLowerCase().includes(query) || 
        row.surname.toLowerCase().includes(query) ||
        row.category.toLowerCase().includes(query)
      );
    }
  }, { immediate: true, deep: true });

  // Submit or Update Data
  const handleSubmit = () => {
  const userData = {
    firstname: user.name,
    surname: user.surname,
    othername: user.othername,
    email: user.email,
    username: user.username,
    phone: user.phone,
    employdate: user.employdate,
    category: user.category
  };
   if(isEditing.value) {
    rowData.value[editIndex.value] = userData;
    isEditing.value = false;
    editIndex.value = null;
   } else {
     rowData.value.push(userData);
   }
  }
  
  // Clear All Data
  const handleClear = () => {
    rowData.value = '';
  }
  // Delete User
  const deleteUser = (index) => {
   rowData.value.splice(index, 1);
  }
  // Edit User
  const editUserInfo = (index) => {
   isEditing.value = true;
   editIndex.value  = index;
   const row = rowData.value[index];
   user.name = row.firstname;
   user.surname = row.surname;
   user.othername = row.othername;
   user.email = row.email;
   user.username = row.username;
   user.phone = row.phone;
   user.employdate  = row.employdate;
   user.category= row.category
    }
  
  //  Computation for  categories
  const categories = computed(() => [
   { type: 'Checkup Specialist' },
   { type: 'Malaria Specialist' },
   { type: 'Other' },
  ])

  </script>
<template>
  
  <!-- FORM HOLDER DIV ////// ======= -->
  <div class="p-8">
    <form @submit.prevent="handleSubmit" class="bg-white mx-auto max-w-[1000px] shadow-lg pb-10 rounded-lg overflow-hidden">
      <div class=" bg-gradient-to-r from-blue-600 to-green-600 om-0 px-4 py-8 text-white">
        <h2 class="text-4xl font-bold">Mega-Net HospitalPro</h2>
        <p class="text-white/80 mt-2">Make Your Health Business Easier.</p>
      </div>
      
      <div class="px-5 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-3 mt-5">
        
        <!-- First Name -->
        <div class="relative">
          <label class="font-semibold">First Name</label>
          <div class="relative">
            <input type="text" v-model="user.name" placeholder="your name" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <FontAwesomeIcon class="absolute top-1/2 -translate-y-1/2 text-black/60 text-[20px] left-2" :icon="['far','user']"/>
          </div>
       </div>
       
       <!-- Surname --> 
        <div class="relative">
          <label class="font-semibold">Surname</label>
          <div class="relative">
            <input type="text" v-model="user.surname" placeholder="your surname" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
             <Users  :size="23"   class="absolute top-1/2 -translate-y-1/2 left-2  opacity-60" 
/>          </div>
         </div>
         
         <!-- Other name -->
        <div class="relative">
          <label class="font-semibold">Other Name</label>
          <div class="relative">
            <input type="text" v-model="user.othername" placeholder="other name" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <CirclePlus  :size="23" class="absolute top-1/2 -translate-y-1/3 left-2 opacity-60"/>
           </div>
        </div>
        
        <!-- Email -->
        <div class="relative">
          <label class="font-semibold">Email Address</label>
          <div class="relative">
            <input type="email" v-model="user.email" placeholder="email@gmail.com" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <FontAwesomeIcon class="absolute top-1/2 -translate-y-1/4 text-black/60 text-[20px] left-2" :icon="['far','envelope']"/>
          </div>
        </div>
          
        <!-- Username -->
        <div class="relative">
          <label class="font-semibold">Username</label>
          <div class="relative">
            <input type="text" v-model="user.username" placeholder="your username" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <UserRoundPlus :size="23" class="absolute top-1/2 -translate-y-1/2 left-2 opacity-60"/>
         </div>
        </div>
        
        <!-- Password -->
        <div class="relative">
          <label class="font-semibold">Password</label>
          <div class="relative">
            <input type="password" v-model="user.password" placeholder="your password" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <Lock :size="23" class="absolute top-1/2 -translate-y-1/2 left-2 opacity-60"/>
        </div>
        </div>
        <!-- Phone Number -->
        <div class="relative">
          <label class="font-semibold">Phone No</label>
          <div class="relative">
            <input type="number" v-model="user.phone" placeholder="+234 8039 992 1970" class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <Phone :size="23" class="absolute top-1/2 -translate-y-1/2 left-2 opacity-60"/>
          </div>
        </div>
          
        <!-- Employment Date -->
        <div class="relative">
          <label class="font-semibold">Employment Date</label>
          <div class="relative">
            <input type="date" v-model="user.employdate"  class="mt-1.5 w-full px-9 py-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:border-black/40 focus:outline-0 ">
            <FontAwesomeIcon class="absolute top-1/2 -translate-y-1/2 text-black/60 text-[20px] left-2" :icon="['far','calendar']"/>
          </div>
        </div>
        
        <div class="relative md:col-span-2">
          <label class="font-semibold">Category</label>
          <select v-model="user.category" class="mt-1.5 w-full p-3 rounded-lg border border-1 border-black/50 focus:border-2 focus:outline-0">
            <option value="Choose one" disabled >Choose one</option>
            <option v-for="category in categories" :key="category.type">
              {{ category.type }}
            </option>
            </select>
        </div>
      <!-- SUBMIT FORM DATAS -->
      <button type="submit" class="w-full md:col-span-2 px-3 py-3 rounded-md bg-gradient-to-r from-blue-600 to-green-600 rounded-lg font-bold text-white mt-2" >
        {{ isEditing ? 'UPDATE USER' : 'SUBMIT' }}
      </button>
      </div>
     </form>
  </div>
  
  <!-- DATA FORUM -->
  <div class="mt-8 px-5 mx-auto max-w-[1400px]">
    <div class="bg-gray-200 p-3 rounded-t-lg border border-gray-300 gap-4">
      
      <div class="flex flex-wrap grid-cols-1 md:grid-cols-2 gap-3 justify-between w-full">
      <div>
        <!-- Input field for search -->
        <label class="font-bold">Search by name:</label>
        <input type="text" v-model="searchQuery" placeholder="search by name" class="mt-2 rounded-md p-3 bg-white border-0 focus:border-0 w-full">
      </div>
      <div class="flex flex-wrap gap-2">
        <!-- Clear All Btn -->
        <button @click="handleClear" class=" px-5 py-3 text-red-500 bg-white/70 ">
          Clear All
        </button>
      </div>
      </div>
      
      <!-- DATA TABLES-->
      <div class="mt-3 border border-gray-400 rounded-xl overflow-scroll min-h-[45vh] font-[roboto]">
        <table class="w-full border-seperate border-spacing-0 text-black rounded-xl">
          <thead>
            <tr class="text-center">
              <th v-for="label in colData" class="whitespace-nowrap px-3 py-2 border border-gray-300 border-t-0 border-r border-b-1">
                {{ label.headerName  }}
              </th>
            </tr>
          </thead>
          <tbody class="w-full ">
            <tr v-if="filteredRows.length > 0" v-for="(row, index) in filteredRows" class="w-full text-center border border-gray-400">
              <td class="p-3 border-b border-gray-400 border-r">{{ index + 1 }}</td>
              <td class="p-3 border-b border-gray-400 border-r">{{ row.firstname }}</td>
              <td class="p-3 border-b border-gray-400 border-r">{{ row.surname }}</td>
              <td class="p-3 border-b border-gray-400 border-r">{{ row.othername }}</td>
              <td class="p-3 border-b border-gray-400 border-r">{{ row.email }}</td>
              <td class="p-3 border-b border-gray-400 border-r">{{ row.username }}</td>
              <td class="p-3 border-b border-gray-400 border-r whitespace-nowrap">{{ row.phone }}</td>
              <td class="p-3 border-b border-gray-400 border-r whitespace-nowrap">{{ row.employdate }}</td>
              <td class="p-3 border-b border-gray-400 border-r whitespace-nowrap">{{ row.category }}</td>
              <td class="px-3 ">
                <button @click="editUserInfo(index)" class="bg-green-600 text-white px-3 py-2 text-sm rounded-md">
                  Edit
                </button>
              </td>
              <td class="px-3">
                <button @click="deleteUser(index)" class="bg-red-500 text-white px-3 py-2 text-sm rounded-md">
                  Delete
                </button>
              </td>
            </tr>
            
            <!-- If data length not greater than 0 -->
            <tr v-else>
              <td colspan="8" class="w-full text-center p-5">
               <h2 class="text-gray-500">No Record was found</h2>
              </td>
            </tr>
             </tbody>
        </table>
      </div>
      <!-- Action Buttons -->
      <div class="flex gap-2 mt-2">
      <button class="bg-white/70 p-5 rounded-md">
        Close
      </button>
      <button class="bg-white/70 p-5 rounded-md text-blue-700 font-bold">
        Print
      </button>
      </div>
    </div>
  </div>
</template>
