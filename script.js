$(document).ready(function() {
    $('#form-tarefa').submit(function(event) {
        event.preventDefault();
        console.log('Formulário enviado');
        
        let tarefa = $('#input-tarefa').val();
        console.log(tarefa)

        let li = $('<li></li>').text(tarefa);
        li.appendTo('#lista-tarefas');

        $('#input-tarefa').val('');
    });
    $('#lista-tarefas').on('click', 'li', function() {
        console.log('clicou no li');
        $(this).toggleClass('concluida');
    });
});