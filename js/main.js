 $(document).ready(function(){

            $('#telefone').mask('(00) 00000-0000', {
                placeholder: '(__) _____-____'});//se for número coloca 0, se for letra coloca S

            $('#cpf').mask('000.000.000-00',{
                placeholder: '___.___.___-__'
            });

            $('form').validate({
                rules:{
                    nome:{
                        required: true
                    },
                    email:{
                        required: true,
                        email: true
                    },
                    telefone:{
                        required: true
                    },
                    cpf:{
                        required: true
                    },
                    aceitoTermos:{
                        required:true
                    }
                },
                messages:{
                    nome: 'Por gentileza, insira o seu nome',
                    email: 'Insira o seu e-mail',
                    telefone: 'Digite o seu telefone celular atual',
                    aceitoTermos:'Necessário aceitar os termos para prosseguir!'
                },

        submitHandler: function (form) {
            $('#alertaErro').addClass('d-none');
            $('#alertaSucesso').removeClass('d-none');
            form.reset();

            setTimeout(function () {
                $('#alertaSucesso').addClass('d-none');
            }, 3000);
        },
        invalidHandler: function (evento, validador) {
            const camposIncorretos = validador.numberOfInvalids();
            if (camposIncorretos) {
                $('#alertaSucesso').addClass('d-none');
                $('#alertaErro')
                    .text(`Existem ${camposIncorretos} campos incorretos. Corrija-os antes de prosseguir`)
                    .removeClass('d-none');

                setTimeout(function () {
                    $('#alertaErro').addClass('d-none');
                }, 3000);
            }
        }
    })
})