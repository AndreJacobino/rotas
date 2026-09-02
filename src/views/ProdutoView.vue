<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';

const produtos = ref([]);
const produtosFiltrados = ref([]);
const termoBusca = ref('');

const carregarProdutos = async () => {
    try {
        const resposta = await fetch('https://fakestoreapi.com/products');
        const dados = await resposta.json();
        produtos.value = dados;
        produtosFiltrados.value = dados;
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
    }
}

const buscarProdutos = () =>{
    if(termoBusca.value.trim() === ''){
        produtosFiltrados.value = produtos.value;
    }else{
        produtosFiltrados.value = produtos.value.filter(produtos => 
        produtos.title.toLowerCase().includes(termoBusca.value.toLocaleLowerCase()));
    }
};
watch(termoBusca, () => {
    buscarProdutos();
});

onMounted(() => {
    carregarProdutos();

});

</script>

<template>
    <div class="produtos-container">
        <h2>Catálogo de Produtos</h2>

        <input type="text" v-model="termoBusca" placeholder="Buscar produtos por nome..." />
        <button @click="buscarProdutos">Pesquisar</button>

        <ul v-if="produtosFiltrados.length>0">
            <li v-for="produtos in produtosFiltrados" :key="produtos.id">
                <strong>{{ produtos.title }}</strong> - {{ produtos.price }}
            </li>
        </ul>

        <p v-else>Nenhum produto encontrado.</p>


    </div>
</template>

<style scoped>

.produtos-container {
    margin: 20px;
    font-family: sans-serif;
}

input{
    width: 250px;
    padding: 8px;
    margin-right: 10px;
}

li{
    padding: 10px;
    border-bottom: 1px solid #ccc;
}

ul{
    list-style-type: none;
    padding: 0;
}

</style>