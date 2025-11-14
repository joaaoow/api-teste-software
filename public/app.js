const form = document.getElementById('user-form')

// evento submit
form.addEventListener('submit', e => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;

    const email = document.getElementById('email').value;

    cadastrarUsuario(nome, email);
})

// função para cadastrar
function cadastrarUsuario(nome, email){
    fetch('/api/users', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({nome, email})
    })
    .then(() => {
        form.reset();
    })
}

//função para editar (atualizar)
function atualizarUsuario(id) {
    const nome = prompt('Digite o novo nome:');
    const email = prompt("Digite o novo e-mail:");

    //requisição ao servidor (backend)
    fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'}, //conteudo da msg é um json
        body: JSON.stringify({nome, email})
    })
    .then(()=>{
        carregarUsuarios();
    })
}

//função para excluir (delete)
function excluirUsuario(id) {
    const confirmacao = confirm("Tem certeza que deseja excluir este usuário?");
    if(!confirmacao){
        return;
    }
    
    fetch(`/api/users/${id}`, {
        method: 'DELETE'
    })
    .then(()=>{
        carregarUsuarios();
    })
}