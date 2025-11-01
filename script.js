$(document).ready(function() {
    console.log('jQuery is ready!');

    $('#changeText').on('click', function() {
        $('#parg1').text('October passed me by - girl in red');

        $('.note').html('<strong>The ABC Murders</strong>');

        $('#parg1').css({
            color: '#ccf5ab',
            'font-weight': '600'
        });
    });


    $('#hideb').click(function() {
        $('#visib').hide(400);
    });
    $('#showb').click(function() {
        $('#visib').show(400);
    });
    $('#toggleb').click(function() {
        $('#visib').toggle(300);
    });


    $('#fadeIn').click(function() {
        $('#fadeImg').fadeIn(600);
    });
    $('#fadeOut').click(function() {
        $('#fadeImg').fadeOut(600);
    });
    $('#fadeToggle').click(function() {
        $('#fadeImg').fadeToggle(500);
    });


    $('#panelToggle').click(function() {
        $('#panel').slideToggle(400);
    });


    $(document).ready(function() {
        let count = 1;
        $('#addStart').click(function() {
            $('#songList').prepend('<li>New Song ' + count + ' </li>');
            count++;
        });
        $('#addEnd').click(function() {
            $('#songList').append('<li>New Song ' + count + '</li>');
            count++;
        });
        $('#remove').click(function() {
            $('#songList li:last').remove();
        });
    });


    const firstSrc = 'autumncat.jpg';   
    const altSrc = 'wintercat.jpg';     
    $('#changeImg').click(function () {
        const $img = $('#imgChange');
        const current = $img.attr('src') || '';
        if (current.indexOf('autumncat.jpg') > -1 || current === firstSrc) {
            $img.attr('src', altSrc);
        } else {
            $img.attr('src', firstSrc);
        }
    });


    $('#changeLink').click(function() {
        $('#dynamicLink').attr('href', 'https://open.spotify.com');
    });


    $('#nameInput').on('input', function() {
        $('#liveName').text($(this).val() || '(name)');
    });
    $('#emailInput').on('input', function() {
        $('#liveEmail').text($(this).val() || '(email)');
    });


    $('#grow').click(function() {
        $('#box')
            .animate({ 
                width: 200, 
                height: 200, 
                left: 100 
            }, 700)
            .animate({ 
                left: 0 
            }, 300);
    });
    $('#sequence').click(function() {
        $('#box')
            .stop(true)
            .animate({ 
                left: 200 
            }, 500)
            .animate({ 
                top: 120 
            }, 500)
            .animate({ 
                width: 40, 
                height: 40 
            }, 500)
            .animate({ 
                left: 0, 
                top: 0, 
                width: 80, 
                height: 80 
            }, 500);
    });
    $('#combined').click(function() {
        $('#box')
            .animate({ 
                opacity: 0.4, 
                width: 150, 
                height: 150, 
                left: 150 
            }, 800)
            .animate({ 
                opacity: 1, 
                left: 0, 
                width: 80, 
                height: 80 
            }, 600);
    });

    
    $('.acc-header').on('click', function() {
        const $body = $(this).next('.acc-body');
        $('.acc-body').not($body).slideUp(300);
        $body.slideToggle(350);
    });
});
