<script setup lang="ts">
import { ref, reactive } from 'vue';
const credenciais = reactive({
    nomeusuario: '',
    senha: ''
});
const errologin = ref('');
const token = ref('');
const carregando = ref(false);

const realizarLogin = async () => {
    carregando.value = true;
    errologin.value = '';
    try {
        const response = await fetch('https://fakestoreapi.com/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'username': credenciais.nomeusuario,
                'password': credenciais.senha
            })
        });

        if (!response.ok) {
            throw new Error('Falha na autenticação. Verifique suas credenciais.');
        }
        const data = await response.json();
        token.value = data.token; 
        localStorage.setItem('user_token', token.value);
    } 
    
    catch (erro) {
        if(erro instanceof Error){
            errologin.value = erro.message;
        }else{
            errologin.value = 'Ocorreu um erro desconhecido.';
        }
    } finally {
        carregando.value = false;
    }
};
</script>

<template>
    <div class="login-container">
        <h2>Acesso ao Sistema</h2>

        <form @submit.prevent="realizarLogin">
            <div>
                <label for="nomeusuario">Nome de Usuário:</label>
                <input type="text" id="nomeusuario" v-model="credenciais.nomeusuario" required />
            </div>

            <div>
                <label for="senha">Senha:</label>
                <input type="password" id="senha" v-model="credenciais.senha" required />
            </div>

            <button type="submit" :disabled="carregando">Entrar</button>
            <p v-if="errologin" style="color: red;">{{ errologin }}</p>
            <p v-if="token" style="color: green;">Token Recebido: {{ token }}</p>
        </form>
    </div>


</template>

<style>

</style>