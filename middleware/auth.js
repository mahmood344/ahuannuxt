export default defineNuxtRouteMiddleware((to,from)=>{
    const userData = useState('userData');
    console.log(userData.value , 'ssssssssssss');
    if(!userData.value.name){
        return navigateTo('/login');
    } 
})