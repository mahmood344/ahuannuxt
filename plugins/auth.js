export default defineNuxtPlugin(async(nuxtApp)=>{
    const header = useRequestHeaders(['cookie']);
    const userData = useState('userData');
    const showItemMenu = useState('showItemMenu');
    console.log(header , 'heaer');
    try {
        const response = await $fetch('api/auth');
        console.log(response);
        userData.value = response.user;
        console.log(userData.value , 'userData.value');
        showItemMenu.value = true;
    } catch (error) {
        console.log(error);
        userData.value = '';
        showItemMenu.value = false;
    }
})