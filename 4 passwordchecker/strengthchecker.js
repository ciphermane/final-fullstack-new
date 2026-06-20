$(document).ready(function () {

    $('#password').on('input', function () {

        var password = $(this).val();

        var meter = $('.strength-meter');

        var strength = 0;

        var progressClass = '';

        if (password.length > 8)
            strength++;

        if (password.match(/[A-Z]/))
            strength++;

        if (password.match(/[a-z]/))
            strength++;

        if (password.match(/\d/))
            strength++;

        if (password.match(/[!@#$%^&*]/))
            strength++;

        switch (strength) {

            case 0:
                progressClass = 'very-weak';
                break;

            case 1:
                progressClass = 'weak';
                break;

            case 2:
                progressClass = 'medium';
                break;

            case 3:
                progressClass = 'strong';
                break;

            default:
                progressClass = 'very-strong';
        }

        meter
            .removeClass()
            .addClass('strength-meter')
            .addClass(progressClass);

    });

});