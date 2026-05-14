let usuarios = [];

const inputNome = document.getElementById('inputNome');
const inputIdade = document.getElementById('inputIdade');
const inputgmail = document.getElementById('inputgmail');
const btnAdicionar = document.getElementById('btnAdicionar');
const btnOrdenar = document.getElementById('btnOrdenar');
const inputBusca = document.getElementById('inputBusca');
const tabelaContainer = document.getElementById('tabelaContainer');
const modalEditar = document.getElementById('modalEditar');
const closeModal = document.querySelector('.close');
const btnCancelarEdicao = document.getElementById('btnCancelarEdicao');
const formEditar = document.getElementById('formEditar');

btnAdicionar.addEventListener('click', adicionarUsuario);
btnOrdenar.addEventListener('click', ordenarAZ);
inputBusca.addEventListener('input', buscarPorNome);
closeModal.addEventListener('click', fecharModal);
btnCancelarEdicao.addEventListener('click', fecharModal);
formEditar.addEventListener('submit', salvarEdicao);

window.addEventListener('click', (e) => {
    if (e.target === modalEditar) {
        fecharModal();
    }
});

// Função para adicionar um novo usuário
function adicionarUsuario() {
    const nome = inputNome.value.trim();
    const idade = parseInt(inputIdade.value, 10);
    const gmail = inputgmail.value.trim();

    if (!nome || isNaN(idade) || !gmail) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    if (idade < 18 || idade > 120) {
        alert('Idade mínima é 18 anos e máxima é 120.');
        return;
    }

    if (!validarEmail(gmail)) {
        alert('Digite um email válido.');
        return;
    }

    // Criar objeto usuário
    const usuario = {
        nome: nome,
        idade: idade,
        gmail: gmail
    };

    usuarios.push(usuario);
    atualizarLista();
    limparFormulario();
}

// Função para limpar formulário
function limparFormulario() {
    inputNome.value = '';
    inputIdade.value = '';
    inputgmail.value = '';
    inputNome.focus();
}

// Função para atualizar lista
function atualizarLista() {
    if (usuarios.length === 0) {
        tabelaContainer.innerHTML = '<p>Nenhum usuário encontrado.</p>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Idade</th>
                    <th>@gmail</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
    `;

    usuarios.forEach((usuario, indice) => {
        html += `
            <tr>
                <td>${usuario.nome}</td>
                <td>${usuario.idade}</td>
                <td>${usuario.gmail}</td>
                <td>
                    <button class="btn btn-edit" onclick="abrirModalEdicao(${indice})">Editar</button>
                    <button class="btn btn-danger" onclick="deletarUsuario(${indice})">Deletar</button>
                </td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    tabelaContainer.innerHTML = html;
}

// Função para buscar por nome
function buscarPorNome() {
    const termo = inputBusca.value.trim().toLowerCase();

    if (termo === '') {
        atualizarLista();
        return;
    }

    const usuariosFiltrados = usuarios.filter(usuario =>
        usuario.nome.toLowerCase().includes(termo)
    );

    renderizarTabelaFiltrada(usuariosFiltrados);
}

// Função para renderizar tabela filtrada
function renderizarTabelaFiltrada(usuariosFiltrados) {
    if (usuariosFiltrados.length === 0) {
        tabelaContainer.innerHTML = '<p>Nenhum usuário encontrado.</p>';
        return;
    }

    let html = `
        <table>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Idade</th>
                    <th>@gmail</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
    `;

    usuariosFiltrados.forEach((usuario, indice) => {
        const indiceOriginal = usuarios.indexOf(usuario);
        html += `
            <tr>
                <td>${usuario.nome}</td>
                <td>${usuario.idade}</td>
                <td>${usuario.gmail}</td>
                <td>
                    <button class="btn btn-edit" onclick="abrirModalEdicao(${indiceOriginal})">Editar</button>
                    <button class="btn btn-danger" onclick="deletarUsuario(${indiceOriginal})">Deletar</button>
                </td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    tabelaContainer.innerHTML = html;
}

// Função para abrir modal de edição
function abrirModalEdicao(indice) {
    const usuario = usuarios[indice];

    document.getElementById('editIndice').value = indice;
    document.getElementById('editNome').value = usuario.nome;
    document.getElementById('editIdade').value = usuario.idade;
    document.getElementById('editgmail').value = usuario.gmail;

    modalEditar.style.display = 'block';
}

// Função para fechar modal
function fecharModal() {
    modalEditar.style.display = 'none';
}

// Função para salvar edição
function salvarEdicao(e) {
    e.preventDefault();

    const indice = parseInt(document.getElementById('editIndice').value, 10);
    const nome = document.getElementById('editNome').value.trim();
    const idade = parseInt(document.getElementById('editIdade').value, 10);
    const gmail = document.getElementById('editgmail').value.trim();

    if (!nome || isNaN(idade) || !gmail) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    if (idade < 18 || idade > 120) {
        alert('Idade mínima é 18 anos e máxima é 120.');
        return;
    }

    if (!validarEmail(gmail)) {
        alert('Digite um email válido.');
        return;
    }

    usuarios[indice].nome = nome;
    usuarios[indice].idade = idade;
    usuarios[indice].gmail = gmail;

    atualizarLista();
    fecharModal();
    alert('Usuário atualizado com sucesso!');
}

// Função para ordenar usuários A-Z
function ordenarAZ() {
    usuarios.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' }));
    atualizarLista();
}

// Função para validar email
function validarEmail(email) {
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padraoEmail.test(email);
}

// Função para deletar usuário
function deletarUsuario(indice) {
    const nome = usuarios[indice].nome;

    if (confirm(`Tem certeza que deseja deletar o usuário "${nome}"?`)) {
        usuarios.splice(indice, 1);
        atualizarLista();
    }
}

// Inicializar
atualizarLista();