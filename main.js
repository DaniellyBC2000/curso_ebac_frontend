$(function() {
    $('#form').on('submit', function(e) {
        e.preventDefault();
        const val = $('#tarefa').val().trim();
        if (!val) return;

        const $li = $('<li>');
        const $text = $('<span class="tarefa">').text(val);
        const $btnComplete = $('<button type="button" class="btn btn-ok" title="Concluir">')
        .html('<img src="./images/ok.png" alt="Concluir">');

        const $btnDelete = $('<button type="button" class="btn btn-deletar" title="Excluir">')
    .   html('<img src="./images/Recusado.png" alt="Excluir">');
        
        const $actions = $('<div class="actions">').append($btnComplete, $btnDelete);

        $li.append($text, $actions);
        $('#lista-de-tarefas').append($li);

        $('#tarefa').val('').focus();
    });

    $('#lista-de-tarefas').on('click', 'li', function(e) {
        if (!$(e.target).hasClass('tarefa')) return;
        $(this).toggleClass('completed');
    });

    // clique no botão concluir
    $('#lista-de-tarefas').on('click', '.btn-ok', function() {
        $(this).closest('li').toggleClass('completed');
    });

    // clique no botão excluir
    $('#lista-de-tarefas').on('click', '.btn-deletar', function() {
        $(this).closest('li').fadeOut(150, function() { $(this).remove(); });
    });
});