const {createApp, ref} = Vue;

createApp({
    setup(){
        const imagem = ref('Sem Imagem');
        const descricao = ref('Sem Descrição');
        const ingredientes = ref([]);
        const nome = ref('Sem Nome');
        const fixo = ref('0');
        const valor = ref('0');
        const rosquinhas = [
            {id: 0, name: "Rosquinha de Caramelo", image: "assets/rosquinhaCaramelo.jpeg", ingredientes: ["Trigo", "Sal", "Açúcar", "Mais Açúcar"], price: "4.50"},
            {id: 1, name: "Rosquinha de Chocolate", image: "assets/rosquinhaChocolate.jpeg", ingredientes: ["Trigo", "Sal", "Açúcar", "Chocolate"], price: "3.50"},
            {id: 2, name: "Rosquinha de Cupuaçu", image: "assets/rosquinhaCupuacu.jpeg", ingredientes: ["Trigo", "Sal", "Açúcar", "Cupuaçu"], price: "6.50"},
            {id: 3, name: "Rosquinha de Morango", image: "assets/rosquinhaMorango.jpeg", ingredientes: ["Trigo", "Sal", "Açúcar", "Calda de Morango"], price: "3.50"}
        ]
        const atualizarTela = (input) => {
            imagem.value = rosquinhas[input].image;
            nome.value = rosquinhas[input].name;
            descricao.value = rosquinhas[input].name;
            ingredientes.value = rosquinhas[input].ingredientes;
            valor.value = rosquinhas[input].price;
        }

        const preVer = (input) => {
            atualizarTela(input);
        }

        const selecionar = (input) => {
            fixo.value = input;
            atualizarTela(input);
        }
        
        const desVer = () => {
            atualizarTela(fixo.value);
        }

        selecionar(0);

        return{
            atualizarTela,
            imagem,
            descricao,
            nome,
            ingredientes,
            valor,
            rosquinhas,
            preVer,
            selecionar,
            desVer,
            fixo
        }
    }
}).mount('#app')