<template>
  <!-- کارت اصلی (والد) -->
  <v-card style="border: 1px solid black;" class="mt-12 pa-4" min-height="500"> 
    
    <!-- کارت بالایی (بزرگ‌تر و تمام‌عرض) -->
    <v-card 
      min-height="400" 
      :color="xs ? 'grey' : 'white'" 
      max-height="auto" 
      style="border: 1px solid black;"
      class="mb-6"
    >
      <!-- استفاده مستقیم از xs که در setup تعریف شده بسیار تمیزتر است -->
      <v-card-title 
        v-if="xs" 
        style="font-family: Rokh; font-weight: 700; font-size: 22px;" 
        class="text-center text-primary py-8"
      >
        آژانس گردشگری آهوان
      </v-card-title>
      
      <v-card-text v-if="!xs">img</v-card-text>
    </v-card>

    <!-- کارت پایینی (همیشه کمی کوچک‌تر از بالایی) -->
    <!-- با اضافه کردن width="90%" همیشه از کارت بالا کوچک‌تر می‌ماند -->
    <v-card 
      :max-width="computedMaxWidth" 
      width="90%" 
     
      :style="xs?'margin-top:-350px':'margin-top:-50px'"
      class="mx-auto overflow-visible"
    >
    <v-card-actions>
  <v-row justify="center" :style="xs?'margin-top:0':'margin-top:-40px'">
    <v-col
      v-for="button in buttons"
      :key="button.id"
      cols="6"
      sm="auto"
      class="d-flex justify-center"
    >
      <v-btn
      style="font-weight:700;font-size:16px;"
        width="160"
        height="63"
        rounded="lg"
        :append-icon="button.icon"
        variant="outlined"
        color="primary"
      >
        {{ button.title }}
      </v-btn>
    </v-col>
  </v-row>
</v-card-actions>
    <v-card-text>
  <v-container class="search-grid pa-0">  
    <div class="one d-flex justify-center align-center">
        <v-text-field variant="outlined"></v-text-field>
    </div>
    <div class="btn d-flex justify-center align-center" style="border: 1px solid green"><v-btn icon="mdi-send"></v-btn></div>
    <div class="two" style="border: 1px solid green"><v-text-field variant="outlined"></v-text-field></div>
    <div class="three d-flex ga-2 justify-center align-center" style="border: 1px solid green"><v-text-field variant="outlined"></v-text-field><v-text-field variant="outlined"></v-text-field></div>
    <div class="four d-flex justify-center align-center" style="border: 1px solid green"><v-btn>جستجو</v-btn></div>
  </v-container>
</v-card-text>
    </v-card>
    
  </v-card>
</template>

<script setup>
import { computed } from 'vue' // 1. این ایمپورت فراموش شده بود
import { useDisplay } from 'vuetify'

const { xs, sm, md } = useDisplay()
const buttons = [{
    id:1,
    title:'بلیط',
    icon:'mdi-airplane'
},
{
    id:2,
    title:'تور',
    icon:'mdi-earth'
},
{
    id:3,
    title:'هتل آهوان',
    icon:'mdi-bed'
},
{
    id:4,
    title:'قطار',
    icon:'mdi-train'
},
{
    id:5,
    title:'اتوبوس',
    icon:'mdi-bus'
},
{
    id:6,
    title:'هتل',
    icon:'mdi-bed'
},
{
    id:7,
    title:'بیمه سفر',
    icon:'mdi-shield-check'
}]
// 2. سایزها را کمی نسبت به مقادیر قبلی خودت کوچک‌تر کردم تا همیشه کوچک‌تر دیده شود
const computedMaxWidth = computed(() => {
  if (xs.value) return 320  // قبلاً ۳۶۲ بود
  if (sm.value) return 540  // قبلاً ۶۰۰ بود
  if (md.value) return 820  // قبلاً ۹۰۰ بود
  return 1440               // قبلاً ۱۲۴۶ بود
})
</script>
<style scoped>
.search-grid{
  border:1px solid black;
  display:grid;
  gap:2px;
align-items:center;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-areas:
    "btn btn btn btn"
    "one two three four";
}

.btn{ grid-area: btn; }
.one{ grid-area: one; }
.two{ grid-area: two; }
.three{ grid-area: three; }
.four{ grid-area: four; }
@media (max-width:600px){
  .search-grid{
    grid-template-columns:1fr;
    grid-template-areas:
      "one"
       "btn"
      "two"
      "three"
      "four";
  }
}
@media (min-width:600px) and (max-width:1130px){
  .search-grid{
    grid-template-columns:1fr 0.2fr 1fr;
    grid-template-areas:
      "one btn two"
      "three three three"
      "four four four"
      ;
  }
}
@media (min-width:1130px){
  .search-grid{
    grid-template-columns:1fr 0.2fr 1fr 1fr 1fr;
    grid-template-areas:
      "one btn two three four";
  }
}
</style>